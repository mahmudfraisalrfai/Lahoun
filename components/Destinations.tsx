
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DESTINATIONS } from '../constants';

const Destinations: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Curated Escapes</h2>
            <p className="text-slate-600">Destinations that stir the soul and redefine travel.</p>
          </div>
          <button className="flex items-center gap-2 text-purple-600 font-bold hover:text-purple-700 transition-colors group">
            View All Destinations
            <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest) => (
            <div key={dest.id} className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden cursor-pointer">
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
              
              <div className="absolute bottom-0 left-0 p-8 w-full transform transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <p className="text-purple-400 font-bold text-xs uppercase tracking-[0.2em] mb-2">{dest.price}</p>
                <h3 className="text-3xl font-bold text-white mb-2">{dest.name}</h3>
                <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{dest.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
