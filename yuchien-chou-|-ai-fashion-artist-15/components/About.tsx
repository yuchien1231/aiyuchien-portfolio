import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-zinc-950 px-6 md:px-12 flex flex-col md:flex-row items-center gap-16 max-w-7xl mx-auto">
      <div className="w-full md:w-1/2">
        <div className="relative aspect-[3/4] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop" 
            alt="Artist Portrait" 
            className="object-cover w-full h-full grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
          />
          <div className="absolute inset-0 border border-white/10 m-4"></div>
        </div>
      </div>
      
      <div className="w-full md:w-1/2 text-left space-y-8">
        <h3 className="text-4xl md:text-6xl font-serif italic">
          Redefining Reality
        </h3>
        <p className="text-zinc-400 font-light leading-relaxed text-lg">
          I do not capture moments; I synthesize them. Using proprietary AI models and a deep understanding of luxury aesthetics, I craft hyper-realistic visual narratives for the world's most exclusive fashion houses.
        </p>
        <p className="text-zinc-400 font-light leading-relaxed text-lg">
          My work exists at the intersection of technology and emotion. It is efficient, boundless, and breathtakingly beautiful.
        </p>
        
        <div className="pt-8 grid grid-cols-2 gap-8 border-t border-white/10">
          <div>
            <h4 className="text-3xl font-serif">50+</h4>
            <p className="text-xs uppercase tracking-widest text-zinc-500 mt-2">Global Campaigns</p>
          </div>
          <div>
            <h4 className="text-3xl font-serif">AI</h4>
            <p className="text-xs uppercase tracking-widest text-zinc-500 mt-2">Native Workflow</p>
          </div>
        </div>
      </div>
    </section>
  );
};