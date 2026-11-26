import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from "../ThemeToggle";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [isMenuOpen]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/projects', label: 'Projects' },
    { path: '/skills', label: 'Skills' },
    { path: '/education', label: 'Education' },
    { path: '/experience', label: 'Experience' },
    { path: '/contact', label: 'Contact' },
    { path: '/socials', label: 'Social' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b-2 transition-all duration-300 ${
        isScrolled ? 'border-gray-300 dark:border-gray-700 shadow-lg' : 'border-gray-200 dark:border-gray-800 shadow-sm'
      }`}>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex justify-between items-center">

          {/* Logo */}
          <Link to="/" className="text-lg sm:text-xl lg:text-2xl font-extrabold tracking-tight shrink-0">
            <span className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-2.5 py-1 rounded-lg">MZ</span>
            <span className="text-gray-900 dark:text-white ml-2">Portfolio</span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative font-medium py-2 text-sm group ${
                  isActive(link.path) ? 'text-black dark:text-white font-bold' : 'text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 bottom-0 h-[2.5px] bg-black dark:bg-white rounded-full transition-all duration-300 ${
                    isActive(link.path) ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Side - Theme + Hire Me */}
          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/contact"
              className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-2.5 rounded-full text-sm font-bold hover:bg-black dark:hover:bg-gray-200 hover:scale-105 active:scale-95 transition-all border-2 border-gray-900 dark:border-white"
            >
              Hire Me
            </Link>
          </div>

          {/* Mobile - Theme + Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-900 dark:text-white p-2 w-10 h-10 flex items-center justify-center border-2 border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800"
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu: header ke BAHAR */}
      {isMenuOpen && (
        <>
          {/* Overlay */}
          <div
            className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Right Side Sidebar */}
          <div className="lg:hidden fixed top-0 right-0 h-screen w-72 max-w-[80%] bg-white dark:bg-gray-900 border-l-2 border-gray-900 dark:border-gray-700 shadow-[-4px_0px_0px_0px_rgba(0,0,0,1)] p-4 z-[70] overflow-y-auto">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-extrabold text-gray-900 dark:text-white">Menu</span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center border-2 border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-3 px-4 rounded-xl text-base font-medium flex justify-between items-center ${
                    isActive(link.path) ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && <span className="w-1.5 h-1.5 bg-white dark:bg-gray-900 rounded-full shrink-0"></span>}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-3 rounded-full text-center mt-3 text-base font-bold border-2 border-gray-900 dark:border-white hover:bg-black dark:hover:bg-gray-200 transition"
              >
                Hire Me
              </Link>
            </div>
          </div>
        </>
      )}

      {/* Spacer */}
      <div className="h-16 sm:h-"></div>
    </>
  );
};

export default Header;