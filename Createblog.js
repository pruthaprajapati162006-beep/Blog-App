import React, { useState } from 'react';
import axios from '../axios';

function CreateBlog({ user }) {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Lifestyle',
    date: '',
    content: '',
    tagsText: '',
  });
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('title', formData.title);
    data.append('category', formData.category);
    data.append('date', formData.date || new Date().toISOString().split("T")[0]); // fallback to today
    data.append('author', user?.username || 'Guest');
    data.append('content', formData.content);
    const tags = formData.tagsText
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);
    if (tags.length) data.append('tags', JSON.stringify(tags));
    if (image) data.append('image', image);

    try {
      await axios.post('/blogs', data);
      alert('Blog created successfully!');
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert('Error creating blog.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
  <div className="relative w-full max-w-2xl">
    {/* Glow gradient border */}
    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-30"></div>

    {/* Card */}
    <div className="relative bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-6 border-b pb-2 text-center">
        Create New Blog
      </h2>

      <form
        onSubmit={handleSubmit}
        encType="multipart/form-data"
        className="space-y-6"
      >
        {/* Title */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter blog title"
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Category</label>
          <select
            name="category"
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="Lifestyle">Lifestyle</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Technology">Technology</option>
            <option value="Education">Education</option>
          </select>
        </div>

        {/* Date */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Date</label>
          <input
            type="date"
            name="date"
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            value={formData.date}
            onChange={handleChange}
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Upload Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            className="w-full cursor-pointer file:mr-4 file:py-2 file:px-4
                       file:rounded-md file:border-0
                       file:text-sm file:font-semibold
                       file:bg-purple-100 file:text-purple-700
                       hover:file:bg-purple-200 transition"
            onChange={handleImageChange}
          />
        </div>

        {/* Content */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Content</label>
          <textarea
            name="content"
            placeholder="Write your blog content here..."
            className="w-full rounded-md border border-gray-300 px-4 py-3 h-40 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            value={formData.content}
            onChange={handleChange}
            required
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Tags</label>
          <input
            type="text"
            name="tagsText"
            placeholder="e.g. React, MongoDB, UI"
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            value={formData.tagsText}
            onChange={handleChange}
          />
          <p className="mt-1 text-xs text-gray-500">Separate with commas. Example: React, MongoDB, UI</p>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            className="group relative inline-flex w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-5 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600"
          >
            Create Blog
          </button>
        </div>
      </form>
    </div>
  </div>
</div>

  );
}

export default CreateBlog;