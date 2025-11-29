import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import MainDescriptor from './components/MainDescriptor';
import AboutCommunity from './components/AboutCommunity';
import Residences from './components/Residences';
import FeaturesGrid from './components/FeaturesGrid';
import FullWidthCTA from './components/FullWidthCTA';

const App: React.FC = () => {
  return (
    <div className="font-sans text-charcoal bg-cream min-h-screen">
      <Header />
      
      <main>
        <Hero />
        
        {/* Section 2: Value Proposition Cards (Intro/Why Choose) */}
        <ValueProps />
        
        {/* Section 3: Main Descriptor (Blend Modern Green Tech) */}
        <MainDescriptor />

        {/* Section 4: About Community (Detailed vision, stats) */}
        <AboutCommunity />

        {/* Section 5: Residences (Property Listings) */}
        <Residences />

        {/* Section 6: Amenities / Features Grid */}
        <FeaturesGrid />

        {/* Section 7: Full Width CTA */}
        <FullWidthCTA />

        {/* Placeholder for Sustainability (Likely Part 4) */}
        <section id="sustainability" className="min-h-[60vh] flex items-center justify-center bg-teal/5 px-6">
          <div className="max-w-4xl text-center py-20">
            <h2 className="text-3xl md:text-4xl font-bold text-teal mb-6">Sustainability</h2>
            <p className="text-lg text-gray-600">
              (Content Section Placeholder: Green Tech, Solar Power, Water Conservation)
            </p>
          </div>
        </section>

        {/* Placeholder for Contact (Likely Part 5) */}
        <section id="contact" className="min-h-[80vh] flex items-center justify-center bg-charcoal text-white px-6">
          <div className="max-w-4xl text-center py-20">
            <h2 className="text-3xl md:text-4xl font-bold text-gold mb-6">Contact Us</h2>
            <p className="text-lg text-gray-300 mb-8">
              (Content Section Placeholder: Contact Form, Map, Details)
            </p>
            <button className="px-8 py-3 bg-teal text-white rounded hover:bg-teal-dark transition-colors">
              Send Message
            </button>
          </div>
        </section>
      </main>

      <footer className="py-8 bg-black text-white/50 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Rancho Costa Verde. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;