
import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (window.scrollY > 20) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }

    setIsMenuOpen(false);
  };

  const navLinks = ['About', 'Projects', 'Experience', 'Contact'];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300',
        isScrolled || isMenuOpen
          ? 'bg-bone/95 backdrop-blur-xl py-4 border-carbon/10'
          : 'bg-transparent py-6 border-transparent'
      )}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">

        {/* BRAND */}
        <button
          onClick={() => scrollToSection('hero')}
          className="text-2xl font-black tracking-tighter text-carbon shrink-0"
          aria-label="Go to homepage"
        >
          FUSEN<span className="text-panda-pink">.</span>
        </button>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex flex-nowrap items-center gap-4 lg:gap-7 shrink-0">
          {navLinks.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="whitespace-nowrap text-sm font-medium text-carbon/70 hover:text-panda-pink transition-colors"
            >
              {item}
            </button>
          ))}

          <button
            onClick={() => scrollToSection('contact')}
            className="shrink-0 whitespace-nowrap px-4 lg:px-5 py-2.5 bg-panda-pink text-white text-sm font-bold rounded-full hover:bg-carbon transition-colors inline-flex items-center justify-center gap-2"
          >
            Hire Me
            <ArrowUpRight size={15} />
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden w-10 h-10 shrink-0 flex items-center justify-center text-carbon rounded-full hover:bg-carbon/5 transition-colors"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-navigation"
        className={cn(
          'md:hidden absolute top-full left-0 right-0 bg-bone/95 backdrop-blur-xl border-b border-carbon/10 overflow-hidden transition-all duration-300 ease-in-out',
          isMenuOpen
            ? 'max-h-[32rem] opacity-100 visible'
            : 'max-h-0 opacity-0 invisible'
        )}
      >
        <div className="px-6 py-6 flex flex-col">
          {navLinks.map((item, index) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="flex items-center justify-between py-4 border-b border-carbon/10 text-left text-lg font-bold text-carbon hover:text-panda-pink transition-colors"
            >
              <span>{item}</span>
              <span className="text-xs text-concrete">
                0{index + 1}
              </span>
            </button>
          ))}

          <button
            onClick={() => scrollToSection('contact')}
            className="mt-6 w-full py-4 bg-panda-pink text-white font-bold text-sm rounded-full hover:bg-carbon transition-colors flex items-center justify-center gap-2"
          >
            Hire Me
            <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </nav>
  );
};
