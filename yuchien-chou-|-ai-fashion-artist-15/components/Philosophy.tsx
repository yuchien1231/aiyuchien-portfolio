import React, { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  strength: number;
  decay: number;
  wavelength: number;
}

export const Philosophy: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      // Scale canvas sizing up slightly to account for the CSS blur overlay
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const ripples: Ripple[] = [];
    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      mouseRef.current = { x, y };

      // Calculate distance from previous ripple origin to prevent overcrowding
      const dist = Math.hypot(x - lastX, y - lastY);
      if (dist > 35) {
        ripples.push({
          x,
          y,
          radius: 0,
          maxRadius: 300 + Math.random() * 150,
          speed: 3.2 + Math.random() * 1.0,
          strength: 1.0,
          decay: 0.012 + Math.random() * 0.004,
          wavelength: 60 + Math.random() * 20,
        });
        lastX = x;
        lastY = y;
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: null, y: null };
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mousemove', handleMouseMove);
      section.addEventListener('mouseleave', handleMouseLeave);
    }

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.5;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;

      // 1. Base luxurious charcoal backdrop (rgb(40, 40, 40))
      ctx.fillStyle = 'rgb(40, 40, 40)'; 
      ctx.fillRect(0, 0, w, h);

      // 1b. Linear diagonal gradient blending charcoal/dark grey to a slightly lighter grey
      const diagonalGrad = ctx.createLinearGradient(0, 0, w, h);
      diagonalGrad.addColorStop(0, 'rgba(40, 40, 40, 1)');
      diagonalGrad.addColorStop(0.5, 'rgba(60, 60, 60, 1)');
      diagonalGrad.addColorStop(1, 'rgba(80, 80, 80, 1)');
      ctx.fillStyle = diagonalGrad;
      ctx.fillRect(0, 0, w, h);

      // 1c. Subtle soft light-grey spotlight (rgb(200, 200, 200))
      const tlRadial = ctx.createRadialGradient(
        w * 0.2, h * 0.2, 50,
        w * 0.2, h * 0.2, Math.max(w, h) * 0.8
      );
      tlRadial.addColorStop(0, 'rgba(200, 200, 200, 0.15)'); // soft light grey spotlight
      tlRadial.addColorStop(0.5, 'rgba(120, 120, 120, 0.08)');
      tlRadial.addColorStop(1, 'rgba(40, 40, 40, 0)');
      ctx.fillStyle = tlRadial;
      ctx.fillRect(0, 0, w, h);

      // 1d. Subtle soft white spotlight (rgb(255, 255, 255)) or light-grey depth spot
      const brRadial = ctx.createRadialGradient(
        w * 0.8, h * 0.8, 50,
        w * 0.8, h * 0.8, Math.max(w, h) * 0.8
      );
      brRadial.addColorStop(0, 'rgba(255, 255, 255, 0.12)'); // soft white spotlight
      brRadial.addColorStop(0.5, 'rgba(200, 200, 200, 0.05)');
      brRadial.addColorStop(1, 'rgba(15, 15, 15, 0)');
      ctx.fillStyle = brRadial;
      ctx.fillRect(0, 0, w, h);

      // 1e. Extra gentle ambient focal point at center-top for maximum layout visual contrast
      const centerWhite = ctx.createRadialGradient(
        w * 0.5, h * 0.4, 0,
        w * 0.5, h * 0.4, Math.max(w, h) * 0.4
      );
      centerWhite.addColorStop(0, 'rgba(255, 255, 255, 0.15)'); // glowing soft white
      centerWhite.addColorStop(0.5, 'rgba(180, 180, 180, 0.04)');
      centerWhite.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = centerWhite;
      ctx.fillRect(0, 0, w, h);

      // 2. Continuous ambient drifting swells (the pool is always slowly breathing with grayscale/silver light)
      const swellA_x = w * 0.35 + Math.sin(time * 0.005) * 120;
      const swellA_y = h * 0.45 + Math.cos(time * 0.007) * 80;
      const r_swellA = Math.max(w, h) * 0.5;
      const swellAGrad = ctx.createRadialGradient(swellA_x, swellA_y, 0, swellA_x, swellA_y, r_swellA);
      swellAGrad.addColorStop(0, 'rgba(230, 230, 230, 0.18)'); // warm silver accent
      swellAGrad.addColorStop(0.6, 'rgba(80, 80, 80, 0.04)');
      swellAGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = swellAGrad;
      ctx.beginPath();
      ctx.arc(swellA_x, swellA_y, r_swellA, 0, Math.PI * 2);
      ctx.fill();

      const swellB_x = w * 0.72 + Math.cos(time * 0.004) * 150;
      const swellB_y = h * 0.55 + Math.sin(time * 0.006) * 100;
      const r_swellB = Math.max(w, h) * 0.45;
      const swellBGrad = ctx.createRadialGradient(swellB_x, swellB_y, 0, swellB_x, swellB_y, r_swellB);
      swellBGrad.addColorStop(0, 'rgba(255, 255, 255, 0.12)'); // pure white accent
      swellBGrad.addColorStop(0.5, 'rgba(100, 100, 100, 0.02)');
      swellBGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = swellBGrad;
      ctx.beginPath();
      ctx.arc(swellB_x, swellB_y, r_swellB, 0, Math.PI * 2);
      ctx.fill();

      // 3. Process, animate, and render concentric water ripple packets
      for (let j = ripples.length - 1; j >= 0; j--) {
        const ripple = ripples[j];
        ripple.radius += ripple.speed;
        ripple.strength -= ripple.decay;

        if (ripple.strength <= 0 || ripple.radius >= ripple.maxRadius) {
          ripples.splice(j, 1);
          continue;
        }

        const numRings = 3;
        for (let r = 0; r < numRings; r++) {
          const currentRadius = ripple.radius - r * (ripple.wavelength * 0.5);
          if (currentRadius <= 0) continue;

          // Strength map fading toward the maximum expansion boundary
          const progress = currentRadius / ripple.maxRadius;
          const ringStrength = ripple.strength * Math.max(0, 1 - progress);
          if (ringStrength <= 0) continue;

          // Specify highlight alignment (top-left displacement offset)
          const offsetLightX = -8 * ringStrength;
          const offsetLightY = -8 * ringStrength;

          // Glowing white highlight wave crest
          ctx.strokeStyle = `rgba(255, 255, 255, ${ringStrength * 0.75})`;
          ctx.lineWidth = 20 * ringStrength;
          ctx.beginPath();
          ctx.arc(ripple.x + offsetLightX, ripple.y + offsetLightY, currentRadius, 0, Math.PI * 2);
          ctx.stroke();

          // Superfine pure bright white peak
          ctx.strokeStyle = `rgba(255, 255, 255, ${ringStrength * 0.9})`;
          ctx.lineWidth = 4 * ringStrength;
          ctx.beginPath();
          ctx.arc(ripple.x + offsetLightX, ripple.y + offsetLightY, currentRadius, 0, Math.PI * 2);
          ctx.stroke();

          // Specify shadow alignment (opposing bottom-right displacement offset)
          const offsetShadowX = 8 * ringStrength;
          const offsetShadowY = 8 * ringStrength;

          // Volumetric refract shadow (contrasting charcoal/black contour to emphasize refractive ripples)
          ctx.strokeStyle = `rgba(15, 15, 15, ${ringStrength * 0.45})`;
          ctx.lineWidth = 28 * ringStrength;
          ctx.beginPath();
          ctx.arc(ripple.x + offsetShadowX, ripple.y + offsetShadowY, currentRadius, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (section) {
        section.removeEventListener('mousemove', handleMouseMove);
        section.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="philosophy" 
      className="relative min-h-screen bg-black text-slate-100 overflow-hidden flex items-center py-24"
    >
      {/* 1. INTERACTIVE RIPPLE CANVAS WITH SMOOTH GPU-ACCELERATED BLUR AND SCALE TO ELIMINATE WHITE EDGES */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none w-full h-full scale-[1.08]"
        style={{ filter: 'blur(30px) saturate(1.2)' }}
      />

      {/* 2. OPTICAL GRAIN LAYER (TACTILE FILM EFFECTS) */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none opacity-[0.07] mix-blend-overlay bg-repeat" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
        }} 
      />

      {/* Elegant dark vignettes to smoothly blend edges with neighbor components */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#030303] to-transparent pointer-events-none z-10 opacity-75" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-10 opacity-75" />

      {/* FOREGROUND HIGH-CONTRAST EDITORIAL CONTENT WITH SOLID DROP SHADOW FOR CONTRAST OPTIMIZATION */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
        
        {/* LEFT: TITLE */}
        <div>
           <div>
             <h2 className="text-6xl md:text-8xl font-serif italic tracking-[0.05em] text-white uppercase mb-2">
               Creative <br/> Studio
             </h2>
           </div>
        </div>

        {/* RIGHT: EDITORIAL BIO */}
        <div className="w-full pt-4 md:pt-12">
          <div className="space-y-8 border-l border-white/10 pl-8 md:pl-16">
             <p className="text-xl md:text-2xl font-light text-zinc-100 leading-relaxed text-shadow-xl">
               Based in Toronto, I create AI-generated fashion films and ad campaigns. With a background in graphic design and a command of today's leading generative tools, I produce striking, original visuals for production companies and brands, work that would otherwise be impossible, or impossibly expensive, to shoot.
             </p>

             <div className="grid grid-cols-2 gap-8 pt-8">
               <div>
                 <h4 className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-2 font-bold">Focus</h4>
                 <ul className="space-y-1 text-sm text-zinc-200 font-light">
                   <li>Fashion Films</li>
                   <li>Ad Campaigns</li>
                   <li>Brand Concepts</li>
                 </ul>
               </div>
               <div>
                 <h4 className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-2 font-bold">Stack</h4>
                 <ul className="space-y-1 text-sm text-zinc-200 font-light text-zinc-200">
                   <li>Seedance, Veo, Kling, Wan 2.5, Runway, Luma</li>
                   <li>GPT2, Nano Banana, Seedream, Midjourney, Flux</li>
                   <li>Photoshop, Illustrator, After Effects, Premiere, Topaz AI</li>
                 </ul>
               </div>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};
