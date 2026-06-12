import React from 'react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    title: 'Neon Silk',
    client: 'Vogue Italia',
    year: '2024',
    type: 'Campaign',
    imageUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop',
    description: 'Digital silk simulation for Fall/Winter collection.'
  },
  {
    id: '2',
    title: 'Obsidian Dreams',
    client: 'Balenciaga',
    year: '2025',
    type: 'Video',
    imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=2073&auto=format&fit=crop',
    description: 'Speculative footwear concept video.'
  },
  {
    id: '3',
    title: 'Synthetic Flora',
    client: 'Gucci',
    year: '2024',
    type: 'Image',
    imageUrl: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=2000&auto=format&fit=crop',
    description: 'AI-generated floral patterns in 8K resolution.'
  },
  {
    id: '4',
    title: 'Chrome Skin',
    client: 'Mugler',
    year: '2023',
    type: 'Video',
    imageUrl: 'https://images.unsplash.com/photo-1617391850165-22d7a421422b?q=80&w=1974&auto=format&fit=crop',
    description: 'Cybernetic makeup editorial.'
  },
];

export const Portfolio: React.FC = () => {
  return (
    <section id="work" className="py-24 bg-black px-6 md:px-12">
      <div className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row items-end justify-between border-b border-white/10 pb-8">
        <h3 className="text-4xl md:text-5xl font-serif text-white tracking-[0.05em]">Visual Archive</h3>
        <p className="text-zinc-500 text-sm uppercase tracking-widest mt-4 md:mt-0">Index 001 / 004</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        {projects.map((project, index) => (
          <div 
            key={project.id} 
            className={`group relative overflow-hidden cursor-pointer ${index % 2 !== 0 ? 'md:translate-y-24' : ''}`}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all z-10" />
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="flex justify-between items-baseline border-b border-white/30 pb-4">
                  <h4 className="text-2xl font-serif italic">{project.title}</h4>
                  <span className="text-xs uppercase tracking-widest">{project.year}</span>
                </div>
                <div className="flex justify-between mt-2 text-xs uppercase tracking-wider text-zinc-300">
                  <span>{project.client}</span>
                  <span>{project.type}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-32 text-center">
        <button className="text-sm uppercase tracking-[0.3em] border border-white/30 px-12 py-4 hover:bg-white hover:text-black transition-all duration-500">
          View Full Archive
        </button>
      </div>
    </section>
  );
};