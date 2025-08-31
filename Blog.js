const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: String,
  image: String, // store file name
  category: String,
  date: String,
  author: String,
  content: String,
  tags: { type: [String], default: [] },
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  likedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);