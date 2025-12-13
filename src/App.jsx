import React, { useState, useRef, useEffect } from 'react';
import Header from './components/header';
import Hero from './components/herosection';
import Home from './components/home';
import About from './components/About';
import Whatwedo from './components/Whatwedo';
import Location from './components/Location';
import Contact from './components/Contact';
import Blog from './components/Blog';
import Footer from './components/Footer';
import Gallery from './components/Gallery';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const contentRef = useRef(null);

  // Scroll to content section when page changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentPage]);

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home />;
      case 'about':
        return <About />;
      case 'gallery':
        return <Gallery />;
      case 'contact':
        return <Contact />;
      case 'what-we-do':
        return <Whatwedo />;
      case 'locations':
        return <Location />;
      case 'blogs':
        return <Blog />;
      default:
        return <Home />;
    }
  };

  return (
    <div>
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <Hero />
      
      <div ref={contentRef}>
        {renderPage()}
      </div>
      <Footer />
    </div>
  );
};

export default App;