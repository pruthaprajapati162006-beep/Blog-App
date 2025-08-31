import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Creators from "./Creators";
import Signup from './Signup';
import Login from './Login';
import Dashboard from './dashboard/Dashboard';
import axios from './axios';
import BlogDetails from "./BlogDetails";


function Main() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  // Dark/Light mode removed

  const toggleNavbar = () => setIsOpen(!isOpen);

  useEffect(() => {
    axios.get('/auth/me')
      .then(res => {
        if (res.data.isLoggedIn) {
          setIsLoggedIn(true);
          setUser(res.data.user);
        } else {
          setIsLoggedIn(false);
          setUser(null);
        }
      })
      .catch(() => {
        setIsLoggedIn(false);
        setUser(null);
      });
  }, []);

  const handleLogout = () => {
    axios.post('/auth/logout').then(() => {
      setIsLoggedIn(false);
      setUser(null);
    });
  };

  const handleAuthSuccess = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
  };

  // Theme toggle removed

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50">
        {/* Navbar */}
        <nav className="fixed top-0 left-0 w-full z-50 shadow-lg">
          <div className="relative bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600" />
                  <Link to="/" className="text-gray-900 font-extrabold text-xl tracking-tight">MySite</Link>
                </div>

                <div className="hidden md:flex items-center space-x-6">
                  <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">Home</Link>
                  <Link to="/creators" className="text-gray-700 hover:text-blue-600 transition-colors">Creators</Link>
                  <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors">About</Link>
                  <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</Link>
                </div>

                {/* Auth Buttons */}
                <div className="hidden md:flex items-center space-x-3">
                  {!isLoggedIn ? (
                    <>
                      <Link to="/login" className="inline-flex items-center rounded-md border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50">Login</Link>
                      <Link to="/signup" className="inline-flex items-center rounded-md bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-lg hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600">Signup</Link>
                    </>
                  ) : (
                    <>
                      <Link to="/dashboard" className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700">Dashboard</Link>
                      <button onClick={handleLogout} className="inline-flex items-center rounded-md border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50">Logout</button>
                    </>
                  )}
                  {/* Theme toggle removed */}
                </div>

                {/* Mobile menu button */}
                <div className="md:hidden flex items-center">
                  <button onClick={toggleNavbar} aria-label="Toggle menu" className="text-gray-800 focus:outline-none">
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      {isOpen ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                      )}
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
              <div className="md:hidden border-t bg-white/90 backdrop-blur px-4 pb-4 space-y-2">
                <Link to="/" onClick={toggleNavbar} className="block py-2 text-gray-800">Home</Link>
                <Link to="/creators" onClick={toggleNavbar} className="block py-2 text-gray-800">Creators</Link>
                <Link to="/about" onClick={toggleNavbar} className="block py-2 text-gray-800">About</Link>
                <Link to="/contact" onClick={toggleNavbar} className="block py-2 text-gray-800">Contact</Link>

                {!isLoggedIn ? (
                  <div className="pt-2 flex gap-2">
                    <Link to="/login" onClick={toggleNavbar} className="flex-1 inline-flex items-center justify-center rounded-md border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50">Login</Link>
                    <Link to="/signup" onClick={toggleNavbar} className="flex-1 inline-flex items-center justify-center rounded-md bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-lg">Signup</Link>
                  </div>
                ) : (
                  <div className="pt-2 flex gap-2">
                    <Link to="/dashboard" onClick={toggleNavbar} className="flex-1 inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700">Dashboard</Link>
                    <button onClick={() => { handleLogout(); toggleNavbar(); }} className="flex-1 inline-flex items-center justify-center rounded-md border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50">Logout</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>

        {/* Routes */}
        <div className="p-6 pt-24 animate-floatUp">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/creators" element={<Creators />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signup" element={<Signup onAuthSuccess={handleAuthSuccess} />} />
            <Route path="/login" element={<Login onAuthSuccess={handleAuthSuccess} />} />
            <Route path="/dashboard/*" element={<Dashboard user={user} />} />
            <Route path="/blogs/:id" element={<BlogDetails />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t bg-white/70 backdrop-blur">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              {/* Brand + Newsletter */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600" />
                  <span className="text-lg font-extrabold tracking-tight text-gray-900">MySite</span>
                </div>
                <p className="text-sm text-gray-600 mb-4">Insights, stories, and ideas from creators around the world.</p>
                <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2">
                  <input type="email" required placeholder="Your email" className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                  <button className="rounded-md bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600">Subscribe</button>
                </form>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Explore</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
                  <li><Link to="/creators" className="hover:text-blue-600">Creators</Link></li>
                  <li><Link to="/about" className="hover:text-blue-600">About</Link></li>
                  <li><Link to="/contact" className="hover:text-blue-600">Contact</Link></li>
                  {isLoggedIn && <li><Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link></li>}
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Resources</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><a className="hover:text-blue-600" href="#tags">Tags</a></li>
                  <li><a className="hover:text-blue-600" href="#guides">Guides</a></li>
                  <li><a className="hover:text-blue-600" href="#help">Help Center</a></li>
                </ul>
              </div>

              {/* Social */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Follow</h4>
                <div className="flex items-center gap-3">
                  <a aria-label="Twitter" href="https://twitter.com" target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-gray-700"><path d="M8 19c7.732 0 11.946-6.41 11.946-11.946 0-.182 0-.364-.012-.545A8.54 8.54 0 0 0 22 3.92a8.19 8.19 0 0 1-2.357.646A4.118 4.118 0 0 0 21.448 2a8.224 8.224 0 0 1-2.605.996A4.107 4.107 0 0 0 11.07 6.03a11.65 11.65 0 0 1-8.457-4.287 4.106 4.106 0 0 0 1.27 5.482A4.073 4.073 0 0 1 2.8 6.8v.052a4.106 4.106 0 0 0 3.292 4.022 4.095 4.095 0 0 1-1.852.07 4.108 4.108 0 0 0 3.834 2.85A8.233 8.233 0 0 1 2 17.557a11.616 11.616 0 0 0 6 1.757"/></svg>
                  </a>
                  <a aria-label="GitHub" href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-gray-700" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.01-1.022-.014-1.855-2.782.605-3.369-1.192-3.369-1.192-.454-1.156-1.11-1.464-1.11-1.464-.907-.62.069-.607.069-.607 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.833.091-.647.35-1.088.636-1.339-2.22-.253-4.555-1.112-4.555-4.945 0-1.092.39-1.986 1.03-2.686-.103-.254-.447-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.748-1.027 2.748-1.027.546 1.379.202 2.397.1 2.651.64.7 1.028 1.594 1.028 2.686 0 3.842-2.338 4.69-4.566 4.939.359.31.679.921.679 1.855 0 1.338-.012 2.415-.012 2.742 0 .268.18.58.688.481A10.02 10.02 0 0 0 22 12.017C22 6.484 17.523 2 12 2Z" clipRule="evenodd"/></svg>
                  </a>
                  <a aria-label="LinkedIn" href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-gray-700"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0zM8 8h4.8v2.2h.1c.7-1.3 2.5-2.7 5.1-2.7C22.6 7.5 24 10 24 14.1V24h-5v-8.7c0-2.1-.8-3.6-2.7-3.6-1.5 0-2.4 1-2.8 2-.1.3-.1.8-.1 1.2V24H8z"/></svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-600">
              <div>© {new Date().getFullYear()} MySite Blog. All rights reserved.</div>
              <div className="flex items-center gap-4">
                <a className="hover:text-blue-600" href="#privacy">Privacy</a>
                <a className="hover:text-blue-600" href="#terms">Terms</a>
                <a className="hover:text-blue-600" href="#cookies">Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default Main;