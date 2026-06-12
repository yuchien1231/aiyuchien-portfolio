import React, { useState, useEffect, useRef } from 'react';
import { Project } from '../types';
import { Volume2, VolumeX, Loader2 } from 'lucide-react';

interface ProjectWithNumber extends Project {
  displayNumber: string;
}

const projects: ProjectWithNumber[] = [
  {
    id: 'cinch-paper-clip',
    displayNumber: '01',
    title: 'CINCH PAPER CLIP',
    client: 'Cinch Paper Clip',
    year: '2026',
    videoUrl: '1199616859',
    description: 'Specular simulation.',
    aspectRatio: 'landscape'
  },
  {
    id: 'acne-studio',
    displayNumber: '02',
    title: 'ACNE STUDIO',
    client: 'Acne Studio',
    year: '2026',
    type: 'Concept',
    videoUrl: '1199617116',
    description: 'Denim capsule.',
    aspectRatio: 'portrait'
  },
  {
    id: 'sofia-jewelry',
    displayNumber: '03',
    title: 'SOFIA JEWELRY',
    client: 'Sofia Jewelry',
    year: '2026',
    type: 'Concept',
    videoUrl: '1199617962',
    description: 'Luxury adornment.',
    aspectRatio: 'portrait'
  },
  {
    id: '1',
    displayNumber: '04',
    title: 'LOUIS VUITTON',
    client: 'Louis Vuitton',
    year: '2025',
    type: 'Concept',
    videoUrl: '1140699310',
    description: 'Conceptual runway.',
    aspectRatio: 'portrait'
  },
  {
    id: '2',
    displayNumber: '05',
    title: 'GIVENCHY',
    client: 'Givenchy',
    year: '2025',
    type: 'Concept',
    videoUrl: '1140699505',
    description: 'Biology meets chrome.',
    aspectRatio: 'portrait'
  },
  {
    id: '3',
    displayNumber: '06',
    title: 'IZZE',
    client: 'Izze',
    year: '2025',
    type: 'Concept',
    videoUrl: '1116644130',
    description: 'Digital couture.',
    aspectRatio: 'portrait'
  },
  {
    id: '4',
    displayNumber: '07',
    title: 'GENTLE MONSTER',
    client: 'Gentle Monster',
    year: '2025',
    type: 'Concept',
    videoUrl: '1140699915',
    description: 'Eyewear simulation.',
    aspectRatio: 'landscape'
  },
  {
    id: '5',
    displayNumber: '08',
    title: 'LADUREE',
    client: 'Laduree',
    year: '2025',
    type: 'Concept',
    videoUrl: '1116642407',
    description: 'Pastel dreams.',
    aspectRatio: 'portrait'
  },
  {
    id: '6',
    displayNumber: '09',
    title: 'SIMPLY LEMONADE',
    client: 'Simply Lemonade',
    year: '2025',
    type: 'Concept',
    videoUrl: '1080679504',
    description: 'Generative liquid.',
    aspectRatio: 'portrait'
  },
  {
    id: '7',
    displayNumber: '10',
    title: 'GUCCI',
    client: 'Gucci',
    year: '2024',
    type: 'Concept',
    videoUrl: '1059420467',
    description: 'Organic surrealism.',
    aspectRatio: 'portrait'
  },
  {
    id: '8',
    displayNumber: '11',
    title: 'ONESHOT',
    client: 'Oneshot',
    year: '2025',
    videoUrl: '1116644114',
    description: 'Industrial minimalism.',
    aspectRatio: 'landscape'
  },
  {
    id: '9',
    displayNumber: '12',
    title: 'PRADA',
    client: 'Prada',
    year: '2024',
    type: 'Concept',
    videoUrl: '1059420476',
    description: 'Glitch luxury.',
    aspectRatio: 'portrait'
  },
  {
    id: '10',
    displayNumber: '13',
    title: 'CARTIER',
    client: 'Cartier',
    year: '2024',
    type: 'Concept',
    videoUrl: '1059420485',
    description: 'High jewelry.',
    aspectRatio: 'portrait'
  },
  {
    id: '11',
    displayNumber: '14',
    title: 'VERSACE',
    client: 'Versace',
    year: '2024',
    type: 'Concept',
    videoUrl: '1059420463',
    description: 'Cyberpunk editorial.',
    aspectRatio: 'portrait'
  },
  {
    id: '12',
    displayNumber: '15',
    title: 'UNSENT',
    client: 'Unsent',
    year: '2025',
    videoUrl: '1080985537',
    description: 'Neural aesthetics.',
    aspectRatio: 'landscape'
  }
];

export const Work: React.FC = () => {
  return (
    <section id="work" className="bg-[#030303] py-24 px-4 md:px-8 w-full overflow-hidden">
      <div className="max-w-[1800px] mx-auto">
        {/* HEADER WITH SPECULATED DISCLAIMER */}
        <div className="flex flex-col mb-16 border-b border-white/10 pb-6 reveal-text w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div className="w-full max-w-full">
              <h2 className="text-4xl sm:text-5xl md:text-8xl font-serif italic text-white tracking-[0.05em] uppercase mb-2 mix-blend-difference pr-6 pb-1 overflow-visible">
                Selected Works
              </h2>
            </div>
            {/* Mobile Only Instruction */}
            <span className="block md:hidden text-[10px] font-mono uppercase tracking-widest text-zinc-600 self-start sm:self-end">[ Scroll to play ]</span>
          </div>
          <p className="text-xs md:text-sm font-mono text-zinc-500 mt-4 max-w-4xl tracking-wide leading-relaxed">
            A mix of commissioned production work and self-initiated concept films. Concept pieces are speculative and independently created. They are not affiliated with, or commissioned by, the brands referenced.
          </p>
        </div>

        {/* GRID SYSTEM */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {projects.map((project, index) => {
             return (
               <div 
                 key={project.id} 
                 className={`
                   ${project.aspectRatio === 'landscape' ? 'md:col-span-3 aspect-video' : 'col-span-1 aspect-[9/16]'} 
                   w-full relative
                 `}
               >
                 <FlashCard project={project} index={index} />
               </div>
             );
          })}
        </div>
      </div>
    </section>
  );
};

const FlashCard: React.FC<{ project: ProjectWithNumber; index: number }> = ({ project, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<any>(null);

  // Set up intersection observer for this card
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.1, // Trigger when 10% is visible
        rootMargin: '100px 0px' // Pre-load slightly when getting closer
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // Sync state and unload player when off-screen
  useEffect(() => {
    if (!isVisible) {
      if (playerRef.current) {
        playerRef.current.unload().catch(() => {});
        playerRef.current = null;
      }
      setIsVideoLoaded(false);
    }
  }, [isVisible]);

  // Attach and initialize Vimeo SDK player
  useEffect(() => {
    if (isVisible && iframeRef.current) {
      if (!playerRef.current && (window as any).Vimeo) {
        const player = new (window as any).Vimeo.Player(iframeRef.current);
        playerRef.current = player;

        player.on('play', () => {
          setIsVideoLoaded(true);
        });

        // Ensure initially loaded as fully quiet and set up attributes
        player.ready().then(() => {
          player.setVolume(isMuted ? 0 : 1).catch(() => {});
          player.setMuted(isMuted).catch(() => {});
        }).catch(() => {});
      }
    }
  }, [isVisible, isMuted]);

  const handleToggleMute = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    
    if (playerRef.current) {
      try {
        const nextState = !isMuted;
        if (!nextState) {
          // Unmute
          await playerRef.current.setMuted(false);
          await playerRef.current.setVolume(1);
          await playerRef.current.play().catch(() => {});
        } else {
          // Mute
          await playerRef.current.setVolume(0);
          await playerRef.current.setMuted(true);
        }
        setIsMuted(nextState);
      } catch (err) {
        console.error("Vimeo API control error:", err);
      }
    } else {
      // Toggle state directly if player is not ready
      setIsMuted(!isMuted);
    }
  };

  const posterUrl = `https://vumbnail.com/${project.videoUrl}.jpg`;
  
  // Custom Vimeo source URL
  const vimeoSrc = isVisible 
    ? `https://player.vimeo.com/video/${project.videoUrl}?autoplay=1&loop=1&muted=1&background=0&controls=0&autopause=0&title=0&byline=0&portrait=0&playsinline=1&dnt=1`
    : '';

  return (
    <div 
      ref={cardRef}
      className="group relative w-full h-full overflow-hidden bg-zinc-950 border border-white/10"
    >
      {/* 1. GRADIENT OVERLAYS FOR READABILITY */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#030303]/80 via-[#030303]/40 to-transparent pointer-events-none z-20"></div>
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030303]/80 via-[#030303]/40 to-transparent pointer-events-none z-20"></div>

      {/* 2. POSTER FRAME PLACEHOLDER */}
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 z-10 ${isVideoLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        style={{ backgroundImage: `url(${posterUrl})` }}
      >
        {!isVideoLoaded && isVisible && (
          <div className="absolute bottom-6 left-6 z-20 flex items-center gap-2">
            <Loader2 className="w-3.5 h-3.5 text-white/50 animate-spin" />
            <span className="text-[9px] font-mono text-white/50 uppercase tracking-widest">
              Streaming...
            </span>
          </div>
        )}
      </div>

      {/* 3. AUTOPLAY VIMEO IFRAME */}
      {isVisible && (
        <iframe 
          ref={iframeRef}
          src={vimeoSrc} 
          frameBorder="0" 
          allow="autoplay; fullscreen; picture-in-picture" 
          className="absolute inset-0 w-full h-full object-cover scale-[1.04] pointer-events-none z-0"
          title={project.title}
        />
      )}

      {/* 4. OVERLAID METADATA CARD (No clients; Brand Concept) */}
      <div className="absolute top-6 left-6 z-30 flex flex-col items-start gap-1">
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-400">
            NO. {project.displayNumber}
          </span>
          <span className="w-1 h-1 rounded-full bg-zinc-600"></span>
          <span className="text-[10px] font-mono text-white/85 font-medium tracking-wider uppercase bg-white/10 border border-white/20 px-2 py-0.5 rounded-sm">
            {project.type ? `${project.type} · ${project.year}` : project.year}
          </span>
        </div>
        <h3 className="text-lg md:text-xl font-sans font-black tracking-widest uppercase text-white mt-1">
          {project.title}
        </h3>
      </div>

      {/* 5. AUDIO SEAMLESS TOGGLE */}
      <button 
        onClick={handleToggleMute}
        className={`absolute bottom-6 right-6 z-30 p-2.5 bg-[#030303]/70 hover:bg-[#030303]/90 hover:scale-105 active:scale-95 border border-white/10 text-white rounded-full transition-all duration-300 backdrop-blur-md pointer-events-auto shadow-[0_0_20px_rgba(0,0,0,0.5)]`}
        title={isMuted ? "Unmute Sound" : "Mute Sound"}
      >
        {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
      </button>

    </div>
  );
};
