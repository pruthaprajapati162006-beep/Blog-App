import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from "react-router-dom";

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Fetch blogs from backend on component mount
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const params = new URLSearchParams();
        if (searchTerm) params.append('q', searchTerm);
        if (selectedCategory && selectedCategory !== 'All') params.append('category', selectedCategory);
        const res = await axios.get(`http://localhost:5000/api/blogs?${params.toString()}`);
        setBlogs(res.data);
        setFilteredBlogs(res.data);
      } catch (error) {
        console.error('Failed to fetch blogs:', error.message);
      }
    };
    fetchBlogs();
  }, []);

  // Categories derived from blogs
  const categories = React.useMemo(() => {
    const set = new Set((blogs || []).map(b => b.category).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [blogs]);

  // Filter helper
  const filterBlogs = async (term, category, sort) => {
    const params = new URLSearchParams();
    if (term) params.append('q', term);
    if (category && category !== 'All') params.append('category', category);
    if (sort) params.append('sort', sort);
    const res = await axios.get(`http://localhost:5000/api/blogs?${params.toString()}`);
    setFilteredBlogs(res.data);
  };

  // Handle search
  const [sortBy, setSortBy] = useState('latest');

  const handleSearch = () => {
    filterBlogs(searchTerm, selectedCategory, sortBy);
  };

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    filterBlogs(searchTerm, cat, sortBy);
  };

  return (
    <div className="flex flex-col items-center justify-center bg-gradient-to-br from-sky-50 via-white to-fuchsia-50 px-4 min-h-screen pb-20 text-gray-900">
      <h1 className="text-4xl pt-32 md:text-6xl font-extrabold text-gray-900 mb-4 text-center tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
        Welcome to MySite Blog
      </h1>
      <p className="text-lg text-gray-700 mb-10 text-center max-w-2xl">
        Discover insights, ideas, and inspiration from creators around the world.
      </p>

      {/* Search Bar */}
      <div className="w-full max-w-xl flex shadow-lg rounded-lg overflow-hidden bg-white mb-12">
        <input
          type="text"
          placeholder="Search blogs by title, author, or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow px-4 py-3 focus:outline-none text-gray-700"
        />
        <button
          onClick={handleSearch}
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white font-semibold px-6 py-3 transition-colors duration-300"
        >
          Search
        </button>
      </div>

      {/* Category Quick Filters */}
      <div className="w-full max-w-5xl px-2 mb-10">
        <div className="flex flex-wrap gap-3 justify-center items-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`rounded-full border px-4 py-2 text-sm transition shadow-sm ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white border-transparent'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
          <div className="ml-4 flex items-center gap-2">
            <span className="text-sm text-gray-600">Sort:</span>
            <select value={sortBy} onChange={(e) => { setSortBy(e.target.value); filterBlogs(searchTerm, selectedCategory, e.target.value); }} className="rounded-md border border-gray-200 px-3 py-2 text-sm bg-white">
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
              <option value="mostLiked">Most Liked</option>
              <option value="mostViewed">Most Viewed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Feature Highlights */}
      <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14 px-4">
        <div className="rounded-2xl bg-white/80 backdrop-blur border border-gray-100 p-6 shadow-sm">
          <div className="text-3xl mb-2">✨</div>
          <h3 className="text-lg font-semibold mb-1">Curated Content</h3>
          <p className="text-sm text-gray-600">Fresh stories from technology, lifestyle, and more.</p>
        </div>
        <div className="rounded-2xl bg-white/80 backdrop-blur border border-gray-100 p-6 shadow-sm">
          <div className="text-3xl mb-2">⚡</div>
          <h3 className="text-lg font-semibold mb-1">Fast and Responsive</h3>
          <p className="text-sm text-gray-600">Beautiful UI built with Tailwind for all devices.</p>
        </div>
        <div className="rounded-2xl bg-white/80 backdrop-blur border border-gray-100 p-6 shadow-sm">
          <div className="text-3xl mb-2">🖊️</div>
          <h3 className="text-lg font-semibold mb-1">Write Your Story</h3>
          <p className="text-sm text-gray-600">Sign up and start publishing your own blogs today.</p>
        </div>
      </div>

      {/* Blogs Grid */}
      <div className="w-full max-w-6xl px-4 mb-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Latest Posts</h2>
      </div>
      <div className="w-full max-w-6xl px-4 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => (
            <Link 
              to={`/blogs/${blog._id}`} 
              key={blog._id} 
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              {blog.image && (
                <img
                  src={`http://localhost:5000/uploads/${blog.image}`}
                  alt={blog.title}
                  className="w-full h-52 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              )}
              <div className="p-5">
                <h2 className="text-xl font-bold text-gray-800 mb-1">{blog.title}</h2>
                <p className="text-sm text-gray-600 mb-1">By {blog.author}</p>
                <p className="text-sm text-gray-500 mb-2">
                  {new Date(blog.date).toLocaleDateString()}
                </p>
                <span className="inline-block bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
                  {blog.category}
                </span>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">No blogs found.</p>
        )}
      </div>

    </div>
  );
}

export default Home;