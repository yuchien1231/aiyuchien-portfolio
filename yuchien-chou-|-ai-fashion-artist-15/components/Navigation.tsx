import React, { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const HyperLink: React.FC<{ text: string, targetId: string }> = ({ text, targetId }) => {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef<number | null>(null);

  const scramble = () => {
    let iteration = 0;
    clearInterval(intervalRef.current!);
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    
    intervalRef.current = window.setInterval(() => {
      setDisplayText(prev => 
        text.split("").map((letter, index) => {
          if (index < iteration) return text[index];
          return letters[Math.floor(Math.random() * 26)];
        }).join("")
      );
      if (iteration >= text.length) clearInterval(intervalRef.current!);
      iteration += 1 / 2;
    }, 30);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a 
      href={`#${targetId}`}
      onClick={handleClick}
      onMouseEnter={scramble}
      className="text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:text-zinc-300 transition-colors relative group py-2 px-2 inline-block cursor-pointer"
    >
      {displayText}
      <span className="absolute -bottom-0 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full"></span>
    </a>
  );
};

export const Navigation: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClasses = `fixed top-0 left-0 right-0 z-50 px-6 md:px-12 transition-all duration-300 flex justify-end items-center text-white pointer-events-none ${
    isScrolled 
      ? 'py-4 bg-black/35 backdrop-blur-md border-b border-white/10' 
      : 'py-8 bg-transparent mix-blend-difference'
  }`;
  const pointerEventsAuto = "pointer-events-auto"; 

  const handleMobileClick = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={navClasses}>
        <div className={`hidden md:flex gap-12 items-center ${pointerEventsAuto}`}>
          <HyperLink text="Work" targetId="work" />
          <HyperLink text="About" targetId="philosophy" />
          <HyperLink text="Gallery" targetId="services" />
          <HyperLink text="Contact" targetId="contact" />
        </div>

        <button 
          className={`md:hidden ${pointerEventsAuto} transition-transform duration-200`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#0a0a0a] z-40 flex flex-col justify-center px-12 space-y-8 transition-transform duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] ${isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
         <a href="#work" onClick={(e) => handleMobileClick(e, 'work')} className="text-5xl font-serif italic text-white/90 hover:pl-4 transition-all duration-300">Work</a>
         <a href="#philosophy" onClick={(e) => handleMobileClick(e, 'philosophy')} className="text-5xl font-serif italic text-white/90 hover:pl-4 transition-all duration-300">About</a>
         <a href="#services" onClick={(e) => handleMobileClick(e, 'services')} className="text-5xl font-serif italic text-white/90 hover:pl-4 transition-all duration-300">Gallery</a>
         <a href="#contact" onClick={(e) => handleMobileClick(e, 'contact')} className="text-5xl font-serif italic text-white/90 hover:pl-4 transition-all duration-300">Contact</a>
      </div>
    </>
  );
};