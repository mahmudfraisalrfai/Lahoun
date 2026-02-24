
import React from 'react';
import { useLocation } from 'react-router-dom';
import { PlaneTakeoff, PlaneLanding, Clock, Shield, ChevronRight, Filter, Plane } from 'lucide-react';

const FlightResultsPage: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const from = searchParams.get('from') || 'Origin';
  const to = searchParams.get('to') || 'Destination';

  const flights = [
    { id: 1, airline: 'Quantum Air', code: 'QA-402', price: '$420', duration: '6h 30m', type: 'Non-stop', class: 'Business' },
    { id: 2, airline: 'Lumina Sky', code: 'LS-119', price: '$280', duration: '8h 15m', type: '1 Stop', class: 'Economy' },
    { id: 3, airline: 'Global Connect', code: 'GC-882', price: '$550', duration: '5h 45m', type: 'Non-stop', class: 'First' },
    { id: 4, airline: 'Aero Lahoun', code: 'AL-303', price: '$310', duration: '7h 00m', type: 'Non-stop', class: 'Economy' },
  ];

  return (
    <div className="pt-24 pb-12 min-h-screen bg-slate-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <div className="flex items-center gap-4 text-slate-500 mb-4">
              <span className="font-bold text-slate-900">{from}</span>
              <Plane size={16} className="text-purple-600" />
              <span className="font-bold text-slate-900">{to}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-slate-900">
              Available <span className="text-purple-600">Flights</span>
            </h1>
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-3 glass border border-slate-200 rounded-xl font-bold hover:bg-slate-100 transition-all text-slate-900">
              <Filter size={18} />
              Sort
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-all">
              Modify Search
            </button>
          </div>
        </div>

        {/* Results List */}
        <div className="space-y-6">
          {flights.map((flight) => (
            <div key={flight.id} className="glass rounded-[2rem] p-8 border border-slate-200 hover:border-purple-500/30 transition-all group">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                
                {/* Airline Info */}
                <div className="flex items-center gap-6 w-full lg:w-1/4">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200">
                    <Plane className="text-purple-600" size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{flight.airline}</h3>
                    <p className="text-slate-400 text-sm">{flight.code} • {flight.class}</p>
                  </div>
                </div>

                {/* Flight Path */}
                <div className="flex-1 flex items-center justify-between gap-8 w-full">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-slate-900">10:30 AM</p>
                    <p className="text-slate-400 text-sm">{from}</p>
                  </div>
                  
                  <div className="flex-1 flex flex-col items-center gap-2 relative">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-purple-600">{flight.duration}</div>
                    <div className="w-full h-[2px] bg-slate-200 relative">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-purple-500"></div>
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{flight.type}</div>
                  </div>

                  <div className="text-center">
                    <p className="text-2xl font-bold text-slate-900">05:00 PM</p>
                    <p className="text-slate-400 text-sm">{to}</p>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="flex items-center justify-between lg:justify-end gap-12 w-full lg:w-1/4 pt-8 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <div className="text-right">
                    <p className="text-3xl font-black text-slate-900">{flight.price}</p>
                    <p className="text-slate-400 text-xs">Round trip</p>
                  </div>
                  <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all transform hover:scale-105">
                    Select
                  </button>
                </div>

              </div>
              
              {/* Extra Details */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-8">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Clock size={14} className="text-emerald-600" />
                  On-time performance: 98%
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Shield size={14} className="text-blue-600" />
                  Flexible cancellation available
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FlightResultsPage;
