
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Wifi, CheckCircle, Search, Cpu } from 'lucide-react';
import { getESimRecommendation } from '../services/gemini';

const ESimSection: React.FC = () => {
  const navigate = useNavigate();
  const [country, setCountry] = useState('');
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!country) return;
    navigate(`/esim/results?country=${encodeURIComponent(country)}`);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6">
        <div className="glass rounded-[3rem] overflow-hidden border border-slate-200 grid grid-cols-1 lg:grid-cols-2">
          
          <div className="p-8 md:p-16 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-6">
              <Wifi size={12} />
              Connectivity Solution
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight text-slate-900">
              Instant Global <span className="text-purple-600">eSIM</span> Activation.
            </h2>
            <p className="text-slate-600 mb-10 text-lg">
              Never hunt for a local SIM again. Activate a high-speed data plan in seconds for over 190 countries, directly from your Lahoun dashboard.
            </p>
            
            <form onSubmit={handleSearch} className="flex gap-3 mb-8">
              <div className="flex-1 relative">
                <Globe size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Where are you heading?"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                />
              </div>
              <button 
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 rounded-2xl font-bold transition-all flex items-center gap-2 disabled:opacity-50"
                disabled={loading}
              >
                {loading ? 'Thinking...' : 'Check eSIM'}
              </button>
            </form>

            {recommendation && (
              <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl animate-in zoom-in-95 duration-300">
                <div className="flex items-center gap-2 text-purple-600 font-bold mb-2">
                  <Cpu size={16} />
                  AI Recommendation
                </div>
                <p className="text-sm text-slate-700 italic">{recommendation}</p>
              </div>
            )}

            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <CheckCircle size={16} className="text-emerald-500" />
                No physical SIM card required
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <CheckCircle size={16} className="text-emerald-500" />
                5G/LTE High-speed local networks
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <CheckCircle size={16} className="text-emerald-500" />
                Manage all devices in one place
              </div>
            </div>
          </div>

          <div className="relative min-h-[400px] bg-purple-50">
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
               {/* Decorative Element */}
               <div className="w-[150%] h-[150%] bg-gradient-to-tr from-purple-500/20 via-blue-500/10 to-transparent rounded-full blur-3xl"></div>
               <img 
                 src="https://picsum.photos/id/160/1000/1200" 
                 alt="Travel Connectivity" 
                 className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60"
               />
               <div className="relative glass p-10 rounded-[3rem] border border-slate-200 glow-purple animate-float">
                  <Wifi size={80} className="text-purple-600" />
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ESimSection;
