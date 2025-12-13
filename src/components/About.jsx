import React from 'react';
import AboutImage from '../assets/Interiors1.png';
import AboutImage2 from '../assets/Interiors2.png';

const About = () => {
  return (
    <div className="min-h-screen bg-yellow-50">
      {/* Hero Section */}
      <section className="relative h-[40vh] sm:h-[45vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-50/70 to-yellow-50 z-10" />
        <img 
          src={AboutImage} 
          alt="About Avinya Designs" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-20 text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light tracking-wider sm:tracking-widest text-gray-800 mb-3 sm:mb-4 uppercase">
            About Us
          </h1>
          <div className="w-16 sm:w-20 md:w-24 h-0.5 sm:h-1 bg-[#D29632] mx-auto"></div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-wider sm:tracking-widest text-gray-800 mb-4 sm:mb-6 uppercase">
              Welcome to Avinya Designs
            </h2>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#64A064] tracking-wide mb-6 sm:mb-8">
              Where Vision Meets Craftsmanship
            </h3>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6">
              At <span className="text-[#64A064] font-semibold">Avinya Designs</span>, we believe a home should be more than just walls and furniture — it should be a beautiful reflection of who you are. With a legacy rooted in thoughtful interior design and timeless wood works, we blend aesthetics, function, and tradition to create spaces that tell your story.
            </p>
          </div>

          {/* Our Story */}
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center mb-10 sm:mb-12 md:mb-16">
            <div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#D29632] tracking-wide mb-4 sm:mb-6">
                Our Story
              </h3>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
                Founded with a passion for transforming spaces, Avinya Designs has grown into a trusted name in the world of interior design and wood craftsmanship. Our journey began with a simple mission: to create homes that inspire and spaces that resonate with the people who live in them.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                Over the years, we've worked on countless projects, each unique in its own right, yet all sharing our commitment to quality, innovation, and attention to detail.
              </p>
            </div>
            <div className="relative">
              <img 
                src={AboutImage} 
                alt="Our Story" 
                className="w-full h-auto rounded-lg shadow-2xl shadow-[#64A064]/20"
              />
              <div className="absolute inset-0 border-2 border-[#64A064]/30 rounded-lg pointer-events-none"></div>
            </div>
          </div>

          {/* Our Craft */}
          <div className="mb-10 sm:mb-12 md:mb-16">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#D29632] tracking-wide mb-4 sm:mb-6">
              Our Craft: Designed to Inspire
            </h3>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6">
              Whether you're dreaming of a cozy, well-balanced home or a dynamic, professional workspace, our team brings vision and detail to every project. From smart space planning and bespoke furniture to intricate wood paneling and modular interiors, we make it all come alive with warmth, purpose, and elegance.
            </p>
          </div>

          {/* What Sets Us Apart */}
          <div className="mb-10 sm:mb-12 md:mb-16">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wider sm:tracking-widest text-gray-800 mb-6 sm:mb-8 uppercase text-center">
              What Sets Us Apart
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {/* Card 1 */}
              <div className="bg-white/80 border-2 border-[#64A064] rounded-lg p-5 sm:p-6 hover:bg-[#64A064]/10 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#D29632] rounded-full flex items-center justify-center mb-3 sm:mb-4 mx-auto">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h4 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3 text-center">Innovative Design</h4>
                <p className="text-gray-700 text-xs sm:text-sm text-center leading-relaxed">
                  We stay ahead of trends while honoring timeless design principles, creating spaces that are both modern and enduring.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white/80 border-2 border-[#64A064] rounded-lg p-5 sm:p-6 hover:bg-[#64A064]/10 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#D29632] rounded-full flex items-center justify-center mb-3 sm:mb-4 mx-auto">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3 text-center">Client-Centric Approach</h4>
                <p className="text-gray-700 text-xs sm:text-sm text-center leading-relaxed">
                  Your vision is our blueprint. We work closely with you to understand your needs and bring your dream space to life.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white/80 border-2 border-[#64A064] rounded-lg p-5 sm:p-6 hover:bg-[#64A064]/10 transition-all duration-300 hover:scale-105 sm:col-span-2 lg:col-span-1">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#D29632] rounded-full flex items-center justify-center mb-3 sm:mb-4 mx-auto">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h4 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3 text-center">Quality Craftsmanship</h4>
                <p className="text-gray-700 text-xs sm:text-sm text-center leading-relaxed">
                  From premium materials to skilled artisans, every detail is executed with precision and care.
                </p>
              </div>
            </div>
          </div>

          {/* Our Values */}
          <div className="bg-gradient-to-r from-[#64A064]/10 to-[#D29632]/10 rounded-lg p-6 sm:p-8 border border-[#64A064]/30 mb-10 sm:mb-12 md:mb-16">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 tracking-wide mb-5 sm:mb-6 text-center">
              Our Core Values
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              <div className="text-center">
                <h4 className="text-[#64A064] font-semibold text-base sm:text-lg mb-2">Integrity</h4>
                <p className="text-gray-700 text-xs sm:text-sm">Honest, transparent, and reliable in every interaction.</p>
              </div>
              <div className="text-center">
                <h4 className="text-[#64A064] font-semibold text-base sm:text-lg mb-2">Excellence</h4>
                <p className="text-gray-700 text-xs sm:text-sm">Pursuing the highest standards in design and execution.</p>
              </div>
              <div className="text-center">
                <h4 className="text-[#64A064] font-semibold text-base sm:text-lg mb-2">Innovation</h4>
                <p className="text-gray-700 text-xs sm:text-sm">Embracing creativity and new ideas to deliver unique solutions.</p>
              </div>
              <div className="text-center">
                <h4 className="text-[#64A064] font-semibold text-base sm:text-lg mb-2">Collaboration</h4>
                <p className="text-gray-700 text-xs sm:text-sm">Working hand-in-hand with clients to achieve shared goals.</p>
              </div>
            </div>
          </div>

          {/* Just One Company For Section */}
          <div className="mb-10 sm:mb-12 md:mb-16">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wider sm:tracking-widest text-gray-800 mb-3 sm:mb-4 uppercase text-center">
              Just One Company for
            </h3>
            <h4 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#64A064] tracking-wide mb-8 sm:mb-10 md:mb-12 text-center px-2">
              Interior Design, Production & Implementation
            </h4>
            
            <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-6 sm:gap-8 lg:gap-12">
              {/* Step 1 */}
              <div className="flex flex-col items-center">
                <div className="w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full border-2 border-gray-400 flex items-center justify-center mb-3 sm:mb-4 hover:border-[#64A064] transition-all duration-300">
                  <span className="text-gray-800 text-sm sm:text-base md:text-lg font-medium text-center px-4">Consultation</span>
                </div>
                <div className="h-16 sm:h-20 md:h-24 w-0.5 bg-gray-400"></div>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center">
                 <div className="w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full border-2 border-gray-400 flex items-center justify-center mb-3 sm:mb-4 hover:border-[#64A064] transition-all duration-300">
                  <span className="text-gray-800 text-sm sm:text-base md:text-lg font-medium text-center px-4">Interior Design</span>
                </div>
                <div className="h-16 sm:h-20 md:h-24 w-0.5 bg-gray-400"></div>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center">
                <div className="w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full border-2 border-gray-400 flex items-center justify-center mb-3 sm:mb-4 hover:border-[#64A064] transition-all duration-300">
                  <span className="text-gray-800 text-sm sm:text-base md:text-lg font-medium text-center px-4">Production</span>
                </div>
                <div className="h-16 sm:h-20 md:h-24 w-0.5 bg-gray-400"></div>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col items-center">
                <div className="w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full border-2 border-gray-400 flex items-center justify-center mb-3 sm:mb-4 hover:border-[#64A064] transition-all duration-300">
                  <span className="text-gray-800 text-sm sm:text-base md:text-lg font-medium text-center px-4">Execution</span>
                </div>
                <div className="h-16 sm:h-20 md:h-24 w-0.5 bg-gray-400"></div>
              </div>

              {/* Step 5 */}
              <div className="flex flex-col items-center">
                <div className="w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 rounded-full border-2 border-gray-400 flex items-center justify-center mb-3 sm:mb-4 hover:border-[#64A064] transition-all duration-300">
                  <span className="text-gray-800 text-sm sm:text-base md:text-lg font-medium text-center px-4">After Sales Service</span>
                </div>
                <div className="h-16 sm:h-20 md:h-24 w-0.5 bg-gray-400"></div>
              </div>
            </div>
          </div>

          {/* Easily Accessible Branch Locations */}
          <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center mb-10 sm:mb-12 md:mb-16">
            <div className="relative order-2 md:order-1">
              <img 
                src={AboutImage2} 
                alt="Branch Locations" 
                className="w-full h-auto rounded-lg shadow-2xl shadow-[#64A064]/20"
              />
              <div className="absolute inset-0 border-2 border-[#64A064]/30 rounded-lg pointer-events-none"></div>
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#D29632] tracking-wide mb-4 sm:mb-6">
                Easily Accessible Branch Locations
              </h3>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
                At <span className="text-[#64A064] font-semibold">Avinya Designs</span>, we take pride in our commitment to providing exceptional service to our clients. With strategically located experience centres across Bengaluru, we ensure that our services are easily accessible to customers from various regions.
              </p>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                We understand the importance of accessibility in delivering a seamless customer experience, and our extensive connected experience centres enable us to efficiently serve clients. You can trust us to transform your spaces into stunning, personalised interiors that reflect your unique style and vision.
              </p>
            </div>
          </div>

          {/* Customer Support & After Sales Service */}
          <div className="bg-gradient-to-r from-[#64A064]/10 to-[#D29632]/10 rounded-lg p-6 sm:p-8 md:p-12 border border-[#64A064]/30">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 tracking-wide mb-5 sm:mb-6 text-center">
              Customer Support & After Sales Service
            </h3>
            <div className="space-y-3 sm:space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed max-w-4xl mx-auto">
              <p>
                We understand and ensure durable furniture for each client and maintain a long term relationship. Being committed interior designers and contractors, we are dedicated to provide exceptional service to our clients. Our products come with a <span className="text-[#D29632] font-semibold">10-year warranty</span>.
              </p>
              <p>
                In addition, our dedicated customer care department provides reliable, consistent customer care service making it easy for clients to contact us in case of any questions, comments, or concerns.
              </p>
              <p>
                It is through professionalism and teamwork that we are able to provide the best quality interiors, furnishing, and after-sales service. Our attitude in customer service helps us maintain the reputation of the most reliable home interior design company.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;