import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#030303] py-24 px-6 md:px-12">
      <div className="flex flex-col md:flex-row justify-between items-end border-t border-zinc-900 pt-8">
        <div>
        <h2 className="text-[6vw] font-sans font-bold text-white uppercase leading-none mt-2 md:mt-4">
          
            Yuchien
          </h2>
          {/* Changed negative margin to positive margin for spacing */}
          <h2 className="text-[6vw] font-serif italic text-white uppercase leading-none">
            Chou
          </h2>
        </div>
        
        <div className="flex flex-col text-right gap-4 mt-12 md:mt-0">
          <a href="mailto:yuchien1231@gmail.com" className="text-xl text-white hover:text-zinc-400 transition-colors">yuchien1231@gmail.com</a>
          <div className="flex gap-6 justify-end text-xs uppercase tracking-widest text-zinc-600">
            <a 
              href="https://www.instagram.com/yu.aistudio/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a 
              href="https://www.linkedin.com/in/yuchien-chou" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};