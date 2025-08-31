const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const cors = require('cors');
const bcrypt = require('bcrypt');
require('dotenv').config();

const app = express();

const User = require('./models/User');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
const Blog = require('./models/Blog');
const Contact = require('./models/Contact');
const Comment = require('./models/Comment');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/blogdb';

// Connect MongoDB
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error(err));

// Middleware
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true); // mobile apps / curl / same-origin
    if (allowedOrigins.includes(origin)) return callback(null, true);
    // In dev, be permissive; adjust for prod as needed
    return callback(null, true);
  },
  credentials: true,
  optionsSuccessStatus: 200,
}));
app.use(express.json());
app.use('/uploads', express.static('uploads'));//upload the images
app.use(session({
  secret: process.env.SESSION_SECRET || 'secretkey',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: MONGO_URI }),
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24, // 1 day
    sameSite: 'lax', // adjust if needed
    secure: false, // true if https
  },
}));


const requireLogin = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
};

// --- Routes ---

// Signup
app.post('/api/auth/signup', async (req, res) => {
  const { username, email, password } = req.body;

  if(!username || !email || !password) {
    return res.status(400).json({ error: 'All fields required' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if(existingUser) return res.status(400).json({ error: 'User already exists, please login' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    // Create session and login automatically
    req.session.userId = newUser._id;
    res.json({ message: 'Signup successful', user: { username: newUser.username, email: newUser.email } });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if(!email || !password) return res.status(400).json({ error: 'All fields required' });

  try {
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ error: 'User does not exist, please signup' });

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({ error: 'Invalid password' });

    req.session.userId = user._id;
    res.json({ message: 'Login successful', user: { username: user.username, email: user.email } });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Logout
app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(err => {
    if(err) return res.status(500).json({ error: 'Logout failed' });
    res.clearCookie('connect.sid');
    res.json({ message: 'Logout successful' });
  });
});

// Get current user
app.get('/api/auth/me', async (req, res) => {
  if(!req.session.userId) return res.json({ isLoggedIn: false });

  try {
    const user = await User.findById(req.session.userId).select('-password');
    if(!user) return res.json({ isLoggedIn: false });

    res.json({ isLoggedIn: true, user });
  } catch {
    res.json({ isLoggedIn: false });
  }
});

// Get current user's profile with stats
app.get('/api/auth/profile', requireLogin, async (req, res) => {
  try {
    const user = await User.findById(req.session.userId).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });

    const blogCount = await Blog.countDocuments({ user: req.session.userId });

    res.json({
      user,
      stats: {
        totalBlogs: blogCount,
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load profile' });
  }
});

// Public: list users (excluding sensitive fields)
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find({}, { password: 0 }).sort({ createdAt: -1 }).lean();
    res.json(users.map(u => ({
      _id: u._id,
      username: u.username,
      email: u.email,
      createdAt: u.createdAt,
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// Route to create blog
// app.post('/api/blogs', upload.single('image'), async (req, res) => {
//   try {
//     const { title, category, date, author, content } = req.body;
//     const image = req.file ? req.file.filename : '';

//     const blog = new Blog({ title, category, date, author, content, image });
//     await blog.save();

//     res.status(201).json({ message: 'Blog created successfully' });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: 'Failed to create blog' });
//   }
// });
app.post('/api/blogs', requireLogin, upload.single('image'), async (req, res) => {
  try {
    const { title, category, date, author, content } = req.body;
    let tags = [];
    if (typeof req.body.tags === 'string') {
      try { tags = JSON.parse(req.body.tags); } catch { tags = req.body.tags.split(',').map(t => t.trim()).filter(Boolean); }
    } else if (Array.isArray(req.body.tags)) {
      tags = req.body.tags;
    }
    const image = req.file ? req.file.filename : '';

    const blog = new Blog({
      title,
      category,
      date,
      author,
      content,
      tags,
      image,
      user: req.session.userId, // ✅ Associate blog with current user
    });

    await blog.save();

    res.status(201).json({ message: 'Blog created successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create blog' });
  }
});
// Update blog (only owner)
app.put('/api/blogs/:id', requireLogin, upload.single('image'), async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ error: 'Blog not found' });

    if (blog.user.toString() !== String(req.session.userId)) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const { title, category, date, author, content } = req.body;
    if (typeof title !== 'undefined') blog.title = title;
    if (typeof category !== 'undefined') blog.category = category;
    if (typeof date !== 'undefined') blog.date = date;
    if (typeof author !== 'undefined') blog.author = author;
    if (typeof content !== 'undefined') blog.content = content;
    if (typeof req.body.tags !== 'undefined') {
      let tags = [];
      if (typeof req.body.tags === 'string') {
        try { tags = JSON.parse(req.body.tags); } catch { tags = req.body.tags.split(',').map(t => t.trim()).filter(Boolean); }
      } else if (Array.isArray(req.body.tags)) {
        tags = req.body.tags;
      }
      blog.tags = tags;
    }

    if (req.file) {
      // Optionally delete old image file
      if (blog.image) {
        const oldImagePath = path.join(__dirname, 'uploads', blog.image);
        fs.unlink(oldImagePath, () => {});
      }
      blog.image = req.file.filename;
    }

    await blog.save();
    res.json({ message: 'Blog updated successfully', blog });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update blog' });
  }
});
// Delete blog (only owner)
app.delete('/api/blogs/:id', requireLogin, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ error: 'Blog not found' });

    if (blog.user.toString() !== String(req.session.userId)) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    // Optionally delete associated image
    if (blog.image) {
      const imagePath = path.join(__dirname, 'uploads', blog.image);
      fs.unlink(imagePath, () => {});
    }

    await blog.deleteOne();
    res.json({ message: 'Blog deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete blog' });
  }
});
//Add new route to fetch blogs of logged-in user:
app.get('/api/blogs/myblogs', requireLogin, async (req, res) => {
  try {
    const blogs = await Blog.find({ user: req.session.userId }).sort({ date: -1 });
    res.status(200).json(blogs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch your blogs' });
  }
});

// Dashboard overview (stats + latest blogs)
app.get('/api/dashboard/overview', requireLogin, async (req, res) => {
  try {
    const [totalBlogs, latestBlogs] = await Promise.all([
      Blog.countDocuments({ user: req.session.userId }),
      Blog.find({ user: req.session.userId })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('_id title createdAt date')
        .lean(),
    ]);

    res.json({
      stats: {
        totalBlogs,
      },
      latestBlogs,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load dashboard overview' });
  }
});

// Dashboard: per-blog stats (views/likes/comments)
app.get('/api/dashboard/stats', requireLogin, async (req, res) => {
  try {
    const blogs = await Blog.find({ user: req.session.userId })
      .sort({ createdAt: -1 })
      .select('_id title createdAt views likes')
      .lean();
    const blogIds = blogs.map(b => b._id);
    const commentCounts = await Comment.aggregate([
      { $match: { blog: { $in: blogIds } } },
      { $group: { _id: '$blog', count: { $sum: 1 } } },
    ]);
    const mapCounts = new Map(commentCounts.map(c => [String(c._id), c.count]));
    const result = blogs.map(b => ({
      _id: b._id,
      title: b.title,
      createdAt: b.createdAt,
      views: b.views || 0,
      likes: b.likes || 0,
      comments: mapCounts.get(String(b._id)) || 0,
    }));
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load stats' });
  }
});

// Get all blogs
app.get('/api/blogs', async (req, res) => {
  try {
    const { q, category, tag, sort } = req.query;
    const filter = {};
    if (q) {
      const regex = new RegExp(q, 'i');
      filter.$or = [{ title: regex }, { author: regex }, { content: regex }, { tags: regex }];
    }
    if (category) filter.category = category;
    if (tag) filter.tags = tag;

    const sortMap = {
      latest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      mostLiked: { likes: -1 },
      mostViewed: { views: -1 },
      date: { date: -1 },
    };
    const sortOption = sortMap[sort] || { createdAt: -1 };

    const blogs = await Blog.find(filter).sort(sortOption);
    res.status(200).json(blogs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
});
//id fetch
app.get('/api/blogs/:id', async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json(blog);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching blog' });
  }
});

// Like / Unlike blog
app.post('/api/blogs/:id/like', requireLogin, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ error: 'Not found' });
    const hasLiked = blog.likedBy.some(u => String(u) === String(req.session.userId));
    if (hasLiked) {
      blog.likedBy = blog.likedBy.filter(u => String(u) !== String(req.session.userId));
    } else {
      blog.likedBy.push(req.session.userId);
    }
    blog.likes = blog.likedBy.length;
    await blog.save();
    res.json({ likes: blog.likes, liked: !hasLiked });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to toggle like' });
  }
});

// Comments: list
app.get('/api/blogs/:id/comments', async (req, res) => {
  try {
    const comments = await Comment.find({ blog: req.params.id })
      .sort({ createdAt: 1 })
      .lean();
    res.json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});

// Comments: create
app.post('/api/blogs/:id/comments', requireLogin, async (req, res) => {
  try {
    const { content, parent } = req.body || {};
    if (!content) return res.status(400).json({ error: 'Content required' });
    const comment = new Comment({ blog: req.params.id, user: req.session.userId, content, parent: parent || null });
    await comment.save();
    res.status(201).json(comment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add comment' });
  }
});

// Tags: aggregate for cloud
app.get('/api/tags', async (req, res) => {
  try {
    const agg = await Blog.aggregate([
      { $unwind: '$tags' },
      { $group: { _id: '$tags', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 50 },
    ]);
    res.json(agg.map(a => ({ tag: a._id, count: a.count })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch tags' });
  }
});

// ---- Contact Endpoints ----
const handleCreateContact = async (req, res) => {
  console.log('Incoming contact POST', {
    url: req.originalUrl,
    bodyKeys: Object.keys(req.body || {}),
  });
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const contact = new Contact({ name, email, subject, message });
    await contact.save();

    res.status(201).json({ message: 'Thanks! Your message has been sent.' });
  } catch (err) {
    console.error('Contact create error:', err);
    res.status(500).json({ error: 'Failed to submit message' });
  }
};

// Create contact message (public)
app.post('/api/contact', handleCreateContact);
// Alias (in case frontends call non-prefixed path)
app.post('/contact', handleCreateContact);

// Simple ping for debugging
app.get('/api/contact/ping', (req, res) => res.json({ ok: true }));

// Admin: list all contact messages (requires login)
app.get('/api/contact', requireLogin, async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// (Removed status update route to keep schema minimal)
// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
