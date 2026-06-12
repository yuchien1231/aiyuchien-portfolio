import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { Philosophy } from './components/Philosophy';
import { Services } from './components/Services';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Cinematic Intro Loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    // Global scroll observer for reveal animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    // Wait for DOM
    setTimeout(() => {
      document.querySelectorAll('.reveal-text').forEach(el => observer.observe(el));
    }, 2600);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#030303] flex flex-col items-center justify-center z-50 overflow-hidden px-4">
        {/* 
           LOADER TYPOGRAPHY FIX:
           - Desktop: Reduced to md:text-[10vw] to fit "YUCHIEN CHOU" side-by-side without overflow.
           - Mobile: Reduced to text-[14vw] for safe edge padding.
        */}
        <div className="relative text-center mix-blend-difference animate-pulse flex flex-col md:block items-center justify-center w-full">
          <h1 className="text-[14vw] md:text-[10vw] leading-[0.8] font-sans font-bold tracking-tighter text-white uppercase md:inline-block">
            Yuchien
          </h1>
          <h1 className="text-[14vw] md:text-[10vw] leading-[0.8] font-serif italic tracking-tighter text-white uppercase md:inline-block md:ml-[2vw]">
            Chou
          </h1>
          
          {/* Loading Line */}
          <div className="h-[2px] bg-white mt-8 mx-auto animate-[width_2s_ease-in-out_forwards]" style={{width: '0%', animationName: 'growLine', animationFillMode: 'forwards', animationDuration: '2.5s'}}></div>
        </div>
        
        <style>{`
          @keyframes growLine {
            0% { width: 0%; }
            100% { width: 100%; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-white selection:text-black">
      <Navigation />
      
      <main>
        <Hero />
        <Philosophy />
        <Work />
        <Services />
      </main>

      <Footer />
    </div>
  );
};

export default App;