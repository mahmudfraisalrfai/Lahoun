
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { MapPin, Star, Wifi, Coffee, Wind, ChevronRight, Filter } from 'lucide-react';
import { HOTELS } from '../constants';

const HotelResultsPage: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const destination = searchParams.get('destination') || 'Global';

  return (
    <div className="pt-24 pb-12 min-h-screen bg-slate-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-3xl md:text-5xl font-black mb-2 text-slate-900">
              Hotels in <span className="text-purple-600">{destination}</span>
            </h1>
            <p className="text-slate-500">Found {HOTELS.length} premium properties matching your criteria.</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 glass border border-slate-200 rounded-xl font-bold hover:bg-slate-100 transition-all text-slate-900">
            <Filter size={18} />
            Filters
          </button>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar Filters (Desktop) */}
          <div className="hidden lg:block space-y-8">
            <div className="glass p-6 rounded-3xl border border-slate-200">
              <h3 className="font-bold mb-6 uppercase tracking-widest text-xs text-purple-600">Price Range</h3>
              <div className="space-y-4">
                <input type="range" className="w-full accent-purple-500" />
                <div className="flex justify-between text-xs text-slate-500">
                  <span>$0</span>
                  <span>$1000+</span>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-3xl border border-slate-200">
              <h3 className="font-bold mb-6 uppercase tracking-widest text-xs text-purple-600">Amenities</h3>
              <div className="space-y-3">
                {['Free WiFi', 'Pool', 'Spa', 'Gym', 'Restaurant'].map((amenity) => (
                  <label key={amenity} className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-5 h-5 border border-slate-300 rounded group-hover:border-purple-500 transition-colors"></div>
                    <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{amenity}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {HOTELS.map((hotel) => (
              <div key={hotel.id} className="group glass rounded-[2.5rem] overflow-hidden border border-slate-200 hover:border-purple-500/30 transition-all flex flex-col md:flex-row">
                <div className="md:w-2/5 relative overflow-hidden">
                  <img 
                    src={hotel.image} 
                    alt={hotel.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 glass rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-900">
                    Featured
                  </div>
                </div>
                
                <div className="md:w-3/5 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold mb-1 group-hover:text-purple-600 transition-colors text-slate-900">{hotel.name}</h3>
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <MapPin size={14} />
                          {hotel.location}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold">
                        <Star size={12} fill="currentColor" />
                        {hotel.rating}
                      </div>
                    </div>

                    <div className="flex gap-4 mb-6">
                      <div className="p-2 bg-slate-100 rounded-lg text-slate-400" title="WiFi"><Wifi size={16} /></div>
                      <div className="p-2 bg-slate-100 rounded-lg text-slate-400" title="Breakfast"><Coffee size={16} /></div>
                      <div className="p-2 bg-slate-100 rounded-lg text-slate-400" title="AC"><Wind size={16} /></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                    <div>
                      <span className="text-2xl font-black text-slate-900">{hotel.price}</span>
                      <span className="text-slate-400 text-xs ml-1">/ night</span>
                    </div>
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2">
                      Book Now
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelResultsPage;
