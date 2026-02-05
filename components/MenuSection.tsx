
import React from 'react';
import { MenuItem } from '../types';

interface MenuSectionProps {
  items: MenuItem[];
}

const MenuSection: React.FC<MenuSectionProps> = ({ items }) => {
  const categories = ['Breakfast', 'Main', 'Dessert', 'Drinks'];

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Our Curated Menu</h2>
          <div className="w-24 h-1 bg-[#059aa0] mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-xl mx-auto">
            A harmonious blend of traditional Filipino comfort and modern Western flavors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-16 gap-y-12">
          {categories.map((cat) => (
            <div key={cat} className="space-y-8">
              <h3 className="text-2xl font-serif text-[#059aa0] border-b border-gray-100 pb-2">
                {cat}
              </h3>
              <div className="space-y-6">
                {items
                  .filter((item) => item.category === cat)
                  .map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start group">
                      <div className="flex-1 pr-4">
                        <h4 className="text-lg font-bold group-hover:text-[#059aa0] transition-colors">
                          {item.name}
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                      </div>
                      <div className="text-lg font-medium text-gray-900">{item.price}</div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="px-10 py-4 border-2 border-[#059aa0] text-[#059aa0] font-bold tracking-widest hover:bg-[#059aa0] hover:text-white transition-all uppercase">
            Download Full PDF Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
