import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleResumeClick = () => {
    window.open(
      "https://drive.google.com/file/d/1YqsWd87L8HuHmUOmqwhq_M-ZIscJfy_2/view?usp=sharing",
      "_blank"
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-cyan-500/20">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <div className="flex items-center">
              <div className="w-10 h-10 border-2 border-cyan-400 rounded-lg flex items-center justify-center">
                <span className="text-cyan-400 font-bold text-lg">B</span>
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/about" className="text-cyan-300 hover:text-cyan-400">
              <span className="text-cyan-500 text-sm">01.</span> About
            </Link>
            <Link to="/experience" className="text-cyan-300 hover:text-cyan-400">
              <span className="text-cyan-500 text-sm">02.</span> Experience
            </Link>
            <Link to="/project" className="text-cyan-300 hover:text-cyan-400">
              <span className="text-cyan-500 text-sm">03.</span> Project
            </Link>
            <Link to="/contact" className="text-cyan-300 hover:text-cyan-400">
              <span className="text-cyan-500 text-sm">04.</span> Contact
            </Link>
            <button 
              onClick={handleResumeClick}
              className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded hover:bg-cyan-400/10 transition-all duration-300"
            >
              Resume
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-cyan-400 hover:text-cyan-300"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden mt-4 flex flex-col space-y-4 text-cyan-300">
            <Link to="/about" onClick={() => setMobileOpen(false)}>01. About</Link>
            <Link to="/experience" onClick={() => setMobileOpen(false)}>02. Experience</Link>
            <Link to="/project" onClick={() => setMobileOpen(false)}>03. Project</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)}>04. Contact</Link>
            <button
              onClick={handleResumeClick}
              className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded hover:bg-cyan-400/10 transition-all duration-300"
            >
              Resume
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}