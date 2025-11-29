import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const MainDescriptor: React.FC = () => {
  return (
    <section className="w-full bg-white py-10 px-5 md:py-20 md:px-10">
      <div className="max-w-[800px] mx-auto text-center flex flex-col items-center">
        <RevealOnScroll>
          {/* Decorative Element */}
          <div className="w-[60px] h-[2px] bg-teal mb-4 mx-auto"></div>
          
          {/* Main Headline */}
          <h2 className="text-2xl md:text-4xl font-semibold text-charcoal mb-6 leading-tight tracking-wide">
            Blend Modern Green Technology with Natural Beauty
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={200}>
          {/* Description Paragraph */}
          <p className="text-base md:text-lg font-normal text-gray-medium leading-loose mb-6">
            We blend modern green technology with the natural beauty of Baja California. Our self-contained, solar-powered community offers amenities designed for a sustainable and tranquil lifestyle.
          </p>
          
          {/* CTA Link */}
          <a 
            href="#sustainability" 
            className="inline-block text-teal font-semibold text-sm uppercase tracking-widest mt-6 border-b-2 border-transparent hover:border-teal transition-all duration-300"
          >
            Explore Sustainability
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default MainDescriptor;