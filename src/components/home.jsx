import React, { useState } from 'react';

// Import images from assets
import Kitchen from '../assets/Kitchen.png';
import Bedroom from '../assets/Bedroom.png';
import Livingroom from '../assets/Livingroom.png';
import Diningroom from '../assets/Diningroom.png';
import Interiors1 from '../assets/Interiors1.png';

const Home = () => {
  const [hoveredRoom, setHoveredRoom] = useState(null);

  const stats = [
    {
      label: "SINCE",
      value: "2004",
      filled: false
    },
    {
      label: "PREMIUM",
      subtitle: "Materials",
      filled: true
    },
    {
      label: "10 YEARS",
      subtitle: "Warranty",
      filled: false
    },
    {
      label: "COMPLETION",
      subtitle: "40 Working Days",
      filled: false
    },
    {
      label: "PROJECTS",
      subtitle: "300 Per Month",
      filled: false
    },
    {
      label: "LIFELONG",
      subtitle: "Service Support",
      filled: false
    }
  ];

  const rooms = [
    { id: 'kitchen', name: 'KITCHEN', image: Kitchen },
    { id: 'bedroom', name: 'BEDROOM', image: Bedroom },
    { id: 'living', name: 'LIVING', image: Livingroom },
    { id: 'dining', name: 'DINING', image: Diningroom }
  ];

  return (
    <>
      {/* Stats Section */}
      <section className="bg-black py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-wider sm:tracking-widest mb-8 sm:mb-12 md:mb-16 text-white uppercase px-2">
            Professional Home Interior Design Company
          </h2>

          {/* Stats Circles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center group cursor-pointer">
                <div 
                  className="w-28 h-28 xs:w-32 xs:h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 lg:w-44 lg:h-44 rounded-full flex flex-col items-center justify-center transition-all duration-500 border-2 border-[#64A064] bg-black/50 backdrop-blur-sm group-hover:bg-[#D29632] group-hover:border-[#D29632] group-hover:scale-105 sm:group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-[#D29632]/50"
                >
                  <span 
                    className="text-xs sm:text-sm md:text-base lg:text-lg font-bold text-[#64A064] group-hover:text-white transition-colors duration-300 tracking-wider px-2 text-center"
                  >
                    {stat.label}
                  </span>
                  {stat.value && (
                    <span 
                      className="text-xl sm:text-2xl md:text-3xl font-bold text-white group-hover:text-white transition-colors duration-300 mt-1"
                    >
                      {stat.value}
                    </span>
                  )}
                  {stat.subtitle && (
                    <span 
                      className="text-[10px] sm:text-xs md:text-sm text-gray-300 group-hover:text-white transition-colors duration-300 mt-1 text-center px-2"
                    >
                      {stat.subtitle}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Showcase Section */}
      <section className="bg-black py-6 sm:py-8 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        {/* Desktop Layout - Custom Grid */}
        <div className="hidden md:block w-full max-w-[1400px] mx-auto">
          {/* First Row - Kitchen (full width) */}
          <div
            className="relative overflow-hidden group cursor-pointer h-[300px] md:h-[350px] lg:h-[450px] mb-3"
            onMouseEnter={() => setHoveredRoom('kitchen')}
            onMouseLeave={() => setHoveredRoom(null)}
          >
            <img
              src={Kitchen}
              alt="KITCHEN"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div 
              className={`absolute inset-0 transition-all duration-500 ${
                hoveredRoom === 'kitchen' 
                  ? 'bg-white/70' 
                  : 'bg-black/40'
              }`}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 
                className={`text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-widest transition-all duration-500 ${
                  hoveredRoom === 'kitchen' ? 'scale-110' : 'scale-100'
                }`}
                style={{
                  textShadow: '2px 2px 12px rgba(0,0,0,0.8)'
                }}
              >
                KITCHEN
              </h3>
            </div>
            {hoveredRoom === 'kitchen' && (
              <div className="absolute inset-4 border-2 border-white/50 pointer-events-none animate-pulse" />
            )}
          </div>

          {/* Second Row - Bedroom, Living, Dining */}
          <div className="grid grid-cols-3 gap-3 w-full">
            {/* Bedroom */}
            <div
              className="relative overflow-hidden group cursor-pointer h-[300px] md:h-[350px] lg:h-[450px]"
              onMouseEnter={() => setHoveredRoom('bedroom')}
              onMouseLeave={() => setHoveredRoom(null)}
            >
              <img
                src={Bedroom}
                alt="BEDROOM"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div 
                className={`absolute inset-0 transition-all duration-500 ${
                  hoveredRoom === 'bedroom' 
                    ? 'bg-white/70' 
                    : 'bg-black/40'
                }`}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 
                  className={`text-2xl md:text-3xl lg:text-5xl font-bold text-white tracking-widest transition-all duration-500 ${
                    hoveredRoom === 'bedroom' ? 'scale-110' : 'scale-100'
                  }`}
                  style={{
                    textShadow: '2px 2px 12px rgba(0,0,0,0.8)'
                  }}
                >
                  BEDROOM
                </h3>
              </div>
              {hoveredRoom === 'bedroom' && (
                <div className="absolute inset-4 border-2 border-white/50 pointer-events-none animate-pulse" />
              )}
            </div>

            {/* Living */}
            <div
              className="relative overflow-hidden group cursor-pointer h-[300px] md:h-[350px] lg:h-[450px]"
              onMouseEnter={() => setHoveredRoom('living')}
              onMouseLeave={() => setHoveredRoom(null)}
            >
              <img
                src={Livingroom}
                alt="LIVING"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div 
                className={`absolute inset-0 transition-all duration-500 ${
                  hoveredRoom === 'living' 
                    ? 'bg-white/70' 
                    : 'bg-black/40'
                }`}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 
                  className={`text-2xl md:text-3xl lg:text-5xl font-bold text-white tracking-widest transition-all duration-500 ${
                    hoveredRoom === 'living' ? 'scale-110' : 'scale-100'
                  }`}
                  style={{
                    textShadow: '2px 2px 12px rgba(0,0,0,0.8)'
                  }}
                >
                  LIVING
                </h3>
              </div>
              {hoveredRoom === 'living' && (
                <div className="absolute inset-4 border-2 border-white/50 pointer-events-none animate-pulse" />
              )}
            </div>

            {/* Dining */}
            <div
              className="relative overflow-hidden group cursor-pointer h-[300px] md:h-[350px] lg:h-[450px]"
              onMouseEnter={() => setHoveredRoom('dining')}
              onMouseLeave={() => setHoveredRoom(null)}
            >
              <img
                src={Diningroom}
                alt="DINING"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div 
                className={`absolute inset-0 transition-all duration-500 ${
                  hoveredRoom === 'dining' 
                    ? 'bg-white/70' 
                    : 'bg-black/40'
                }`}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 
                  className={`text-2xl md:text-3xl lg:text-5xl font-bold text-white tracking-widest transition-all duration-500 ${
                    hoveredRoom === 'dining' ? 'scale-110' : 'scale-100'
                  }`}
                  style={{
                    textShadow: '2px 2px 12px rgba(0,0,0,0.8)'
                  }}
                >
                  DINING
                </h3>
              </div>
              {hoveredRoom === 'dining' && (
                <div className="absolute inset-4 border-2 border-white/50 pointer-events-none animate-pulse" />
              )}
            </div>
          </div>
        </div>

        {/* Mobile Layout - Vertical Stack */}
        <div className="md:hidden flex flex-col w-full max-w-[1400px] mx-auto gap-3">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="relative overflow-hidden h-[250px] xs:h-[280px] sm:h-[320px]"
              onClick={() => setHoveredRoom(hoveredRoom === room.id ? null : room.id)}
            >
              {/* Background Image */}
              <img
                src={room.image}
                alt={room.name}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  hoveredRoom === room.id ? 'scale-110' : 'scale-100'
                }`}
              />

              {/* Overlay */}
              <div 
                className={`absolute inset-0 transition-all duration-500 ${
                  hoveredRoom === room.id 
                    ? 'bg-white/70' 
                    : 'bg-black/40'
                }`}
              />

              {/* Room Name */}
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 
                  className={`text-3xl xs:text-4xl sm:text-5xl font-bold text-white tracking-widest transition-all duration-500 ${
                    hoveredRoom === room.id ? 'scale-110' : 'scale-100'
                  }`}
                  style={{
                    textShadow: '2px 2px 12px rgba(0,0,0,0.8)'
                  }}
                >
                  {room.name}
                </h3>
              </div>

              {/* Active Border for Mobile */}
              {hoveredRoom === room.id && (
                <div className="absolute inset-4 border-2 border-white/50 pointer-events-none" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Project Completion Timeline Section */}
      <section className="bg-black py-12 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-wider sm:tracking-widest mb-10 sm:mb-12 md:mb-16 text-white uppercase px-2">
            PROJECT COMPLETION IN <span className="text-[#64A064]">40 WORKING DAYS*</span>
          </h2>

          {/* Timeline Steps */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-10 md:gap-4 lg:gap-6">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center relative w-full md:w-auto">
              <div className="w-32 h-32 xs:w-36 xs:h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full bg-black/50 border-2 border-[#64A064] backdrop-blur-sm flex items-center justify-center mb-4 sm:mb-6 transition-all duration-500 hover:bg-[#D29632] hover:border-[#D29632] hover:scale-105 md:hover:scale-110 hover:shadow-2xl hover:shadow-[#D29632]/50 group">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-[#64A064] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-1 sm:mb-2 text-white px-2">Talk to our Interior Designer</h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-300">& Get an Estimate</p>
              {/* Arrow */}
              <div className="hidden md:block absolute top-16 lg:top-20 -right-8 lg:-right-12 xl:-right-16">
                <svg className="w-6 h-6 lg:w-8 lg:h-8 xl:w-10 xl:h-10 text-[#64A064]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center relative w-full md:w-auto">
              <div className="w-32 h-32 xs:w-36 xs:h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full bg-black/50 border-2 border-[#64A064] backdrop-blur-sm flex items-center justify-center mb-4 sm:mb-6 transition-all duration-500 hover:bg-[#D29632] hover:border-[#D29632] hover:scale-105 md:hover:scale-110 hover:shadow-2xl hover:shadow-[#D29632]/50 group">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-[#64A064] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-1 sm:mb-2 text-white px-2">Detailed Drawing</h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-300">and Approval</p>
              {/* Arrow */}
              <div className="hidden md:block absolute top-16 lg:top-20 -right-8 lg:-right-12 xl:-right-16">
                <svg className="w-6 h-6 lg:w-8 lg:h-8 xl:w-10 xl:h-10 text-[#64A064]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center relative w-full md:w-auto">
              <div className="w-32 h-32 xs:w-36 xs:h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full bg-black/50 border-2 border-[#64A064] backdrop-blur-sm flex items-center justify-center mb-4 sm:mb-6 transition-all duration-500 hover:bg-[#D29632] hover:border-[#D29632] hover:scale-105 md:hover:scale-110 hover:shadow-2xl hover:shadow-[#D29632]/50 group">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-[#64A064] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-1 sm:mb-2 text-white px-2">Production at Own</h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-300">Factories</p>
              {/* Arrow */}
              <div className="hidden md:block absolute top-16 lg:top-20 -right-8 lg:-right-12 xl:-right-16">
                <svg className="w-6 h-6 lg:w-8 lg:h-8 xl:w-10 xl:h-10 text-[#64A064]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center text-center relative w-full md:w-auto">
              <div className="w-32 h-32 xs:w-36 xs:h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full bg-black/50 border-2 border-[#64A064] backdrop-blur-sm flex items-center justify-center mb-4 sm:mb-6 transition-all duration-500 hover:bg-[#D29632] hover:border-[#D29632] hover:scale-105 md:hover:scale-110 hover:shadow-2xl hover:shadow-[#D29632]/50 group">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-[#64A064] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-1 sm:mb-2 text-white px-2">Material Delivery</h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-300">& Execution</p>
              {/* Arrow */}
              <div className="hidden md:block absolute top-16 lg:top-20 -right-8 lg:-right-12 xl:-right-16">
                <svg className="w-6 h-6 lg:w-8 lg:h-8 xl:w-10 xl:h-10 text-[#64A064]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex flex-col items-center text-center w-full md:w-auto">
              <div className="w-32 h-32 xs:w-36 xs:h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full bg-black/50 border-2 border-[#64A064] backdrop-blur-sm flex items-center justify-center mb-4 sm:mb-6 transition-all duration-500 hover:bg-[#D29632] hover:border-[#D29632] hover:scale-105 md:hover:scale-110 hover:shadow-2xl hover:shadow-[#D29632]/50 group">
                <svg className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-[#64A064] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-1 sm:mb-2 text-white px-2">On Time Project</h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-300">Hand Over</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section with Image */}
      <section className="bg-black py-12 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Left - Text Content */}
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-wider sm:tracking-widest text-white leading-tight uppercase">
                Welcome to Avinya Designs
              </h2>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-[#64A064] tracking-wide">
                Where Vision Meets Craftsmanship
              </h3>
              <div className="space-y-3 sm:space-y-4 text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
                <p>
                  At <span className="text-[#64A064] font-semibold">Avinya Designs</span>, we believe a home should be more than just walls and furniture — it should be a beautiful reflection of who you are. With a legacy rooted in thoughtful interior design and timeless wood works, we blend aesthetics, function, and tradition to create spaces that tell your story.
                </p>
                <h4 className="text-lg sm:text-xl md:text-2xl font-light text-[#D29632] tracking-wide mt-4 sm:mt-6">
                  Our Craft: Designed to Inspire
                </h4>
                <p>
                  Whether you're dreaming of a cozy, well-balanced home or a dynamic, professional workspace, our team brings vision and detail to every project. From smart space planning and bespoke furniture to intricate wood paneling and modular interiors, we make it all come alive with warmth, purpose, and elegance.
                </p>
              </div>
            </div>

            {/* Right - Image */}
            <div className="relative group order-first md:order-last">
              <img 
                src={Interiors1} 
                alt="Interior Design" 
                className="w-full h-auto rounded-lg shadow-2xl shadow-[#64A064]/20 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 border-2 border-[#64A064]/30 rounded-lg pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="bg-black py-12 sm:py-14 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-wider sm:tracking-widest mb-10 sm:mb-12 md:mb-16 text-white uppercase px-2">
            What Our Clients Say
          </h2>

          {/* Testimonials Grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {/* Testimonial 1 */}
            <div className="bg-black/50 border-2 border-[#64A064] backdrop-blur-sm p-6 sm:p-8 rounded-lg transition-all duration-500 hover:bg-[#64A064]/10 hover:border-[#D29632] hover:scale-105 hover:shadow-2xl hover:shadow-[#D29632]/30">
              <div className="flex items-center mb-3 sm:mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-[#D29632]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6 italic">
                "Avinya Designs completely transformed our 3BHK apartment in Indiranagar. The team's attention to detail and understanding of our needs was exceptional. They delivered everything within 40 days as promised!"
              </p>
              <div className="border-t border-[#64A064]/30 pt-3 sm:pt-4">
                <h4 className="text-white font-semibold text-base sm:text-lg">Priya Sharma</h4>
                <p className="text-[#64A064] text-xs sm:text-sm">Indiranagar, Bengaluru</p>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-black/50 border-2 border-[#64A064] backdrop-blur-sm p-6 sm:p-8 rounded-lg transition-all duration-500 hover:bg-[#64A064]/10 hover:border-[#D29632] hover:scale-105 hover:shadow-2xl hover:shadow-[#D29632]/30">
              <div className="flex items-center mb-3 sm:mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-[#D29632]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6 italic">
                "The modular kitchen and custom woodwork they designed for our Whitefield home is simply stunning. Premium materials, excellent craftsmanship, and the 10-year warranty gives us complete peace of mind."
              </p>
              <div className="border-t border-[#64A064]/30 pt-3 sm:pt-4">
                <h4 className="text-white font-semibold text-base sm:text-lg">Rajesh Kumar</h4>
                <p className="text-[#64A064] text-xs sm:text-sm">Whitefield, Bengaluru</p>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-black/50 border-2 border-[#64A064] backdrop-blur-sm p-6 sm:p-8 rounded-lg transition-all duration-500 hover:bg-[#64A064]/10 hover:border-[#D29632] hover:scale-105 hover:shadow-2xl hover:shadow-[#D29632]/30">
              <div className="flex items-center mb-3 sm:mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-[#D29632]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6 italic">
                "Working with Avinya Designs was a breeze! From the initial consultation to the final handover, everything was professional and transparent. Our Koramangala villa looks absolutely gorgeous now!"
              </p>
              <div className="border-t border-[#64A064]/30 pt-3 sm:pt-4">
                <h4 className="text-white font-semibold text-base sm:text-lg">Lakshmi Venkatesh</h4>
                <p className="text-[#64A064] text-xs sm:text-sm">Koramangala, Bengaluru</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;