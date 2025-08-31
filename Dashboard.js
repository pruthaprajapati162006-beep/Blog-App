
import { Routes, Route, Link, Navigate } from "react-router-dom";
import CreateBlog from "./Createblog";
import Myblog from "./Myblog";
import Profile from "./Profile";
import EditBlog from "./EditBlog";
import DashboardHome from "./DashboardHome";

function Dashboard({ user }) {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50">
  {/* Sidebar */}
  <aside className="hidden md:block w-64 p-6 border-r relative">
    {/* Glow background */}
    <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-2xl opacity-40"></div>

    <div className="relative">
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          Dashboard
        </h2>
        <p className="text-sm text-gray-500">Manage your content</p>
      </div>

      <nav className="space-y-3">
        <Link
          to="/dashboard"
          className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-gray-700 transition-all duration-300 hover:text-white hover:bg-gradient-to-r hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 hover:shadow-lg"
        >
          🏠 Overview
        </Link>
        <Link
          to="/dashboard/myblog"
          className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-gray-700 transition-all duration-300 hover:text-white hover:bg-gradient-to-r hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 hover:shadow-lg"
        >
          📚 My Blog
        </Link>
        <Link
          to="/dashboard/createblog"
          className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-gray-700 transition-all duration-300 hover:text-white hover:bg-gradient-to-r hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 hover:shadow-lg"
        >
          ✍ Create Blog
        </Link>
        <Link
          to="/dashboard/profile"
          className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-gray-700 transition-all duration-300 hover:text-white hover:bg-gradient-to-r hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 hover:shadow-lg"
        >
          👤 Profile
        </Link>
      </nav>
    </div>
  </aside>

  {/* Main Content */}
  <main className="flex-1 p-6">
    <Routes>
      <Route index element={<DashboardHome />} />
      <Route path="myblog" element={<Myblog />} />
      <Route path="createblog" element={<CreateBlog user={user} />} />
      <Route path="profile" element={<Profile />} />
      <Route path="edit/:id" element={<EditBlog user={user} />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  </main>
</div>

  );
}

export default Dashboard;