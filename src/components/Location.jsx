import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';
import Interiors1 from '../assets/Interiors1.png';

const Locations = () => {
  const [hoveredLocation, setHoveredLocation] = useState(null);

  const location = {
    name: "Avinya Designs - Banashankari",
    address: "#27, Subhash Chandra Bose Rd, Banashankari Stage II, Bendre Nagar, Bengaluru, Karnataka 560070",
    phone: "+91 99001 92790",
    email: "contact@avinyadesigns.com",
    hours: "Mon - Sat: 10:00 AM - 7:00 PM",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=27+Subhash+Chandra+Bose+Rd+Banashankari+Stage+II+Bendre+Nagar+Bengaluru+Karnataka+560070",
    coordinates: "12.9352° N, 77.5454° E"
  };

  return (
    <div className="min-h-screen bg-yellow-50">
      {/* Hero Section */}
      <section className="relative h-[40vh] sm:h-[45vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-50/70 to-yellow-50 z-10" />
        <img 
          src={Interiors1} 
          alt="Our Locations" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-20 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-wider sm:tracking-widest text-gray-800 mb-3 sm:mb-4 uppercase">
            Our Location
          </h1>
          <div className="w-16 sm:w-20 md:w-24 h-0.5 sm:h-1 bg-[#D29632] mx-auto"></div>
          <p className="text-gray-700 text-sm sm:text-base md:text-lg mt-4 sm:mt-6 max-w-2xl mx-auto px-4">
            Visit our experience center and discover how we can transform your space
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Location Card */}
          <div 
            className="bg-gradient-to-br from-white via-[#64A064]/5 to-[#D29632]/5 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#64A064]/30 shadow-2xl hover:shadow-[#64A064]/50 transition-all duration-500 mb-10 sm:mb-12 md:mb-16"
            onMouseEnter={() => setHoveredLocation(true)}
            onMouseLeave={() => setHoveredLocation(false)}
          >
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left Side - Location Details */}
              <div className="p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center space-y-5 sm:space-y-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800 mb-2 tracking-wide">
                    {location.name}
                  </h2>
                  <div className="w-16 sm:w-20 h-0.5 sm:h-1 bg-[#D29632] rounded-full"></div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3 sm:gap-4 group">
                  <div className="bg-[#64A064] p-2.5 sm:p-3 rounded-full group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#D29632] font-semibold mb-1 text-sm sm:text-base">Address</h3>
                    <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">{location.address}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3 sm:gap-4 group">
                  <div className="bg-[#D29632] p-2.5 sm:p-3 rounded-full group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#D29632] font-semibold mb-1 text-sm sm:text-base">Phone</h3>
                    <a 
                      href={`tel:${location.phone}`}
                      className="text-gray-700 text-xs sm:text-sm hover:text-[#64A064] transition-colors"
                    >
                      {location.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 sm:gap-4 group">
                  <div className="bg-[#64A064] p-2.5 sm:p-3 rounded-full group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#D29632] font-semibold mb-1 text-sm sm:text-base">Email</h3>
                    <a 
                      href={`mailto:${location.email}`}
                      className="text-gray-700 text-xs sm:text-sm hover:text-[#64A064] transition-colors break-all"
                    >
                      {location.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3 sm:gap-4 group">
                  <div className="bg-[#D29632] p-2.5 sm:p-3 rounded-full group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#D29632] font-semibold mb-1 text-sm sm:text-base">Working Hours</h3>
                    <p className="text-gray-700 text-xs sm:text-sm">{location.hours}</p>
                    <p className="text-gray-600 text-[10px] sm:text-xs mt-1">Sunday: Closed</p>
                  </div>
                </div>

                {/* Get Directions Button */}
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#64A064] hover:bg-[#64A064]/80 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-[#64A064]/50 w-fit"
                >
                  <Navigation className="w-4 h-4 sm:w-5 sm:h-5" />
                  Get Directions
                </a>
              </div>

              {/* Right Side - Map */}
              <div className="relative h-[350px] sm:h-[400px] md:h-full md:min-h-[500px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.8982!2d77.5454!3d12.9352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU2JzA2LjciTiA3N8KwMzInNDMuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                  title="Avinya Designs Location"
                ></iframe>
                <div className="absolute inset-0 border-l-2 md:border-l-4 border-[#64A064] pointer-events-none"></div>
              </div>
            </div>
          </div>

          {/* Additional Info Section */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Easy Accessibility */}
            <div className="bg-gradient-to-br from-[#64A064]/10 to-transparent border-2 border-[#64A064]/30 rounded-xl p-5 sm:p-6 hover:border-[#64A064] transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#64A064] rounded-full flex items-center justify-center mb-3 sm:mb-4 mx-auto">
                <MapPin className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3 text-center">Easy to Find</h3>
              <p className="text-gray-700 text-xs sm:text-sm text-center leading-relaxed">
                Located in the heart of Banashankari Stage II, easily accessible from all parts of Bengaluru.
              </p>
            </div>

            {/* Parking */}
            <div className="bg-gradient-to-br from-[#D29632]/10 to-transparent border-2 border-[#D29632]/30 rounded-xl p-5 sm:p-6 hover:border-[#D29632] transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#D29632] rounded-full flex items-center justify-center mb-3 sm:mb-4 mx-auto">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3 text-center">Ample Parking</h3>
              <p className="text-gray-700 text-xs sm:text-sm text-center leading-relaxed">
                Convenient parking space available for all visitors at our experience center.
              </p>
            </div>

            {/* Showroom */}
            <div className="bg-gradient-to-br from-[#64A064]/10 to-transparent border-2 border-[#64A064]/30 rounded-xl p-5 sm:p-6 hover:border-[#64A064] transition-all duration-300 hover:scale-105 sm:col-span-2 md:col-span-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#64A064] rounded-full flex items-center justify-center mb-3 sm:mb-4 mx-auto">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3 text-center">Experience Center</h3>
              <p className="text-gray-700 text-xs sm:text-sm text-center leading-relaxed">
                Visit our showroom to see our designs and discuss your project with our expert team.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-10 sm:mt-12 md:mt-16 bg-gradient-to-r from-[#64A064]/10 via-[#D29632]/10 to-[#64A064]/10 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 border border-[#64A064]/30 text-center">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-3 sm:mb-4">
              Ready to Transform Your Space?
            </h3>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg mb-5 sm:mb-6 max-w-2xl mx-auto px-2">
              Visit us today or schedule a consultation with our design experts. We're here to bring your vision to life!
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center">
              <a
                href={`tel:${location.phone}`}
                className="inline-flex items-center justify-center gap-2 bg-[#D29632] hover:bg-[#D29632]/80 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                Call Us Now
              </a>
              <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#64A064] hover:bg-[#64A064]/80 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                Visit Showroom
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Locations;