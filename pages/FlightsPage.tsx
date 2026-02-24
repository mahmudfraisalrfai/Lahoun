
import React from 'react';
import FlightHero from '../components/FlightHero';
import Destinations from '../components/Destinations';
import Services from '../components/Services';

const FlightsPage: React.FC = () => {
  return (
    <div className="pt-20">
      <FlightHero />
      
      <section className="py-24 px-6 bg-slate-50">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-4 text-slate-900">Trending <span className="text-purple-600">Flight Routes</span></h2>
              <p className="text-slate-600 max-w-xl">Discover the most popular destinations with exclusive Lahoun pricing.</p>
            </div>
            <button className="px-6 py-3 glass border border-slate-200 rounded-xl font-bold hover:bg-slate-100 transition-all text-slate-900">
              View All Routes
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { from: 'London', to: 'Tokyo', price: '£540', img: 'https://picsum.photos/seed/tokyo/800/600' },
              { from: 'New York', to: 'Paris', price: '$420', img: 'https://picsum.photos/seed/paris/800/600' },
              { from: 'Dubai', to: 'Singapore', price: '$380', img: 'https://picsum.photos/seed/singapore/800/600' },
            ].map((route, i) => (
              <div key={i} className="group relative overflow-hidden rounded-[2rem] glass border border-slate-200 hover:border-purple-500/50 transition-all duration-500">
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={route.img} 
                    alt={route.to} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-purple-600 uppercase tracking-widest">
                      <span>{route.from}</span>
                      <span className="w-4 h-[1px] bg-purple-600/30"></span>
                      <span>{route.to}</span>
                    </div>
                    <span className="text-xl font-black text-slate-900">{route.price}</span>
                  </div>
                  <button className="w-full py-3 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl font-bold transition-all text-slate-900">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Services />
      <Destinations />
    </div>
  );
};

export default FlightsPage;
