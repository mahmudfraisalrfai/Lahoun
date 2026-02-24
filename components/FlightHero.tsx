
import React from 'react';
import FlightSearch from './FlightSearch';

const FlightHero: React.FC = () => {
  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center pt-32 px-6 overflow-hidden star-bg">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-200/50 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/50 blur-[150px] rounded-full"></div>
      
      {/* Abstract Flight Path */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl opacity-20 pointer-events-none">
        <svg viewBox="0 0 1000 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path d="M0,200 Q250,50 500,200 T1000,200" fill="none" stroke="url(#grad)" strokeWidth="2" strokeDasharray="10 10" className="animate-[dash_10s_linear_infinite]" />
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9333ea" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating Flight Images */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[25%] left-[12%] w-16 h-16 md:w-20 md:h-20 rounded-full glass border-2 border-slate-200 p-1 animate-float hidden md:block">
          <img src="https://picsum.photos/seed/airplane-cabin/200/200" alt="Flight" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="absolute top-[20%] right-[12%] w-20 h-20 md:w-24 md:h-24 rounded-full glass border-2 border-slate-200 p-1 animate-float [animation-delay:1.5s] hidden md:block">
          <img src="https://picsum.photos/seed/airport-terminal/200/200" alt="Flight" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="absolute bottom-[35%] left-[8%] w-20 h-20 md:w-24 md:h-24 rounded-full glass border-2 border-slate-200 p-1 animate-float [animation-delay:0.5s] hidden md:block">
          <img src="https://picsum.photos/seed/first-class/200/200" alt="Flight" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="absolute bottom-[30%] right-[15%] w-16 h-16 md:w-20 md:h-20 rounded-full glass border-2 border-slate-200 p-1 animate-float [animation-delay:2.5s] hidden md:block">
          <img src="https://picsum.photos/seed/jet-engine/200/200" alt="Flight" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </div>

      <div className="container mx-auto relative z-10 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-slate-200 text-xs font-bold uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-bottom duration-700">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Quantum Flight Network
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight max-w-4xl animate-in fade-in slide-in-from-bottom duration-1000">
          Reach Your Destination <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Faster.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
          Experience seamless global travel with our smart flight engine. Real-time tracking, AI-optimized routes, and premium comfort.
        </p>

        <FlightSearch />
      </div>
    </section>
  );
};

export default FlightHero;
