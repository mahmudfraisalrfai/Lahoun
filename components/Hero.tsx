
import React from 'react';
import SearchBox from './SearchBox';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden star-bg">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-200/50 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/50 blur-[150px] rounded-full"></div>
      
      {/* Video-like Abstract Orbit (Pure CSS/SVG) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl opacity-40 pointer-events-none">
        <svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto animate-[spin_60s_linear_infinite]">
          <circle cx="400" cy="400" r="300" fill="none" stroke="rgba(168, 85, 247, 0.1)" strokeWidth="1" strokeDasharray="10 20" />
          <circle cx="400" cy="400" r="200" fill="none" stroke="rgba(59, 130, 246, 0.05)" strokeWidth="1" />
          <g className="animate-float">
             <circle cx="400" cy="100" r="8" fill="#a855f7" />
          </g>
        </svg>
      </div>

      {/* Floating Hotel Images */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-20 h-20 md:w-24 md:h-24 rounded-full glass border-2 border-slate-200 p-1 animate-float hidden md:block">
          <img src="https://picsum.photos/seed/luxury-hotel/200/200" alt="Hotel" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="absolute top-[15%] right-[15%] w-16 h-16 md:w-20 md:h-20 rounded-full glass border-2 border-slate-200 p-1 animate-float [animation-delay:1s] hidden md:block">
          <img src="https://picsum.photos/seed/resort-pool/200/200" alt="Hotel" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="absolute bottom-[30%] left-[15%] w-16 h-16 md:w-20 md:h-20 rounded-full glass border-2 border-slate-200 p-1 animate-float [animation-delay:2s] hidden md:block">
          <img src="https://picsum.photos/seed/modern-lobby/200/200" alt="Hotel" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="absolute bottom-[25%] right-[10%] w-20 h-20 md:w-24 md:h-24 rounded-full glass border-2 border-slate-200 p-1 animate-float [animation-delay:3s] hidden md:block">
          <img src="https://picsum.photos/seed/boutique-suite/200/200" alt="Hotel" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </div>

      <div className="container mx-auto relative z-10 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-slate-200 text-xs font-bold uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-bottom duration-700">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
          Next-Gen Travel Engine
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight max-w-5xl animate-in fade-in slide-in-from-bottom duration-1000">
          Journey Beyond the <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-emerald-600 bg-clip-text text-transparent">Ordinary.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
          Lahoun leverages quantum intelligence to personalize every aspect of your travel, from boutique stays to global connectivity.
        </p>

        <SearchBox />
      </div>
    </section>
  );
};

export default Hero;
