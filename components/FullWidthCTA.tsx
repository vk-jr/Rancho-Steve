import React from 'react';
import RevealOnScroll from './RevealOnScroll';

const FullWidthCTA: React.FC = () => {
  return (
    <section className="relative w-full h-[300px] md:h-[500px] overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2070&auto=format&fit=crop')"
        }}
        aria-hidden="true"
      ></div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-teal/65 to-[#2D5A4B]/75 mix-blend-overlay z-10"></div>
      <div className="absolute inset-0 bg-black/20 z-10"></div>

      {/* Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 md:px-10">
        <div className="max-w-[900px]">
          <RevealOnScroll>
            <h2 className="text-2xl md:text-[44px] font-semibold text-white mb-6 leading-tight tracking-wide drop-shadow-lg">
              Ready to Experience the Future of Living?
            </h2>
          </RevealOnScroll>
          
          <RevealOnScroll delay={150}>
            <p className="text-sm md:text-lg text-white/95 font-normal mb-10 max-w-[600px] mx-auto leading-relaxed drop-shadow-md">
              Contact our team today to learn more about available residences and schedule your personal tour of Rancho Costa Verde.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={300}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* Primary Button */}
              <a 
                href="#contact" 
                className="w-full sm:w-auto px-12 py-4 bg-white text-teal font-semibold text-sm uppercase tracking-widest rounded shadow-lg transition-all duration-300 hover:bg-sand hover:-translate-y-0.5 hover:shadow-2xl active:translate-y-0 active:shadow-md border-2 border-white focus:outline-none focus:ring-2 focus:ring-white/50"
              >
                Schedule a Tour
              </a>

              {/* Secondary Button */}
              <a 
                href="#residences" 
                className="w-full sm:w-auto px-12 py-4 bg-transparent text-white font-semibold text-sm uppercase tracking-widest rounded border-2 border-white transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/50"
              >
                View Floor Plans
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

export default FullWidthCTA;