import React, { useState, useEffect } from 'react';
import { Menu, X, Facebook, Instagram, Linkedin, Phone } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Community', href: '#about', subItems: ['Our Vision', 'Community Overview', 'Location', 'Developer Profile'] },
  { label: 'Residences', href: '#residences', subItems: ['Property Types', 'Floor Plans', 'Pricing', 'Virtual Tours'] },
  { label: 'Amenities', href: '#amenities', subItems: ['Beach Access', 'Community Center', 'Wellness', 'Dining'] },
  { label: 'Sustainability', href: '#sustainability', subItems: ['Green Tech', 'Solar Power', 'Water Conservation'] },
  { label: 'Contact', href: '#contact' },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out ${
          isScrolled
            ? 'h-[60px] md:h-[80px] bg-white/95 backdrop-blur-md shadow-sm py-0'
            : 'h-[80px] md:h-[100px] bg-transparent py-4'
        }`}
      >
        <div className="h-full px-5 md:px-10 flex items-center justify-between max-w-[1920px] mx-auto">
          {/* Logo Section */}
          <a
            href="#home"
            className={`font-bold text-lg md:text-xl tracking-[2px] uppercase transition-colors duration-300 z-50 ${
              isScrolled || isMobileMenuOpen ? 'text-charcoal' : 'text-white md:text-charcoal lg:text-white' 
              /* Note: Logic allows logo to be visible on dark hero image (white) but dark on scroll. 
                 On mobile menu open, it should be dark to contrast with menu background if needed, 
                 or we can keep it consistent. */
            } ${!isScrolled && 'md:text-white'}`} 
            onClick={closeMobileMenu}
          >
             <span className={isScrolled ? 'text-teal' : 'text-white shadow-black drop-shadow-md md:drop-shadow-none md:text-teal'}>Rancho</span> Costa Verde
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`group relative text-sm font-medium uppercase tracking-widest transition-colors duration-300 ${
                  isScrolled ? 'text-charcoal hover:text-teal' : 'text-white hover:text-teal'
                }`}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              className="px-7 py-3 bg-teal text-white text-[13px] font-semibold uppercase tracking-wide rounded hover:bg-teal-dark hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-teal/40"
            >
              Schedule Tour
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMobileMenu}
            className={`lg:hidden z-50 p-2 transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-90 fixed right-5 top-4' : ''}`}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-8 h-8 text-charcoal" />
            ) : (
              <Menu className={`w-8 h-8 ${isScrolled ? 'text-charcoal' : 'text-white drop-shadow-md'}`} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={closeMobileMenu}
      />

      {/* Mobile Menu Slide-out */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[80%] bg-[#FAFAF8] z-40 transform transition-transform duration-400 ease-out shadow-2xl lg:hidden flex flex-col pt-24 pb-8 px-6 overflow-y-auto ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-0">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={closeMobileMenu}
              className="flex items-center w-full h-[60px] text-lg font-medium text-charcoal border-b border-[#E8E8E6] hover:bg-sand hover:pl-4 transition-all duration-300"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Newsletter Signup */}
        <div className="mt-auto pt-10">
          <h4 className="text-sm font-bold uppercase tracking-widest text-teal mb-4">
            Stay Updated
          </h4>
          <div className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 border border-[#E8E8E6] bg-white text-charcoal rounded focus:outline-none focus:border-teal transition-colors"
            />
            <button className="w-full py-3 bg-teal text-white font-semibold uppercase tracking-wider rounded hover:bg-teal-dark transition-colors">
              Subscribe
            </button>
          </div>

          {/* Mobile Social Icons */}
          <div className="flex items-center gap-6 mt-8">
            <a href="#" className="text-teal hover:text-teal-dark transition-colors">
              <Facebook size={24} />
            </a>
            <a href="#" className="text-teal hover:text-teal-dark transition-colors">
              <Instagram size={24} />
            </a>
            <a href="#" className="text-teal hover:text-teal-dark transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA (appears after scroll) */}
      <a
        href="#contact"
        className={`fixed bottom-6 right-6 z-40 w-12 h-12 bg-gold text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-400 lg:hidden ${
          isScrolled ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-50 translate-y-10 pointer-events-none'
        }`}
      >
        <Phone size={20} className="animate-pulse" />
      </a>
    </>
  );
};

export default Header;
