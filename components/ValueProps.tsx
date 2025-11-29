import React from 'react';
import { Wallet, Leaf, Waves } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const ValueProps: React.FC = () => {
  const cards = [
    {
      id: 1,
      icon: <Wallet className="w-10 h-10 text-teal" />,
      title: "Budget-Friendly Living",
      description: "Exclusive pricing for our community. Premium luxury at affordable costs. Access to world-class amenities without breaking the bank.",
      bgAccent: "bg-[#E8F7F8]",
      hoverBorder: "border-teal",
    },
    {
      id: 2,
      icon: <Leaf className="w-10 h-10 text-green-600" />,
      title: "Eco-Conscious Design",
      description: "Self-contained, solar-powered community. Zero carbon footprint design. Sustainable living integrated into every aspect.",
      bgAccent: "bg-green-light",
      hoverBorder: "border-green-600",
    },
    {
      id: 3,
      icon: <Waves className="w-10 h-10 text-gold" />,
      title: "Vibrant Coastal Living",
      description: "Experience the beauty of Baja California. Private beach access. Ocean views and pristine natural surroundings.",
      bgAccent: "bg-gold-light",
      hoverBorder: "border-gold",
    },
  ];

  return (
    <section className="w-full bg-[#FAFAF8] py-10 px-5 md:py-20 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <RevealOnScroll>
          <h2 className="text-2xl md:text-4xl font-semibold text-charcoal text-center mb-10 tracking-wide">
            Why Choose Rancho Costa Verde?
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <RevealOnScroll key={card.id} delay={index * 150} className="h-full">
              <div className="group relative h-full bg-white rounded-lg p-8 md:p-10 flex flex-col items-center text-center shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-card-hover cursor-pointer overflow-hidden">
                {/* Bottom Border Accent on Hover */}
                <div className={`absolute bottom-0 left-1/2 w-0 h-[3px] ${card.hoverBorder.replace('border', 'bg')} transition-all duration-300 ease-out group-hover:w-full group-hover:left-0`}></div>

                {/* Icon Circle */}
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full ${card.bgAccent} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                  {card.icon}
                </div>

                <h3 className="text-lg md:text-xl font-semibold text-charcoal mb-4 tracking-wide">
                  {card.title}
                </h3>

                <p className="text-sm md:text-base text-gray-medium leading-relaxed">
                  {card.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;