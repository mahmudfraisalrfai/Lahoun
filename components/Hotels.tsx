
import React from 'react';
import { Star, MapPin, Heart } from 'lucide-react';
import { HOTELS } from '../constants';

const Hotels: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Elite Sanctuaries</h2>
          <p className="text-slate-600">Only the highest rated, most exclusive properties for your stay.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOTELS.map((hotel) => (
            <div key={hotel.id} className="group glass rounded-[2rem] overflow-hidden border border-slate-200 hover:border-purple-500/30 transition-all duration-500">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={hotel.image} 
                  alt={hotel.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <button className="absolute top-4 right-4 p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:text-pink-500 transition-colors">
                  <Heart size={20} />
                </button>
                <div className="absolute bottom-4 left-4 flex items-center gap-1 px-2 py-1 bg-black/40 backdrop-blur-md rounded-lg text-xs font-bold text-white">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  {hotel.rating}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold mb-2 group-hover:text-purple-600 transition-colors text-slate-900">{hotel.name}</h3>
                <div className="flex items-center gap-1 text-slate-400 text-sm mb-4">
                  <MapPin size={14} />
                  {hotel.location}
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xl font-bold text-slate-900">{hotel.price}</span>
                  <button className="text-xs font-bold text-purple-600 uppercase tracking-widest hover:underline">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hotels;
