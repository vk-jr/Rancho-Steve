import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Parallax Effect (bg-fixed) */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed z-0 transform scale-105"
        style={{
          // Using a specific Picsum ID that resembles a beach/sunset scene. 
          // In production, this would be a local asset or optimized CDN URL.
          backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop')"
        }}
        aria-hidden="true"
      ></div>

      {/* Overlay Gradient */}
      <div 
        className="absolute inset-0 z-10 bg-gradient-to-b from-teal/50 via-teal/30 to-[#F5F5F0]/40 mix-blend-multiply"
        aria-hidden="true"
      ></div>
      
      {/* Additional dark overlay for text readability if needed */}
      <div className="absolute inset-0 z-10 bg-black/10"></div>

      {/* Content Container */}
      <div className="relative z-20 h-full w-full flex flex-col items-center justify-center text-center px-6 md:px-10 pt-20">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Welcome Label */}
          <span className="opacity-0 animate-fade-in text-white/90 font-semibold text-xs md:text-base tracking-[2px] uppercase mb-4 drop-shadow-md">
            Welcome To
          </span>

          {/* Main Headline */}
          <h1 className="opacity-0 animate-slide-up-1 text-white text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-bold leading-[1.1] tracking-tight uppercase mb-6 drop-shadow-lg">
            Rancho Costa Verde
          </h1>

          {/* Subheading 1 */}
          <h2 className="opacity-0 animate-slide-up-2 text-white text-lg sm:text-xl md:text-2xl font-semibold tracking-wide mb-4 drop-shadow-md">
            Baja California's Premier Residential Master Planned Community
          </h2>

          {/* Subheading 2 (Description) */}
          <p className="opacity-0 animate-slide-up-3 text-[#F5F5F0] text-sm sm:text-base md:text-lg font-normal italic max-w-2xl leading-relaxed mb-10 drop-shadow-md">
            Experience affordable, sustainable, and beachfront living like never before.
          </p>

          {/* Primary CTA Button */}
          <a
            href="#contact"
            className="opacity-0 animate-scale-in inline-block bg-gold text-white px-8 py-4 md:px-12 md:py-4 rounded font-semibold text-sm tracking-widest uppercase shadow-[0_6px_20px_rgba(201,169,97,0.4)] hover:bg-[#b09250] hover:scale-105 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(201,169,97,0.5)] active:scale-95 active:translate-y-0 transition-all duration-300 cursor-pointer border-2 border-transparent focus:outline-none focus:border-white focus:ring-2 focus:ring-white/50"
          >
            Explore More
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 hidden md:block opacity-80 hover:opacity-100 transition-opacity">
        <a href="#about" aria-label="Scroll down">
          <ChevronDown className="w-8 h-8 text-white animate-bounce-slow" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
