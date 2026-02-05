
import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO, MENU_ITEMS, NAV_LINKS } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isScrolled={isScrolled} />
      
      <main className="flex-grow">
        <Hero />
        <MenuSection items={MENU_ITEMS} />
        <GallerySection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Persistent Call to Action for Mobile */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <a 
          href="#contact"
          className="bg-turkesa text-white px-6 py-4 rounded-full shadow-2xl font-bold flex items-center justify-center transition-transform active:scale-95"
          style={{ backgroundColor: '#059aa0' }}
        >
          Book Now
        </a>
      </div>
    </div>
  );
};

export default App;
