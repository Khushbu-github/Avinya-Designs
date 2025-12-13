import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png';

const AvinyaNavbar = ({ currentPage, setCurrentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'what-we-do', label: 'WHAT WE DO' },
    { id: 'gallery', label: 'GALLERY' },
    { id: 'locations', label: 'LOCATIONS' },
    { id: 'blogs', label: 'BLOGS' },
    { id: 'contact', label: 'CONTACT' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setCurrentPage(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-20">
          {/* Logo - Left */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex-shrink-0"
          >
            <img src={logo} alt="Avinya Designs Logo" className="h-12 w-auto" />
          </button>

          {/* Center - Brand Name */}
          <div className="hidden lg:block lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
            <h1 className="text-2xl font-bold text-[#64A064] tracking-wider">
              AVINYA DESIGNS
            </h1>
          </div>

          {/* Desktop Navigation - Right */}
          <div className="hidden lg:flex items-center space-x-8 ml-auto">
            {navItems.map((item) => (
              <div key={item.id} className="relative">
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 py-2 ${
                    currentPage === item.id
                      ? 'text-[#D29632]'
                      : 'text-gray-800 hover:text-[#64A064]'
                  }`}
                  style={{
                    textShadow: !isScrolled ? '2px 2px 4px rgba(0,0,0,0.8)' : 'none'
                  }}
                >
                  {item.label}
                </button>
                {/* Active indicator */}
                {currentPage === item.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D29632]" />
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button - Complete Right */}
          <div className="lg:hidden ml-auto">
            <button
              className="text-gray-800 hover:text-[#64A064] transition-colors p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                filter: !isScrolled ? 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))' : 'none'
              }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-4 bg-white/95 backdrop-blur-sm shadow-lg space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 ${
                currentPage === item.id
                  ? 'bg-[#D29632]/20 text-[#D29632] border-l-4 border-[#D29632]'
                  : 'text-gray-800 hover:bg-gray-100 hover:text-[#64A064] border-l-4 border-transparent'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default AvinyaNavbar;