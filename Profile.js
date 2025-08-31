import React, { useEffect, useState } from 'react';
import axios from '../axios';
import { Link } from 'react-router-dom';

function Profile() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get('/auth/profile');
        setProfile(res.data);
      } catch (e) {
        // noop
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="animate-pulse text-gray-500">Loading profile...</div>
    </div>
  );

  if (!profile) return <div className="text-center mt-10">❌ Failed to load profile</div>;

  const { user, stats } = profile;
  const initial = (user.username || user.email || 'U').trim().charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-fuchsia-50">
      {/* Top Banner */}
      <div className="relative bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-40">
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
          <div className="w-24 h-24 rounded-full bg-white shadow-lg border-4 border-white flex items-center justify-center text-3xl font-bold text-indigo-600">
            {initial}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto px-4 pt-20 pb-12">
        {/* Username + Email */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-800">{user.username}</h2>
          <p className="text-gray-500">{user.email}</p>
        </div>

        {/* Stats Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="rounded-xl p-6 bg-gradient-to-br from-blue-50 to-indigo-50 text-center shadow">
            <p className="text-sm text-gray-500">📅 Joined</p>
            <p className="mt-2 text-xl font-semibold text-gray-800">
              {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '-'}
            </p>
          </div>
          <div className="rounded-xl p-6 bg-gradient-to-br from-pink-50 to-purple-50 text-center shadow">
            <p className="text-sm text-gray-500">📝 Total Blogs</p>
            <p className="mt-2 text-xl font-semibold text-gray-800">{stats?.totalBlogs ?? 0}</p>
          </div>
          <div className="rounded-xl p-6 bg-gradient-to-br from-green-50 to-teal-50 text-center shadow">
            <p className="text-sm text-gray-500">⭐ Status</p>
            <p className="mt-2 text-xl font-semibold text-gray-800">Active</p>
          </div>
        </div>

        {/* Details + Actions */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Details */}
          <div className="rounded-xl border border-gray-100 bg-white shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Profile Details</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Username</p>
                <p className="font-medium text-gray-800">{user.username}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium text-gray-800">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col justify-between gap-4">
            <Link 
              to="/dashboard/myblog" 
              className="w-full text-center rounded-md bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-3 text-sm font-semibold shadow hover:from-blue-600 hover:to-indigo-700 transition"
            >
              Manage My Blogs
            </Link>
            <Link 
              to="/dashboard/createblog" 
              className="w-full text-center rounded-md bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-3 text-sm font-semibold shadow hover:from-pink-600 hover:to-purple-700 transition"
            >
              Create New Blog
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Profile;
