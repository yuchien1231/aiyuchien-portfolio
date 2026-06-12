import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// High-end fashion/abstract imagery from Unsplash - Pure Visuals, No Text
const images = [
  "https://lh3.googleusercontent.com/pw/AP1GczPvGId8JHffsapgpBlOdPvQmwJ_04H7p7maosgBsce9ejsWVSiNyedaauzoE3Otb4ZDo1N_OVilRbwoLmspCJj7Ef7CS31sgzBn-vaUGJgDY2LOMA=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMF60Zl4kNnb91r1ETNxIAIpU8nekEVUbIuWd9YBbJ3AvbGMYajoaiIcMqGwU9Vg2SwS6uMOjLL7CbQ6PCts1h_KePEh3duxghVcOM0fdhKI9ODlQ=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMNb5Y-5s78UzfMZ4S4XEcapjLwXxaq-WAVuMMEE5pD0xtAru1UjeEpVl4sPb9AwMlEODl1JNak-86PhLyRqr1yY4jVsHd_QOdAbwcS2eLmGiESaA=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMA_EQQ70nyU7-GdmfeyVa3Xkl5BtdAqdFAbYPQvsEeo0KQ9n6RRWtQHplHEwUAyR0_f9WLIJs0T_tMp1owkUpN9HEMfV-hsdcJ7zx-kbeFKl0fWQ=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMl3SAgkpPClb_6FiypppKHId_5LAaxQK5oTFOtF3WDFpI-QnfEvOyaLXSGvo3wbf_DgOf3gg_8bEq054NESGsUaGljeYEEX39bPwtkuUUFAHYkhA=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczM65-VxA5105AGH3HA3dUVeqrhXbQwvg7e02Y-rH67WRrU2ArDtEhCX3QJdUHsoI-kuHYctw4Hx6yQ-dGnjC5hw5myogu0zo3HkDn5Shz3HkOr8PA=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczPnfQ-EmTp41wde4CwyMAyJZVL5ojIEQJYPGyelpRJOgtD2vTb2aH8rexhtBHHdCBZJ3OxhFkm29MhI8AJcxEx10s59Wm3tKtYQXz6w-xI1ZxL_tA=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMP1uPs4cKQuUdfx45x2itzpEOWNq76mvwm-iSEPz7nvPBdQTxP3si2H2rRkrKfeZo0YcPhljrIm9AYSDqKw6Mbt3kyB7nnVBWktAjdWAWKc9xyKw=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMVHgZ-r2krWLa2kZhZbk3eKi5qEUzg7AwtRsRA88biF52RsY481bV-OpHSsmTFioEWNYWE0Lw689IeXbGXz3_J7dPWUbvGJJ69CyTBhkyldeyDyg=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMhO4Z3CWZlIYguw0g6wuVz8AwM1F0gCJJrZOaF3BJyMBt-vHZOqa_xoQRz0DuSNE3zX2eHbXrHJdej_RoKcSNLRDR8B1gL4i2isHC0--qt1OwKog=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczPpRCYbCbnttKJXEgqm2P-N7_bPvu2v3Y0HEeUVc-r4_h6G0uvg-u-WKeb8Um-jQU7yFw1ZKDI2y_AnT66I7QN3K0rW8S8S7_FKAeB7U030LIbQjA=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMY6N2NzjP8vSaDkhDXF3OC4UmOjHp9IrmnEdO6ggCgezSmiBCh1qa8BZgjhyXPn7a_2QhO4DC3SDn_jEVzzS_ryk2K5tTdFPy1Bx56dhgStAxRSg=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczN_ZUHtDNk0K-BD_oubB9HdYSObUAgwi_H6oKUcnUjul0XxtIOR5cOzMchledpmgKcqY1bGDCjEHMWxP9snZy0teLaWfCifSxv7KOfIFVMf9m7Zvg=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczPkS4itlM8n8QhcxmGfCduVW5Esr98h7uruphAo0Nv78KoLqxL5oXdC-X5c0ewS0CFTzQ0FKwfm4NsqRPokfZUjNuokZNe4fYhut9hmCcmpA77HbA=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMnfsJHnvU2MVZtjp0fA38NMt4_YNMWPo-3TfExHCp4wLMqAFlwOLBGS3koJR4O1GQGT65PGfX1cJQlAWoB7q76YtpmYEqApA9bpqA0v0QRBqkY2A=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczOPA02YqAs_LNDTojcgADI05Pjlgj0sBE5x3A4dFhyQSA3Vi1JOIWmYPmXBqUm09to7m9VnvcXIrSW3eD4Vxwrzy9YhK7T_JnNGnWaFVWugFD2How=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMOFTPsjzYe-iEW9JY6PJNaQklR-SpswD2yTaVojqy-d7JPES9h88YrgEgm34fOYs6W7B04jYB6nNW-TSqNuLHXwWXEwlbvLDZrZpoRlspmtJIOXA=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczPDR4y-48A6K0T66uP7X4rHU6zGVEAEoTCMw5tdUZM0utFa1e2fAKx7qdk50tClMqZ_5Rr9vfPNJ_TpwsaneF69lx5Mph9RrHNJ_h4oAh_kZ2hYPw=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMgU94x7fnOXdccaGDuBts_TAvI_JuRZ6RuPAooThAoNqaB564Y0Tk_feU6W9cz1QlbwaRu147tUj6FnFbZjk0aPyF9Kk4HW2DGVZ5eDcyY8PRA3Q=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMNgG-t21t325vQDghoWnB5G-gJcA2IwPT8WgLyoPmQIASRgF1aExZ-vZzrjXblUjGQal6D1oTG7c2hx-MSOnhZ_IFEPyQ4nOH-WQRP6e-Hw-GFCA=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczO4_GVFIHQUphgobMq4Xw1Ill2TNH3HKCe4wutODL5D5vk4PdNEdmbfgsqutTK-gy-_eiOs24hsHzJ8nqoe1kK8g_gJ4pAyR_bEvOaYb4AjIqWj8Co=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczNr9PXfqt3iiSItseW0FZGQHlfdrKu4cYlgmraXT96d6Y5A7IlVay-cduyXiNzrtd9N88UeoN3-Z1D-Cl6DPuAX5E32qD3NrxNgeplKHbQGIGmTwGA=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczPFpRMFlLk0Y-N08HQMFUeSXFruX3ZlZctYr_zqTXSWtoIUZl_Q-lQTmjP0Cr6h6n9hcRha7cEboi1Ww7Spc6A59RASfcoFEzt7xJv5Ocob0m46mzI=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMmX9YAgEpt1Hk0WtEeD9hha_igEpXEMCXi0LNFFd7EDFi6NEmMnWl8U04Xwd9ymEzLBJ8_R9bajnhbGLyubDOZEV9u7IWY4PJhImsA001XwnHWox8=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczMR_ytAPyr7GpgwD9_KrphkAOJPhnPti3ONPaUXKGysN0LVddh5UyfagZD4Qozff0Ga6Opo2nfLFq-iOdW6HlR6Bzrmg_5P69TEoUzo7TepPN_obcs=w2400",
  "https://lh3.googleusercontent.com/pw/AP1GczNaeclw3dibw0IvpeUZz--pR8i3vlaRvdK0tRJS1ZpolbBsOv5-Rf-WH0h3NP_DQRNyLYRtH0-7hZ8foGZQjiOsMxH4U4cF5i_7Sli3UoRGTzZcJ9g=w2400",
];

export const Services: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const isMobile = window.innerWidth < 768;
      const cardWidth = isMobile ? container.clientWidth * 0.8 : 432; // 400px card width + 32px gap
      const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative bg-[#050505] py-32 overflow-hidden min-h-[85vh] flex flex-col justify-center w-full">
      
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:120px_120px] pointer-events-none opacity-50"></div>
      
      {/* Header */}
      <div className="px-6 md:px-12 max-w-[1800px] mx-auto w-full mb-16 relative z-10 pointer-events-none flex justify-between items-end">
         <div className="w-full max-w-full">
           <h2 className="text-4xl sm:text-5xl md:text-8xl font-serif italic text-white tracking-[0.05em] uppercase mix-blend-difference pr-6 pb-1 overflow-visible">
             Visual Archive
           </h2>
         </div>
      </div>

      {/* CAROUSEL CONTAINER (OPTION A) */}
      <div className="relative w-full z-20 px-6 md:px-12 max-w-[1800px] mx-auto group">
        
        {/* Navigation Arrows */}
        <div className="absolute inset-y-0 left-8 md:left-14 -translate-y-4 z-30 flex items-center pointer-events-none">
          <button 
            onClick={() => scroll('left')}
            className="p-4 bg-black/60 hover:bg-black/85 text-white rounded-full border border-white/10 hover:border-white/35 hover:scale-110 active:scale-95 transition-all duration-300 backdrop-blur-md pointer-events-auto cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.6)]"
            title="Scroll Left"
          >
            <ChevronLeft size={22} className="text-white" />
          </button>
        </div>

        <div className="absolute inset-y-0 right-8 md:right-14 -translate-y-4 z-30 flex items-center pointer-events-none">
          <button 
            onClick={() => scroll('right')}
            className="p-4 bg-black/60 hover:bg-black/85 text-white rounded-full border border-white/10 hover:border-white/35 hover:scale-110 active:scale-95 transition-all duration-300 backdrop-blur-md pointer-events-auto cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.6)]"
            title="Scroll Right"
          >
            <ChevronRight size={22} className="text-white" />
          </button>
        </div>

        {/* INNER SCROLLABLE WINDOW */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-8 overflow-x-auto py-12 scroll-smooth no-scrollbar snap-x snap-mandatory"
          style={{ scrollPadding: '2rem' }}
        >
          {images.map((src, i) => (
            <div 
              key={i} 
              className="relative group w-[75vw] md:w-[400px] aspect-[3/4] flex-shrink-0 snap-start transition-all duration-500"
            >
              {/* LEVITATION SHADOW */}
              <div className="absolute top-full left-0 w-full h-8 bg-black/50 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[50%] scale-x-75 translate-y-4"></div>

              {/* IMAGE CONTAINER */}
              <div className="w-full h-full bg-zinc-900 relative transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04] group-hover:-translate-y-4 z-10 shadow-2xl overflow-hidden border border-white/5">
                
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/15 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20 mix-blend-overlay"></div>

                <img 
                  src={src} 
                  alt={`Visual Archive #${i+1}`} 
                  className="w-full h-full object-cover transition-all duration-700 ease-out"
                />

                {/* Minimalist Corner Accents */}
                <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-white/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STYLES TO CONCEAL SCROLLBARS CLEANLY ACROSS ENGINE DOMS */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none; /* IE/Edge */
          scrollbar-width: none;    /* Firefox */
        }
      `}</style>

    </section>
  );
};
