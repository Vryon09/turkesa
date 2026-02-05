
import React from 'react';
import { BUSINESS_INFO, NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-16 border-t border-gray-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-serif font-bold tracking-widest mb-8 text-[#059aa0]">
          {BUSINESS_INFO.name.toUpperCase()}
        </h2>
        
        <nav className="mb-12">
          <ul className="flex flex-wrap justify-center gap-x-12 gap-y-4">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a 
                  href={link.href} 
                  className="text-sm uppercase tracking-widest font-medium text-gray-500 hover:text-[#059aa0] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="text-gray-400 text-sm max-w-md mx-auto leading-relaxed">
          <p className="mb-4">© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Tanay, Rizal, Philippines. A serene escape for food and nature lovers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
