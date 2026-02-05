
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10">
              <img 
                src="https://picsum.photos/seed/nature/800/1000" 
                alt="Turkesa Nature" 
                className="shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-full h-full border-4 border-[#059aa0] -z-10 hidden lg:block"></div>
          </div>
          
          <div className="lg:w-1/2">
            <h4 className="text-[#059aa0] uppercase tracking-[0.3em] font-bold mb-4 text-sm">Our Philosophy</h4>
            <h2 className="text-4xl md:text-6xl mb-8">Where Nature <br /> Meets Nourishment</h2>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                Turkesa was born from a simple vision: to create a space in the heart of Tanay where time slows down. We believe that dining should be more than just eating; it should be an experience that refreshes the soul.
              </p>
              <p>
                {BUSINESS_INFO.description}
              </p>
              <p>
                Whether you're starting your morning with a mountaintop coffee or ending your week with a hearty Filipino-western feast, Turkesa is your sanctuary away from the hustle of the city.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <span className="block text-3xl font-serif text-[#059aa0] mb-2">4.3★</span>
                <span className="text-sm uppercase tracking-widest font-bold">Customer Rating</span>
              </div>
              <div>
                <span className="block text-3xl font-serif text-[#059aa0] mb-2">Local</span>
                <span className="text-sm uppercase tracking-widest font-bold">Source Priority</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
