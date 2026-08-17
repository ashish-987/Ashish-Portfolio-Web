import { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll to make navbar solid and legible over both dark and light sections
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'];

  const hireMeMailto = `mailto:${personalInfo.emails.primary}?subject=Hiring Inquiry – Portfolio&body=Hello Ashish,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,`;

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isOpen
          ? 'bg-black/95 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-2xl'
          : isScrolled 
            ? 'bg-black/85 backdrop-blur-md border-b border-white/10 py-3.5 shadow-lg' 
            : 'bg-transparent py-4 sm:py-6'
      }`}
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex justify-between items-center">
        
        {/* Left Side: Logo/Name */}
        <div className="flex items-center">
          <a 
            href="#" 
            onClick={() => setIsOpen(false)}
            className="text-white text-xl sm:text-2xl font-black tracking-tight whitespace-nowrap group"
          >
            {personalInfo.brandName}
            <span className="text-[#ff2a2a] group-hover:scale-125 inline-block transition-transform duration-300">.</span>
          </a>
        </div>

        {/* Center: Desktop Menu Links */}
        <div className="hidden md:flex space-x-6 lg:space-x-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="text-white/80 hover:text-white text-sm lg:text-base font-medium relative group transition-colors duration-300 py-1"
            >
              {link}
              {/* Smooth hover underline */}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ff2a2a] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Right Side: CTA Button */}
        <div className="hidden md:block">
          <a 
            href={hireMeMailto}
            className="px-5 lg:px-6 py-2 lg:py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-xs lg:text-sm font-semibold hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.25)] transition-all duration-300 backdrop-blur-md"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none p-2 rounded-lg bg-white/5 border border-white/10 active:scale-95 transition-all"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Menu Overlay */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full transition-all duration-300 overflow-y-auto max-h-[calc(100vh-60px)] ${
          isOpen 
            ? 'opacity-100 visible bg-black/95 backdrop-blur-2xl border-b border-white/15 shadow-2xl py-6' 
            : 'opacity-0 invisible max-h-0 py-0'
        }`}
      >
        <div className="flex flex-col px-6 space-y-3">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-white/90 hover:text-white hover:bg-white/5 font-semibold text-lg py-2.5 px-3 rounded-xl border-b border-white/5 transition-all flex items-center justify-between"
            >
              <span>{link}</span>
              <span className="text-white/30 text-sm">→</span>
            </a>
          ))}
          <div className="pt-4 pb-2">
             <a 
               href={hireMeMailto}
               onClick={() => setIsOpen(false)} 
               className="inline-block px-6 py-3.5 rounded-full bg-[#ff2a2a] text-white font-bold hover:bg-red-600 transition-colors w-full text-center shadow-[0_0_20px_rgba(255,42,42,0.4)] text-base"
             >
               Hire Me
             </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

