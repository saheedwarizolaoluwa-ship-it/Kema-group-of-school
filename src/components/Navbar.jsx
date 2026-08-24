import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
     { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' },
    { path: '/result', label: 'Result' },
   
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-[70px] flex items-center px-5 transition-all duration-500 ${
      scrolled 
        ? 'bg-white shadow-lg border-b border-gray-100' 
        : 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100'
    }`}>
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-center h-[70px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 text-xl font-bold text-gray-900">
            <span className="text-3xl">🏫</span>
            <span>Kema Group of School</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block ml-1 animate-pulse"></span>
                )}
              </Link>
            ))}
            
            {/* Login Button */}
            <Link
              to="/login"
              className="ml-2 px-6 py-2 rounded-lg font-semibold text-sm bg-green-600 text-white hover:bg-green-700 hover:shadow-lg transition-all duration-300"
            >
              Login
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-3xl text-gray-700 hover:bg-gray-100 transition-colors duration-300"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 px-2 rounded-xl mt-2 flex flex-col gap-1 bg-white shadow-lg border border-gray-100">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/login"
              className="mt-2 px-4 py-3 rounded-lg font-semibold text-center bg-green-600 text-white hover:bg-green-700 transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;