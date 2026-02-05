
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen bg-[#059aa0] flex items-center justify-center text-center overflow-hidden">
      {/* Decorative SVG Pattern Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <p className="text-white/80 uppercase tracking-[0.3em] mb-4 animate-fade-in font-medium">
            Discover {BUSINESS_INFO.name}
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-tight">
            Nature Meets <br />
            <span className="italic">Filipino Hospitality</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            {BUSINESS_INFO.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="#menu" 
              className="px-10 py-4 bg-white text-[#059aa0] font-bold tracking-widest hover:bg-gray-100 transition-all uppercase shadow-lg"
            >
              View Menu
            </a>
            <a 
              href="#contact" 
              className="px-10 py-4 border-2 border-white text-white font-bold tracking-widest hover:bg-white hover:text-[#059aa0] transition-all uppercase"
            >
              Book a Table
            </a>
          </div>
          
          <div className="mt-16 flex items-center justify-center space-x-2 text-white/80">
            <div className="flex text-yellow-400">
               {[...Array(4)].map((_, i) => (
                 <span key={i}>★</span>
               ))}
               <span className="text-white/50">★</span>
            </div>
            <span className="text-sm font-medium tracking-wide">Rated 4.3 stars in Tanay, Rizal</span>
          </div>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-white/60 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
