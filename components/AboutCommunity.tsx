import React from 'react';
import { Home, Map, Sun, Leaf, Check } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const AboutCommunity: React.FC = () => {
  return (
    <section id="about" className="w-full bg-white py-10 px-5 md:py-20 md:px-10">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        
        {/* Left Column - Image */}
        <RevealOnScroll className="h-full">
          <div className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-card group cursor-pointer">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-all duration-500 ease-out group-hover:scale-105"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop')"
              }}
              aria-label="Rancho Costa Verde Community View"
            ></div>
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>
          </div>
        </RevealOnScroll>

        {/* Right Column - Content */}
        <div className="flex flex-col gap-6">
          <RevealOnScroll delay={100}>
            <h2 className="text-2xl md:text-[32px] font-semibold text-charcoal leading-tight tracking-wide">
              About Rancho Costa Verde
            </h2>
            {/* Heading Underline */}
            <div className="w-[60px] h-[3px] bg-gradient-to-r from-teal to-gold rounded-sm mt-4 mb-6"></div>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <div className="text-[15px] font-normal text-gray-medium leading-[1.8] flex flex-col gap-4">
              <p>
                Rancho Costa Verde represents the pinnacle of sustainable luxury development in Baja California. Conceived by award-winning developers with over 30 years of experience in eco-conscious communities, our vision is to create a living space where modern convenience meets environmental responsibility.
              </p>
              <p>
                Strategically located on pristine coastline with access to world-class beaches, our community seamlessly integrates cutting-edge sustainable technology with the natural beauty of Baja California. We believe that luxury living should not compromise the environment—it should enhance and protect it.
              </p>
              <p>
                Our residents enjoy a vibrant lifestyle with access to exclusive amenities, private beach access, and a thriving community that values both individual pursuits and shared experiences.
              </p>
            </div>
          </RevealOnScroll>

          {/* Key Stats */}
          <RevealOnScroll delay={300}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-[#E8E8E6] my-2">
              <div className="flex flex-col items-center text-center gap-2">
                <Home className="w-6 h-6 text-teal" />
                <span className="text-xl font-bold text-teal">500+</span>
                <span className="text-xs uppercase tracking-wider text-charcoal">Residences</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Map className="w-6 h-6 text-teal" />
                <span className="text-xl font-bold text-teal">50+</span>
                <span className="text-xs uppercase tracking-wider text-charcoal">Hectares</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Sun className="w-6 h-6 text-teal" />
                <span className="text-xl font-bold text-teal">100%</span>
                <span className="text-xs uppercase tracking-wider text-charcoal">Solar</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Leaf className="w-6 h-6 text-teal" />
                <span className="text-xl font-bold text-teal">Zero</span>
                <span className="text-xs uppercase tracking-wider text-charcoal">Waste</span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Features List */}
          <RevealOnScroll delay={400}>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {[
                "Solar-powered sustainable infrastructure",
                "Private beach access and coastal privileges",
                "Modern, architecturally designed residences",
                "Luxury community amenities and facilities",
                "Investment in environmental conservation",
                "Active, vibrant community lifestyle"
              ].map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-charcoal">
                  <div className="mt-0.5 min-w-[16px]">
                    <Check className="w-4 h-4 text-gold" />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </RevealOnScroll>

          <RevealOnScroll delay={500}>
            <a 
              href="#contact" 
              className="inline-block px-8 py-3 border-2 border-teal text-teal font-semibold text-xs uppercase tracking-widest rounded hover:bg-teal hover:text-white transition-all duration-300 w-fit mt-2"
            >
              Learn More About Our Community
            </a>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

export default AboutCommunity;