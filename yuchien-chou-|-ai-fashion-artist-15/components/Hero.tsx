import React, { useEffect, useRef, useState } from 'react';

export const Hero: React.FC = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth <= 768) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) * 2 - 1;
      const y = (e.clientY / innerHeight) * 2 - 1;
      setOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#030303]">
      
      {/* 
        1. BACKGROUND VIDEO - OPTIMIZED FOR EXTREMELY FAST AND SMOOTH LOAD
      */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        
        {/* ULTRA COMPACT & EAGER EMBED WITH SMOOTH GPU FADE TRIPLETS */}
        <iframe 
          src="https://player.vimeo.com/video/1200559814?background=1&autoplay=1&loop=1&muted=1&autopause=0&quality=auto&poster=https://i.vimeocdn.com/video/1200559814_640.jpg" 
          frameBorder="0" 
          allow="autoplay; fullscreen" 
          title="Hero reel"
          loading="eager"
          onLoad={() => {
            // Trigger load visual state immediately once iframe content resources start rendering
            setVideoLoaded(true);
          }}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grayscale-[40%] transition-opacity duration-[1200ms] cubic-bezier(0.23,1,0.32,1) ${
            videoLoaded ? 'opacity-60' : 'opacity-0'
          }`}
          style={{ 
            width: '100vw', 
            height: '56.25vw', 
            minHeight: '100vh', 
            minWidth: '177.78vh',
            willChange: 'opacity'
          }}
        ></iframe>

        <div className="absolute inset-0 bg-black/45 z-[1]"></div>
      </div>

      {/* 
        2. FOREGROUND LAYOUT 
      */}
      <div className="relative z-10 h-full w-full px-6 md:px-12 py-8 md:py-12 flex flex-col justify-between">
        
        {/* TOP: Metadata */}
        <div className="flex justify-between items-start text-[10px] md:text-xs font-mono uppercase tracking-[0.25em] text-white/70 mix-blend-difference border-t border-white/10 pt-4 mt-10 md:mt-0">
          <div>
            <span className="block">TORONTO, ON</span>
          </div>
          {/* Kept right-side meta as it balances the design, can remove if requested */}
        </div>

        {/* CENTER: The Identity */}
        <div className="flex-1 flex items-center justify-center mix-blend-overlay">
          <div 
            className="text-center w-full transition-transform duration-100 ease-out"
            style={{
              transform: isMobile ? 'none' : `perspective(1000px) rotateX(${offset.y * 2}deg) rotateY(${offset.x * 2}deg)`
            }}
          >
            <div className="flex flex-col md:block">
              <h1 
                className="text-[18vw] md:text-[15vw] leading-[0.8] font-sans font-bold tracking-tighter text-white uppercase"
                style={{ transform: isMobile ? 'none' : `translateX(${offset.x * -15}px)` }}
              >
                Yuchien
              </h1>
              <h1 
                className="text-[18vw] md:text-[15vw] leading-[0.8] font-serif italic tracking-tighter text-white uppercase md:ml-[8vw]"
                style={{ transform: isMobile ? 'none' : `translateX(${offset.x * 15}px)` }}
              >
                Chou
              </h1>
            </div>
          </div>
        </div>

        {/* BOTTOM: Mission */}
        <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-4 mb-4 md:mb-0 mt-6 md:mt-10">
           <div className="max-w-xl">
              <div className="flex items-center gap-4 mb-6 opacity-60 hidden md:flex">
                 <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-white">Studio Mission</span>
              </div>
              
              <div className="space-y-4">
                <p className="text-xs md:text-base text-zinc-300 font-light leading-relaxed tracking-wide">
                   AI creative crafting cinematic fashion films and ad campaigns, from concept to final sequence.
                </p>
                <p className="text-xl md:text-3xl text-white font-serif italic leading-tight">
                   Crafting original visuals for brands that want to stand out.
                </p>
              </div>
           </div>
           <div className="hidden md:block w-32"></div>
        </div>

      </div>
    </section>
  );
};