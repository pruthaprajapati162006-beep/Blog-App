import React, { useEffect, useState } from 'react';
import axios from '../axios';
import { useNavigate } from 'react-router-dom';

function DashboardHome() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ totalBlogs: 0 });
  const [rows, setRows] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get('/dashboard/overview');
        setBlogs(res.data?.latestBlogs || []);
        if (res.data?.stats) setStats(res.data.stats);
        // fetch per-blog stats
        const statsRes = await axios.get('/dashboard/stats');
        setRows(statsRes.data || []);
      } catch (e) {
        // fallback to myblogs if overview not available
        try {
          const res2 = await axios.get('/blogs/myblogs');
          setBlogs(res2.data || []);
          setStats({ totalBlogs: (res2.data || []).length });
        } catch (_) {}
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this blog?')) return;
    try {
      await axios.delete(`/blogs/${id}`);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
    } catch (e) {
      alert(e.response?.data?.error || 'Failed to delete');
    }
  };

  const totalBlogs = stats.totalBlogs;
  const totalComments = rows.reduce((a, b) => a + (b.comments || 0), 0);
  const totalDrafts = 0;

  return (
    <div className="space-y-10">
  {/* Stat Cards */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    <div className="relative group rounded-2xl overflow-hidden shadow-lg transition-all duration-300 transform hover:scale-[1.03]">
      {/* Glow border effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-300"></div>

      {/* Card */}
      <div className="relative rounded-2xl bg-white/80 backdrop-blur p-6">
        <div className="flex items-center gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-indigo-100 text-indigo-600 text-2xl">
            🗓️
          </div>
          <div>
            <p className="text-sm text-gray-500">Blogs</p>
            <p className="text-2xl font-bold">{totalBlogs}</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Analytics Table */}
  <div className="relative rounded-2xl overflow-hidden shadow-lg">
    {/* Glow border */}
    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-20"></div>

    {/* Table */}
    <div className="relative rounded-2xl bg-white/80 backdrop-blur">
      <div className="border-b px-6 py-4">
        <h3 className="text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          Your Blog Analytics
        </h3>
      </div>
      {loading ? (
        <div className="p-6 text-gray-500">Loading...</div>
      ) : rows.length === 0 ? (
        <div className="p-6 text-gray-500">No data available.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Blog Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Created</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Views</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Likes</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Comments</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {rows.map((r) => (
                <tr
                  key={r._id}
                  className="hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition"
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{r.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{new Date(r.createdAt).toDateString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{r.views}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{r.likes}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{r.comments}</td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => navigate(`/dashboard/edit/${r._id}`)}
                        className="rounded-md bg-gradient-to-r from-blue-500 to-indigo-500 px-4 py-1 text-white text-sm shadow hover:from-blue-600 hover:to-indigo-600 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(r._id)}
                        className="rounded-md bg-gradient-to-r from-red-500 to-pink-500 px-4 py-1 text-white text-sm shadow hover:from-red-600 hover:to-pink-600 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </div>
</div>

  );
}

export default DashboardHome;


