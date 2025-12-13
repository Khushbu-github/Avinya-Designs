import React, { useState } from 'react';
import Kitchen from '../assets/Kitchen.png';
import Bedroom from '../assets/Bedroom.png';
import Livingroom from '../assets/Livingroom.png';
import Diningroom from '../assets/Diningroom.png';
import Kidsroom from '../assets/Kidsroom.jpeg';
import Interiors1 from '../assets/Interiors1.png';
import Interiors2 from '../assets/Interiors2.png';

const WhatWeDo = () => {
  const [hoveredRoom, setHoveredRoom] = useState(null);

  const rooms = [
    { id: 'kitchen', name: 'KITCHEN', image: Kitchen },
    { id: 'bedroom', name: 'BEDROOM', image: Bedroom },
    { id: 'living', name: 'LIVING', image: Livingroom },
    { id: 'dining', name: 'DINING', image: Diningroom },
    { id: 'kidsroom', name: 'KIDS ROOM', image: Kidsroom }
  ];

  return (
    <div className="min-h-screen bg-yellow-50">
      {/* Hero Section */}
      <section className="relative h-[40vh] sm:h-[45vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-50/70 to-yellow-50 z-10" />
        <img 
          src={Interiors1} 
          alt="What We Do" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-20 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-wider sm:tracking-widest text-gray-800 mb-3 sm:mb-4 uppercase">
            What We Do
          </h1>
          <div className="w-16 sm:w-20 md:w-24 h-0.5 sm:h-1 bg-[#D29632] mx-auto"></div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Custom-Made Home Interiors Section */}
          <div className="mb-12 sm:mb-16 md:mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-wider sm:tracking-widest text-gray-800 mb-4 sm:mb-6 uppercase text-center">
              Custom-Made Home Interiors
            </h2>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#64A064] tracking-wide mb-6 sm:mb-8 text-center px-2">
              Designing Spaces. Defining Lifestyles.
            </h3>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6 max-w-5xl mx-auto">
              "Made for you" may be an accurate phrase to express what we do in interiors. We have been designing and executing exquisite home interiors since <span className="text-[#D29632] font-semibold">2010</span>. Custom-made interior is the best way to ensure that modular kitchen, wardrobes and other furniture perfectly fits to the spaces.
            </p>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6 max-w-5xl mx-auto">
              Our interior designers possess impeccable ability to understand client's requirements and provide the best space planning for a house or flat. <span className="text-[#64A064] font-semibold">Avinya Designs'</span> fully equipped modular kitchen is distinct with its unique design and most modern features. We plan and make contemporary style furniture for bedrooms, living and dining rooms as well.
            </p>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed max-w-5xl mx-auto">
              Innovative ideas, creative designs and ability to deliver the promises on time enables us to retain the leadership in this field. Our products come with a <span className="text-[#D29632] font-semibold">10-year warranty</span>.
            </p>
          </div>

          {/* Our Services */}
          <div className="mb-12 sm:mb-16 md:mb-20">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wider sm:tracking-widest text-gray-800 mb-6 sm:mb-8 uppercase text-center">
              Our Services
            </h3>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed max-w-5xl mx-auto text-center">
              At <span className="text-[#64A064] font-semibold">Avinya Designs</span>, every service we offer is rooted in a single principle — to bring thoughtful design and timeless woodwork into your everyday life. Whether you're building from scratch or redesigning a corner you hold dear, we provide elegant, functional, and custom-crafted solutions that stand the test of time.
            </p>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed max-w-5xl mx-auto text-center mt-3 sm:mt-4">
              Explore our range of services below and see how we turn ideas into living, breathing spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Room Showcase Section */}
      <section className="bg-yellow-50 py-6 sm:py-8 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        {/* Desktop Layout - Custom Grid */}
        <div className="hidden md:block w-full max-w-[1400px] mx-auto">
          {/* First Row - Kitchen and Kids Room */}
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div
              className="relative overflow-hidden group cursor-pointer h-[300px] md:h-[350px] lg:h-[450px]"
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
                  className={`text-3xl md:text-4xl lg:text-6xl font-bold text-white tracking-widest transition-all duration-500 ${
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

            <div
              className="relative overflow-hidden group cursor-pointer h-[300px] md:h-[350px] lg:h-[450px]"
              onMouseEnter={() => setHoveredRoom('kidsroom')}
              onMouseLeave={() => setHoveredRoom(null)}
            >
              <img
                src={Kidsroom}
                alt="KIDS ROOM"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div 
                className={`absolute inset-0 transition-all duration-500 ${
                  hoveredRoom === 'kidsroom' 
                    ? 'bg-white/70' 
                    : 'bg-black/40'
                }`}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 
                  className={`text-3xl md:text-4xl lg:text-6xl font-bold text-white tracking-widest transition-all duration-500 ${
                    hoveredRoom === 'kidsroom' ? 'scale-110' : 'scale-100'
                  }`}
                  style={{
                    textShadow: '2px 2px 12px rgba(0,0,0,0.8)'
                  }}
                >
                  KIDS ROOM
                </h3>
              </div>
              {hoveredRoom === 'kidsroom' && (
                <div className="absolute inset-4 border-2 border-white/50 pointer-events-none animate-pulse" />
              )}
            </div>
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

      {/* Why Customized Home Interiors Section */}
      <section className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 bg-yellow-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center mb-12 sm:mb-14 md:mb-16">
            {/* Image Left */}
            <div className="relative order-2 md:order-1">
              <img 
                src={Interiors1} 
                alt="Why Customized Home Interiors" 
                className="w-full h-auto rounded-lg shadow-2xl shadow-[#64A064]/20"
              />
              <div className="absolute inset-0 border-2 border-[#64A064]/30 rounded-lg pointer-events-none"></div>
            </div>

            {/* Content Right */}
            <div className="order-1 md:order-2">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#D29632] tracking-wide mb-4 sm:mb-6">
                Why Customized Home Interiors?
              </h3>
              <ul className="space-y-3 sm:space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
                <li className="flex items-start">
                  <span className="text-[#64A064] mr-2 sm:mr-3 mt-1 text-lg">•</span>
                  <span>Creating rather than accepting what is available ensures complete satisfaction of users.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#64A064] mr-2 sm:mr-3 mt-1 text-lg">•</span>
                  <span>Clients have the opportunity to choose materials for making furniture and decor.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#64A064] mr-2 sm:mr-3 mt-1 text-lg">•</span>
                  <span>Customizations are as per requirements of each client and a design theme.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#64A064] mr-2 sm:mr-3 mt-1 text-lg">•</span>
                  <span>Customize furniture as per design, measuring actual space at site.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#64A064] mr-2 sm:mr-3 mt-1 text-lg">•</span>
                  <span>Interaction between designer and client at each phase till finalization ensures scope for improvement to meet the objectives of customized home interiors.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#64A064] mr-2 sm:mr-3 mt-1 text-lg">•</span>
                  <span>Clients get to select accessories and fittings and create cabinets accordingly.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#64A064] mr-2 sm:mr-3 mt-1 text-lg">•</span>
                  <span>Enhance storage capabilities and make the most of difficult spaces.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#64A064] mr-2 sm:mr-3 mt-1 text-lg">•</span>
                  <span>Enables you to have furniture with a suitable color that blends with your color scheme.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#64A064] mr-2 sm:mr-3 mt-1 text-lg">•</span>
                  <span>Plan and modify interior works as per budget. Clients get to study the estimate and drawings and alter plans during the design stage as per budget.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Touch Section */}
      <section className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 bg-yellow-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            {/* Content Left */}
            <div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#D29632] tracking-wide mb-4 sm:mb-6">
                Give a Personalized Touch to Your Dream Home
              </h3>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
                We bring customization to your fingertips, from the initial consultation through the end process; our team of interior designers will provide you with all the support and advice so you get a personalized touch in your dream home.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
                Over the years, we have worked with <span className="text-[#64A064] font-semibold">14000+ clients</span> and we provide interior design and furnishing services, which are more than just about styles and finishes. <span className="text-[#64A064] font-semibold">Avinya Designs</span> provides you a fully bespoke service on home interior design to your brief.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                All our products are custom made from the finest materials. With respect for the past and an eye on the future, our high level of machinery and quality checks help you realize your dream home interiors with fully customized products and quality.
              </p>
            </div>

            {/* Image Right */}
            <div className="relative">
              <img 
                src={Interiors2} 
                alt="Personalized Dream Home" 
                className="w-full h-auto rounded-lg shadow-2xl shadow-[#64A064]/20"
              />
              <div className="absolute inset-0 border-2 border-[#64A064]/30 rounded-lg pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhatWeDo;