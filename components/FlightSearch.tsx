
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, ChevronDown, Sparkles, PlaneTakeoff, PlaneLanding } from 'lucide-react';
import { getSmartDestinationTips } from '../services/gemini';

const FlightSearch: React.FC = () => {
  const navigate = useNavigate();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState('Economy');
  const [smartTips, setSmartTips] = useState<string | null>(null);
  const [isLoadingTips, setIsLoadingTips] = useState(false);

  const handleSmartCheck = async () => {
    if (!to) return;
    setIsLoadingTips(true);
    const tips = await getSmartDestinationTips(to);
    setSmartTips(tips);
    setIsLoadingTips(false);
  };

  const handleSearch = () => {
    navigate(`/flights/results?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
  };

  return (
    <div className="w-full max-w-6xl mx-auto relative z-20">
      <div className="glass rounded-[2rem] p-8 md:p-10 shadow-2xl border border-slate-200 glow-purple">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 items-end">
          
          {/* From */}
          <div className="lg:col-span-1 space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <PlaneTakeoff size={14} className="text-purple-400" />
              From
            </label>
            <input 
              type="text" 
              placeholder="Origin City"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            />
          </div>

          {/* To */}
          <div className="lg:col-span-1 space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <PlaneLanding size={14} className="text-purple-400" />
              To
            </label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Destination"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                onBlur={handleSmartCheck}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
              {isLoadingTips && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                   <div className="w-4 h-4 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
                </div>
              )}
            </div>
          </div>

          {/* Departure */}
          <div className="space-y-2 lg:col-span-1">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <Calendar size={14} className="text-purple-400" />
              Departure
            </label>
            <input 
              type="date" 
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            />
          </div>

          {/* Return */}
          <div className="space-y-2 lg:col-span-1">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <Calendar size={14} className="text-purple-400" />
              Return
            </label>
            <input 
              type="date" 
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            />
          </div>

          {/* Passengers & Class */}
          <div className="space-y-2 lg:col-span-1">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <Users size={14} className="text-purple-400" />
              Travelers
            </label>
            <div className="relative">
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 appearance-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer"
                value={passengers}
                onChange={(e) => setPassengers(parseInt(e.target.value))}
              >
                <option value="1">1 Passenger</option>
                <option value="2">2 Passengers</option>
                <option value="3">3 Passengers</option>
                <option value="4">4 Passengers</option>
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            </div>
          </div>

          {/* Search Button */}
          <div className="lg:col-span-1">
            <button 
              onClick={handleSearch}
              className="w-full h-12 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 glow-purple"
            >
              <Search size={20} />
              Search
            </button>
          </div>

        </div>

        {/* AI Smart Tips */}
        {smartTips && (
          <div className="mt-6 p-4 bg-purple-50 border border-purple-100 rounded-2xl animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-600 rounded-lg">
                <Sparkles size={16} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-purple-600 uppercase tracking-widest mb-1">Flight Insight for {to}</p>
                <div className="text-sm text-slate-700 whitespace-pre-line leading-relaxed italic">
                  {smartTips}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlightSearch;
