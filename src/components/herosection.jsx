import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Images from src/assets/
import c1 from '../assets/Kitchen.png';
import c2 from '../assets/Bedroom.png';
import c3 from '../assets/Livingroom.png';
import c4 from '../assets/Interiors1.png';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const slides = [
    { 
      image: c1, 
      title: "100% Customised Kitchen | Bedroom | Living | Dining",
      subtitle: "Starting at 6.3 Lac*",
      disclaimer: "*T&C Apply"
    },
    { 
      image: c2, 
      title: "Project Handover In 40 Working Days*",
      subtitle: "Starting at 6.3 Lac*",
      disclaimer: "*T&C Apply"
    },
    { 
      image: c3, 
      title: "India's Most Trusted Interior Company",
      subtitle: "Starting at 6.3 Lac*",
      disclaimer: "*T&C Apply"
    },
    { 
      image: c4, 
      title: "Smart Space Planning For Modern Indian Homes",
      subtitle: "Starting at 6.3 Lac*",
      disclaimer: "*T&C Apply"
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToPrevious = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToNext = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <div className="relative w-full h-screen overflow-hidden font-sans bg-black">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Background Image - Multiple optimization techniques */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src={slide.image}
              alt={`Slide ${index + 1}`}
              className="w-full h-full"
              style={{ 
                objectFit: 'cover',
                objectPosition: 'center',
                imageRendering: '-webkit-optimize-contrast',
                WebkitBackfaceVisibility: 'hidden',
                backfaceVisibility: 'hidden',
                transform: 'translateZ(0) scale(1.001)',
                WebkitTransform: 'translateZ(0) scale(1.001)',
                willChange: 'transform',
                filter: 'contrast(1.05) brightness(1.02)',
              }}
              loading="eager"
              decoding="async"
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                e.currentTarget.src = "https://via.placeholder.com/1920x1080/111111/FFD700?text=IMAGE+MISSING";
              }}
            />
          </div>

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />

          {/* TEXT CONTENT - Bottom aligned */}
          <div className="absolute bottom-20 sm:bottom-24 md:bottom-28 left-0 right-0 z-10 px-4 sm:px-8 md:px-16 lg:px-24">
            <div className="max-w-4xl">
              {/* Main Title */}
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl
                  font-normal text-white leading-tight mb-4
                  tracking-wide"
                style={{
                  textShadow: "2px 2px 8px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.5)",
                  WebkitFontSmoothing: 'antialiased',
                  MozOsxFontSmoothing: 'grayscale',
                }}
              >
                {slide.title}
              </h2>

              {/* Yellow Price Badge */}
              <div className="inline-block bg-[#D29632] px-5 py-2 mb-2">
                <span className="text-lg sm:text-xl md:text-2xl font-semibold text-black">
                  {slide.subtitle}
                </span>
              </div>

              {/* Disclaimer */}
              <p className="text-white text-xs sm:text-sm mt-2 opacity-80">
                {slide.disclaimer}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        aria-label="Previous slide"
        className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-20 
                   bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white 
                   p-2 sm:p-3 md:p-4 rounded-full transition-all
                   active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#D29632]"
      >
        <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />
      </button>
      
      <button
        onClick={goToNext}
        aria-label="Next slide"
        className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-20 
                   bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white 
                   p-2 sm:p-3 md:p-4 rounded-full transition-all
                   active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#D29632]"
      >
        <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 
              ${index === currentSlide 
                ? 'bg-[#D29632] w-6 sm:w-8' 
                : 'bg-white/50 hover:bg-white/80'
              }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;