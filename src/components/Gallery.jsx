import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// Import all images (using ../ to go up from components folder to src folder)
import G1 from '../assets/G1.jpg';
import G2 from '../assets/G2.jpg';
import G3 from '../assets/G3.jpg';
import G4 from '../assets/G4.jpg';
import G5 from '../assets/G5.jpg';
import G6 from '../assets/G6.jpg';
import G7 from '../assets/G7.jpg';
import G8 from '../assets/G8.jpg';
import G9 from '../assets/G9.jpg';
import G10 from '../assets/G10.jpg';
import G11 from '../assets/G11.jpg';
import G12 from '../assets/G12.jpg';
import G13 from '../assets/G13.jpg';
import G14 from '../assets/G14.jpg';
import G15 from '../assets/G15.jpg';
import G16 from '../assets/G16.jpg';
import G17 from '../assets/G17.jpg';
import G18 from '../assets/G18.jpg';
import G19 from '../assets/G19.jpg';
import G20 from '../assets/G20.jpg';
import G21 from '../assets/G21.jpg';
import G22 from '../assets/G22.jpg';
import G23 from '../assets/G23.jpg';
import G24 from '../assets/G24.jpg';
import G25 from '../assets/G25.jpg';
import G26 from '../assets/G26.jpg';
import G27 from '../assets/G27.jpg';
import G28 from '../assets/G28.jpg';
import G29 from '../assets/G29.jpg';
import G30 from '../assets/G30.jpg';
import G31 from '../assets/G31.jpg';
import G32 from '../assets/G32.jpg';
import G33 from '../assets/G33.jpg';
import G34 from '../assets/G34.jpg';
import G35 from '../assets/G35.jpg';
import G36 from '../assets/G36.jpg';
import G37 from '../assets/G37.jpg';
import G38 from '../assets/G38.jpg';
import G39 from '../assets/G39.jpg';
import G40 from '../assets/G40.jpg';
import G41 from '../assets/G41.jpg';
import G42 from '../assets/G42.jpg';
import G43 from '../assets/G43.jpg';
import G44 from '../assets/G44.jpg';
import G45 from '../assets/G45.jpg';
import G46 from '../assets/G46.jpg';
import G47 from '../assets/G47.jpg';
import G48 from '../assets/G48.jpg';
import G49 from '../assets/G49.jpg';
import G50 from '../assets/G50.jpg';
import G51 from '../assets/G51.jpg';
import G52 from '../assets/G52.jpg';
import G53 from '../assets/G53.jpg';
import G54 from '../assets/G54.jpg';
import G55 from '../assets/G55.jpg';
import G56 from '../assets/G56.jpg';
import G57 from '../assets/G57.jpg';
import G58 from '../assets/G58.jpg';
import G59 from '../assets/G59.jpg';
import G60 from '../assets/G60.jpg';
import G61 from '../assets/G61.jpg';

const AvinyaGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [gridSize, setGridSize] = useState('medium'); // small, medium, large

  // Map all images with their sources
  const imageMap = [G1, G2, G3, G4, G5, G6, G7, G8, G9, G10, G11, G12, G13, G14, G15, G16, G17, G18, G19, G20, G21, G22, G23, G24, G25, G26, G27, G28, G29, G30, G31, G32, G33, G34, G35, G36, G37, G38, G39, G40, G41, G42, G43, G44, G45, G46, G47, G48, G49, G50, G51, G52, G53, G54, G55, G56, G57, G58, G59, G60, G61];

  const allImages = imageMap.map((src, i) => ({
    id: i + 1,
    filename: `G${i + 1}.jpg`,
    src: src
  }));

  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const handlePrevious = () => {
    const currentIndex = allImages.findIndex(img => img.id === selectedImage.id);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : allImages.length - 1;
    setSelectedImage(allImages[prevIndex]);
  };

  const handleNext = () => {
    const currentIndex = allImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = currentIndex < allImages.length - 1 ? currentIndex + 1 : 0;
    setSelectedImage(allImages[nextIndex]);
  };

  // Helper function to get grid column span based on position and grid size
  const getGridColumns = (index, size) => {
    if (size === 'small') {
      // Small grid: 2 per row
      return 'col-span-6';
    } else if (size === 'medium') {
      // Medium grid: 3 per row
      return 'col-span-4';
    } else {
      // Large grid: 4 per row
      return 'col-span-3';
    }
  };

  const gridClasses = {
    small: 'grid-cols-12 gap-3',
    medium: 'grid-cols-12 gap-4 sm:gap-6',
    large: 'grid-cols-12 gap-6 sm:gap-8'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-black via-gray-900 to-black border-b border-gray-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(210,150,50,0.1),transparent_50%)]"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-[#D29632] via-[#F4D03F] to-[#D29632] bg-clip-text text-transparent">
            Interior Design Gallery
          </h1>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Discover our complete collection of 62 beautifully designed interior spaces
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Grid Size Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
          <div className="flex items-center gap-3 bg-white/5 rounded-lg p-2 border border-gray-800">
            <span className="text-sm text-gray-400 px-2">Grid Size:</span>
            <button
              onClick={() => setGridSize('small')}
              className={`p-2 rounded transition-all duration-200 ${
                gridSize === 'small'
                  ? 'bg-[#D29632] text-black'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
              title="2 per row"
            >
              <div className="grid grid-cols-2 gap-0.5 w-5 h-5">
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
              </div>
            </button>
            <button
              onClick={() => setGridSize('medium')}
              className={`p-2 rounded transition-all duration-200 ${
                gridSize === 'medium'
                  ? 'bg-[#D29632] text-black'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
              title="3 per row"
            >
              <div className="grid grid-cols-3 gap-0.5 w-5 h-5">
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
              </div>
            </button>
            <button
              onClick={() => setGridSize('large')}
              className={`p-2 rounded transition-all duration-200 ${
                gridSize === 'large'
                  ? 'bg-[#D29632] text-black'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
              title="4 per row"
            >
              <div className="grid grid-cols-4 gap-0.5 w-5 h-5">
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
                <div className="bg-current rounded-sm"></div>
              </div>
            </button>
          </div>
          <div className="text-sm text-gray-400 bg-white/5 px-4 py-2 rounded-lg border border-gray-800">
            <span className="text-[#D29632] font-semibold">{allImages.length}</span> Images
          </div>
        </div>

        {/* Gallery Grid */}
        <div className={`grid ${gridClasses[gridSize]}`}>
          {allImages.map((image, index) => (
            <div
              key={image.id}
              onClick={() => handleImageClick(image)}
              className={`group relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer shadow-xl bg-black border border-gray-800 hover:shadow-2xl hover:shadow-[#D29632]/30 transition-all duration-300 hover:scale-[1.02] hover:border-[#D29632] ${getGridColumns(index, gridSize)}`}
            >
              {/* Actual Image */}
              <img
                src={image.src}
                alt={image.filename}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Image Number Badge */}
              <div className="absolute bottom-3 right-3 bg-[#D29632] text-black px-3 py-1 rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                #{image.id}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4">
          {/* Close Button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 z-10"
          >
            <X size={24} className="text-white" />
          </button>

          {/* Previous Button */}
          <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 z-10 hover:scale-110"
          >
            <ChevronLeft size={32} className="text-white" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-200 z-10 hover:scale-110"
          >
            <ChevronRight size={32} className="text-white" />
          </button>

          {/* Image Container */}
          <div className="relative max-w-6xl max-h-[85vh] w-full">
            <img
              src={selectedImage.src}
              alt={selectedImage.filename}
              className="w-full h-full object-contain rounded-lg"
            />
            {/* Image Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 sm:p-6 rounded-b-lg">
              <h3 className="text-lg sm:text-xl font-semibold text-[#D29632] mb-1">
                {selectedImage.filename}
              </h3>
              <p className="text-sm text-gray-300">
                Image {selectedImage.id} of {allImages.length}
              </p>
            </div>
          </div>

          {/* Keyboard Navigation Hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-gray-400 bg-black/50 px-4 py-2 rounded-full">
            Use arrow keys to navigate
          </div>
        </div>
      )}
    </div>
  );
};

export default AvinyaGallery;