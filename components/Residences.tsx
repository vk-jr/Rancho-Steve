import React, { useState } from 'react';
import { Bed, Bath, Maximize } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

interface Property {
  id: number;
  type: string;
  title: string;
  price: string;
  description: string;
  specs: {
    beds: number | string;
    baths: number;
    sqft: number;
  };
  image: string;
  status: 'Available Now' | 'Coming Soon' | 'Limited Units';
  statusColor: string;
}

const properties: Property[] = [
  {
    id: 1,
    type: '2 Bed',
    title: "Modern 2-Bedroom Residence",
    price: "$450,000",
    description: "Contemporary design with ocean views and expansive terrace for outdoor living.",
    specs: { beds: 2, baths: 2, sqft: 1200 },
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
    status: 'Available Now',
    statusColor: 'bg-green-600'
  },
  {
    id: 2,
    type: 'Villa',
    title: "Luxury 3-Bedroom Villa",
    price: "$750,000",
    description: "Spacious standalone villa with private garden, pool access, and panoramic vistas.",
    specs: { beds: 3, baths: 2.5, sqft: 1800 },
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop",
    status: 'Limited Units',
    statusColor: 'bg-gold'
  },
  {
    id: 3,
    type: 'Studio',
    title: "Studio Ocean View",
    price: "$299,000",
    description: "Efficient urban living design with premium coastal views and smart home features.",
    specs: { beds: 'Studio', baths: 1, sqft: 500 },
    image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?q=80&w=2071&auto=format&fit=crop",
    status: 'Available Now',
    statusColor: 'bg-green-600'
  },
  {
    id: 4,
    type: '1 Bed',
    title: "Coastal 1-Bedroom Suite",
    price: "$350,000",
    description: "Perfect for couples or individuals, featuring open plan living and high-end finishes.",
    specs: { beds: 1, baths: 1, sqft: 850 },
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=2070&auto=format&fit=crop",
    status: 'Coming Soon',
    statusColor: 'bg-gray-500'
  },
  {
    id: 5,
    type: 'Villa',
    title: "Grand Estate Villa",
    price: "$1,200,000",
    description: "The ultimate in luxury. 4 bedrooms, private pool, maid's quarters, and double garage.",
    specs: { beds: 4, baths: 4.5, sqft: 3200 },
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    status: 'Available Now',
    statusColor: 'bg-green-600'
  },
  {
    id: 6,
    type: '2 Bed',
    title: "Garden View Residence",
    price: "$425,000",
    description: "Tranquil setting overlooking the community botanical gardens with large patio.",
    specs: { beds: 2, baths: 2, sqft: 1150 },
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
    status: 'Available Now',
    statusColor: 'bg-green-600'
  }
];

const filterOptions = ['All', 'Studio', '1 Bed', '2 Bed', '3 Bed', 'Villa'];

const Residences: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProperties = activeFilter === 'All' 
    ? properties 
    : activeFilter === '3 Bed'
        ? properties.filter(p => p.specs.beds === 3)
        : properties.filter(p => p.type === activeFilter);

  return (
    <section id="residences" className="w-full bg-[#F9F9F8] py-10 px-5 md:py-20 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <RevealOnScroll>
          <h2 className="text-2xl md:text-4xl font-semibold text-charcoal text-center mb-10 tracking-wide">
            Residences Available at Rancho Costa Verde
          </h2>
        </RevealOnScroll>

        {/* Filter Tabs */}
        <RevealOnScroll delay={100}>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12 border-b border-[#E8E8E6] pb-1">
            {filterOptions.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`text-sm font-medium pb-3 transition-all duration-300 relative ${
                  activeFilter === filter 
                    ? 'text-teal font-bold' 
                    : 'text-gray-medium hover:text-teal'
                }`}
              >
                {filter}
                <span className={`absolute bottom-0 left-0 w-full h-[3px] bg-teal transition-transform duration-300 ${activeFilter === filter ? 'scale-x-100' : 'scale-x-0'}`}></span>
              </button>
            ))}
          </div>
        </RevealOnScroll>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, index) => (
            <RevealOnScroll key={property.id} delay={index * 100}>
              <div className="bg-white rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer group hover:-translate-y-1">
                {/* Image Container */}
                <div className="relative h-[200px] md:h-[240px] lg:h-[280px] overflow-hidden bg-[#E8E8E6]">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-all duration-500 group-hover:scale-105 group-hover:brightness-110 group-hover:saturate-[1.1]"
                    style={{ backgroundImage: `url(${property.image})` }}
                  ></div>
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 bg-teal text-white text-sm font-semibold px-4 py-2 rounded shadow-md z-10">
                    {property.price}
                  </div>

                  {/* Status Badge */}
                  <div className={`absolute top-4 left-4 ${property.statusColor} text-white text-[10px] uppercase font-bold px-3 py-1.5 rounded-sm shadow-sm z-10 tracking-wider`}>
                    {property.status}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg md:text-xl font-semibold text-charcoal mb-2 group-hover:text-teal transition-colors">
                    {property.title}
                  </h3>
                  <p className="text-[13px] text-gray-medium leading-relaxed mb-4 line-clamp-2">
                    {property.description}
                  </p>

                  {/* Specs Grid */}
                  <div className="flex items-center gap-4 mb-6 border-y border-[#F5F5F0] py-3">
                    <div className="flex items-center gap-1.5">
                      <Bed className="w-4 h-4 text-teal" />
                      <span className="text-xs font-semibold text-charcoal">{property.specs.beds} <span className="font-normal text-gray-400">Bed</span></span>
                    </div>
                    <div className="w-[1px] h-4 bg-gray-200"></div>
                    <div className="flex items-center gap-1.5">
                      <Bath className="w-4 h-4 text-teal" />
                      <span className="text-xs font-semibold text-charcoal">{property.specs.baths} <span className="font-normal text-gray-400">Bath</span></span>
                    </div>
                    <div className="w-[1px] h-4 bg-gray-200"></div>
                    <div className="flex items-center gap-1.5">
                      <Maximize className="w-4 h-4 text-teal" />
                      <span className="text-xs font-semibold text-charcoal">{property.specs.sqft} <span className="font-normal text-gray-400">Sq Ft</span></span>
                    </div>
                  </div>

                  {/* Card Button */}
                  <button className="w-full py-2.5 bg-teal text-white text-xs font-bold uppercase tracking-widest rounded hover:bg-teal-dark transition-colors shadow-sm group-hover:shadow-md">
                    View Details
                  </button>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* View All Button */}
        <RevealOnScroll delay={200}>
          <div className="text-center mt-12">
            <button className="px-8 py-3 border-2 border-charcoal text-charcoal font-semibold text-xs uppercase tracking-widest rounded hover:bg-charcoal hover:text-white transition-all duration-300">
              View All Available Properties
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Residences;