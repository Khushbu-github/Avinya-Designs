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
        isScrolled 
          ? 'bg-yellow-50/95 backdrop-blur-sm shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center h-16 sm:h-20">
          {/* Logo - Left */}
          <div 
            className="cursor-pointer flex-shrink-0"
            onClick={() => handleNavClick('home')}
          >
            <img 
              src={logo} 
              alt="Avinya Designs" 
              className="h-12 sm:h-16 w-auto object-contain"
            />
          </div>

          {/* Center - Brand Name */}
          <div className="hidden lg:flex flex-col justify-center flex-1 items-center">
            <span className="text-[#D29632] text-2xl xl:text-3xl font-serif tracking-wider leading-tight">AVINYA</span>
            <span className="text-[#64A064] text-sm font-sans tracking-widest -mt-1">DESIGNS</span>
          </div>

          {/* Desktop Navigation - Right */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-6 flex-shrink-0">
            {navItems.map((item) => (
              <div key={item.id} className="relative">
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 py-2
                    ${currentPage === item.id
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
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D29632] rounded-full" />
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-gray-800 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              filter: !isScrolled ? 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))' : 'none'
            }}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-yellow-50/98 backdrop-blur-md border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium tracking-wide transition-all duration-200
                  ${currentPage === item.id
                    ? 'bg-[#D29632]/20 text-[#D29632] border-l-4 border-[#D29632]'
                    : 'text-gray-800 hover:bg-gray-100 hover:text-[#64A064] border-l-4 border-transparent'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AvinyaNavbar;