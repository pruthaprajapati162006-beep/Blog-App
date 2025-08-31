import React, { useEffect, useState } from 'react';
import axios from '../axios';
import { useNavigate } from 'react-router-dom';

const MyBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const res = await axios.get('/blogs/myblogs');
        setBlogs(res.data);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyBlogs();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this blog?');
    if (!confirmed) return;

    try {
      await axios.delete(`/blogs/${id}`);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to delete blog');
    }
  };

  if (loading) return <div className="text-center mt-10 text-lg">Loading...</div>;

  return (
   <div className="container mx-auto px-4 py-8">
  {/* Gradient Heading */}
  <h1 className="text-3xl font-extrabold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
    My Blogs
  </h1>

  {blogs.length === 0 ? (
    <p className="text-center text-gray-500">You haven't written any blogs yet.</p>
  ) : (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogs.map((blog) => (
        <div
          key={blog._id}
          className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
        >
          {/* Glow border effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition"></div>

          {/* Card */}
          <div className="relative bg-white rounded-2xl overflow-hidden">
            {/* Blog Image */}
            {blog.image && (
              <img
                src={`http://localhost:5000/uploads/${blog.image}`}
                alt={blog.title}
                className="w-full h-40 object-cover"
              />
            )}

            {/* Content */}
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2 text-gray-800 group-hover:text-indigo-600 transition">
                {blog.title}
              </h2>
              <p className="text-gray-700 text-sm mb-4">
                {blog.content.length > 100 ? blog.content.slice(0, 100) + '...' : blog.content}
              </p>
              <p className="text-xs text-gray-400 mb-4">
                Posted on{' '}
                {(blog.createdAt ? new Date(blog.createdAt) : new Date(blog.date)).toLocaleDateString()}
              </p>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => navigate(`/dashboard/edit/${blog._id}`)}
                  className="flex-1 rounded-md bg-gradient-to-r from-blue-500 to-indigo-500 py-2 text-sm font-medium text-white shadow hover:from-blue-600 hover:to-indigo-600 transition"
                >
                  Update
                </button>
                <button
                  onClick={() => handleDelete(blog._id)}
                  className="flex-1 rounded-md bg-gradient-to-r from-red-500 to-pink-500 py-2 text-sm font-medium text-white shadow hover:from-red-600 hover:to-pink-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )}
</div>

    
  );
};

export default MyBlog;
