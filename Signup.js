import React, { useState } from 'react';
import axios from './axios';
import { useNavigate } from 'react-router-dom';

function Signup({ onAuthSuccess }) {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/auth/signup', form);
      onAuthSuccess(res.data.user);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.error || 'Signup failed');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="relative w-full max-w-md">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-30"></div>
        <div className="relative rounded-2xl bg-white p-8 shadow-xl">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">Create account</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input name="username" value={form.username} onChange={handleChange} placeholder="Your name" className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="••••••••" className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" required />
            </div>
            <button type="submit" className="w-full rounded-md bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-2.5 font-semibold text-white shadow hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600">Create Account</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
