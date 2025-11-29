import React from 'react';
import RevealOnScroll from './RevealOnScroll';

interface Feature {
  id: number;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const features: Feature[] = [
  {
    id: 1,
    title: "Solar-Powered Infrastructure",
    description: "Self-sustaining energy systems",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2072&auto=format&fit=crop",
    alt: "Solar panels under blue sky"
  },
  {
    id: 2,
    title: "Private Beach Access",
    description: "Exclusive beachfront privileges",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=2068&auto=format&fit=crop",
    alt: "Pristine beach view"
  },
  {
    id: 3,
    title: "Contemporary Design",
    description: "Cutting-edge residential architecture",
    image: "https://images.unsplash.com/photo-1600596542815-60c37c6525fa?q=80&w=2070&auto=format&fit=crop",
    alt: "Modern architecture home"
  },
  {
    id: 4,
    title: "Sustainable Design",
    description: "Eco-conscious planning and construction",
    image: "https://images.unsplash.com/photo-1518531933037-9a847e0f3886?q=80&w=2074&auto=format&fit=crop",
    alt: "Green plants and modern design"
  },
  {
    id: 5,
    title: "Luxury Amenities",
    description: "World-class community facilities",
    image: "https://images.unsplash.com/photo-1572331165267-854da2b00ca1?q=80&w=2070&auto=format&fit=crop",
    alt: "Luxury pool amenity"
  },
  {
    id: 6,
    title: "Active Communities",
    description: "Vibrant social and recreational activities",
    image: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?q=80&w=2070&auto=format&fit=crop",
    alt: "Active lifestyle outdoors"
  }
];

const FeaturesGrid: React.FC = () => {
  return (
    <section id="amenities" className="w-full bg-[#F5F5F0] py-10 px-5 md:py-20 md:px-10 relative">
      <div className="max-w-[1200px] mx-auto">
        <RevealOnScroll>
          <h2 className="text-2xl md:text-4xl font-semibold text-charcoal text-center mb-10 md:mb-14 tracking-wide">
            Community Amenities & Features
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <RevealOnScroll key={feature.id} delay={index * 100}>
              <div className="group relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-card cursor-pointer">
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-all duration-500 ease-out group-hover:scale-105 group-hover:brightness-110 group-hover:saturate-[1.1]"
                  style={{ backgroundImage: `url(${feature.image})` }}
                  aria-label={feature.alt}
                ></div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"></div>
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex flex-col justify-end z-10">
                  <h3 className="text-lg md:text-xl font-semibold text-white mb-2 tracking-wide drop-shadow-md">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-white/90 leading-relaxed opacity-0 transform translate-y-4 transition-all duration-300 delay-100 group-hover:opacity-100 group-hover:translate-y-0">
                    {feature.description}
                  </p>
                </div>

                {/* Optional Top Right Icon/Accent */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-2 h-2 rounded-full bg-teal"></div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;