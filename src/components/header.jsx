import React from 'react';
import { Menu } from 'lucide-react';
import logo from '../assets/logo.png';

const AvinyaNavbar = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'what-we-do', label: 'WHAT WE DO' },
    { id: 'gallery', label: 'GALLERY' },
    { id: 'locations', label: 'LOCATIONS' },
    { id: 'blogs', label: 'BLOGS' },
    { id: 'contact', label: 'CONTACT' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-4 cursor-pointer"
            onClick={() => setCurrentPage('home')}
          >
            <img 
              src={logo} 
              alt="Avinya Designs" 
              className="h-16 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span className="text-[#D29632] text-2xl font-serif tracking-wider">AVINYA</span>
              <span className="text-[#64A064] text-xs font-sans tracking-widest">DESIGNS</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.id} className="relative">
                <button
                  onClick={() => setCurrentPage(item.id)}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 py-2
                    ${currentPage === item.id
                      ? 'text-[#D29632]'
                      : 'text-white hover:text-[#64A064]'
                    }`}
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
          <button className="lg:hidden text-white p-2">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AvinyaNavbar;