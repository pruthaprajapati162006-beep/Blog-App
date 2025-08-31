import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "./axios";

function BlogDetails() {
  const { id } = useParams(); // blog id from URL
  const [blog, setBlog] = useState(null);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await api.get(`/blogs/${id}`);
        setBlog(res.data);
        setLikes(res.data.likes || 0);
      } catch (err) {
        console.error("Error fetching blog:", err);
      }
    };
    fetchBlog();
  }, [id]);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await api.get(`/blogs/${id}/comments`);
        setComments(res.data || []);
      } catch (_) {}
    };
    fetchComments();
  }, [id]);

  const toggleLike = async () => {
    try {
      const res = await api.post(`/blogs/${id}/like`, {});
      setLikes(res.data.likes);
      setLiked(res.data.liked);
    } catch (e) {
      alert(e.response?.data?.error || 'Login required to like');
    }
  };

  const submitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      const res = await api.post(`/blogs/${id}/comments`, { content: commentText });
      setComments((prev) => [...prev, res.data]);
      setCommentText("");
    } catch (e) {
      alert(e.response?.data?.error || 'Login required to comment');
    }
  };

  if (!blog) return <p className="text-center mt-24">Loading blog...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-24 text-gray-900">
      {blog.image && (
        <img
          src={`http://localhost:5000/uploads/${blog.image}`}
          alt={blog.title}
          className="w-full h-72 object-cover rounded-lg mb-6"
        />
      )}
      <h1 className="text-4xl font-extrabold mb-4 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">{blog.title}</h1>
      <p className="text-gray-500 mb-2">
        {new Date(blog.date).toLocaleDateString()} •{" "}
        <span className="font-semibold">{blog.author}</span>
      </p>
      <span className="inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full mb-4">
        {blog.category}
      </span>
      <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
        <span>👁️ {blog.views || 0} views</span>
        <button onClick={toggleLike} className={`inline-flex items-center gap-1 rounded-full px-3 py-1 border text-sm ${liked ? 'bg-pink-50 border-pink-200 text-pink-700' : 'border-gray-200 hover:bg-gray-50'}`}>
          ❤️ {likes}
        </button>
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        {(blog.tags || []).map((t) => (
          <span key={t} className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700">#{t}</span>
        ))}
      </div>
      <p className="text-gray-700 mb-6 whitespace-pre-line">{blog.content}</p>
      
      {/* Comments */}
      <div className="mt-8 border-t pt-6">
        <h3 className="text-lg font-semibold mb-3">Comments</h3>
        <form onSubmit={submitComment} className="mb-6">
          <div className="flex gap-2">
            <input value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Write a comment..." className="flex-1 rounded-md border border-gray-300 px-3 py-2" />
            <button className="rounded-md bg-blue-600 text-white px-4 py-2 hover:bg-blue-700">Post</button>
          </div>
        </form>
        <div className="space-y-4">
          {comments.length === 0 ? (
            <div className="text-gray-500 text-sm">No comments yet.</div>
          ) : (
            comments.map((c) => (
              <div key={c._id} className="rounded-lg border border-gray-100 p-3">
                <div className="text-sm text-gray-600">{new Date(c.createdAt).toLocaleString()}</div>
                <div className="text-gray-800">{c.content}</div>
              </div>
            ))
          )}
        </div>
      </div>
      <Link
        to="/"
        className="text-blue-600 hover:underline font-semibold"
      >
        ← Back to Home
      </Link>
    </div>
  );
}

export default BlogDetails;