
import React, { useState } from 'react';
import { NAV_LINKS, BUSINESS_INFO } from '../constants';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className={`text-2xl font-serif font-bold tracking-widest ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
          {BUSINESS_INFO.name.toUpperCase()}
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className={`text-sm uppercase tracking-widest font-medium transition-colors hover:text-[#059aa0] ${isScrolled ? 'text-gray-700' : 'text-white'}`}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contact" 
            className={`px-6 py-2 border transition-all duration-300 ${isScrolled ? 'border-[#059aa0] text-[#059aa0] hover:bg-[#059aa0] hover:text-white' : 'border-white text-white hover:bg-white hover:text-[#059aa0]'}`}
          >
            RESERVE
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden focus:outline-none" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 ${isScrolled ? 'bg-gray-900' : 'bg-white'}`}></span>
            <span className={`block w-6 h-0.5 ${isScrolled ? 'bg-gray-900' : 'bg-white'}`}></span>
            <span className={`block w-6 h-0.5 ${isScrolled ? 'bg-gray-900' : 'bg-white'}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden bg-white absolute top-0 left-0 w-full h-screen flex flex-col items-center justify-center space-y-8">
          <button className="absolute top-6 right-6 text-2xl" onClick={() => setIsMenuOpen(false)}>&times;</button>
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-2xl uppercase tracking-widest font-serif"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-10 py-3 bg-[#059aa0] text-white tracking-widest"
            onClick={() => setIsMenuOpen(false)}
          >
            RESERVE NOW
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
