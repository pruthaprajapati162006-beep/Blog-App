import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from '../axios';

function EditBlog({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Lifestyle',
    date: '',
    author: '',
    content: '',
    tagsText: '',
  });

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`/blogs/${id}`);
        const b = res.data;
        setFormData({
          title: b.title || '',
          category: b.category || 'Lifestyle',
          date: b.date || new Date().toISOString().split('T')[0],
          author: b.author || (user?.username || ''),
          content: b.content || '',
          tagsText: (b.tags || []).join(', '),
        });
      } catch (e) {
        alert('Failed to load blog');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0];
    setImage(file || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('category', formData.category);
      data.append('date', formData.date);
      data.append('author', formData.author || user?.username || '');
      data.append('content', formData.content);
      const tags = formData.tagsText
        .split(',')
        .map(t => t.trim())
        .filter(Boolean);
      data.append('tags', JSON.stringify(tags));
      if (image) data.append('image', image);

      await axios.put(`/blogs/${id}`, data);
      alert('Blog updated');
      navigate('/dashboard/myblog');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update blog');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
  <div className="relative w-full max-w-2xl">
    {/* Glow gradient border */}
    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-30"></div>

    {/* Card */}
    <div className="relative bg-white rounded-2xl shadow-xl p-8">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-6 border-b pb-2 text-center">
        Edit Blog
      </h2>

      <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-6">
        {/* Title */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200"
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
            value={formData.date}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        {/* Upload Image */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Upload Image</label>
          <div className="flex items-center gap-3">
            <input
              id="image-upload"
              type="file"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              className="sr-only"
            />
            <label
              htmlFor="image-upload"
              className="inline-flex items-center rounded-md bg-purple-100 hover:bg-purple-200 text-purple-700 font-medium px-4 py-2 cursor-pointer border border-purple-200 transition"
            >
              Choose File
            </label>
            <span className="text-gray-800">{image ? image.name : 'No file chosen'}</span>
          </div>
        </div>

        {/* Content */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Content</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-gray-300 px-4 py-3 h-40 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Tags</label>
          <input
            type="text"
            name="tagsText"
            value={formData.tagsText}
            onChange={handleChange}
            placeholder="e.g. React, MongoDB, UI"
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
          <p className="mt-1 text-xs text-gray-500">Separate with commas</p>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={submitting}
            className="group relative inline-flex w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-5 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <svg
                  className="h-5 w-5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
                Updating...
              </>
            ) : (
              'Update Blog'
            )}
          </button>
        </div>
      </form>
    </div>
  </div>
</div>

  );
}

export default EditBlog;


