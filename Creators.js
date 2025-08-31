import React, { useEffect, useState } from 'react';
import axios from './axios';

function Creators() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get('/users');
        setUsers(res.data || []);
      } catch (e) {
        // noop
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = users;

  return (
    <div className="min-h-[70vh] pt-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Creators</h1>
          <p className="mt-3 text-gray-600">Discover authors from our community.</p>
        </div>

        {/* Search removed */}

        {loading ? (
          <div className="text-center text-gray-500">Loading creators...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-500">No creators found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((u) => (
              <div key={u._id} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow transition hover:shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 text-white grid place-items-center text-xl font-bold">
                    {String(u.username || u.email || 'U').trim().charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-lg font-semibold">{u.username}</div>
                    <div className="text-sm text-gray-500">{u.email}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-600">Joined {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '-'}</p>
                <button className="mt-4 inline-flex items-center rounded-md border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50">Follow</button>
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-24 w-24 rounded-full bg-purple-500/10 group-hover:bg-purple-500/20 transition" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Creators;