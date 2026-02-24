
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Globe, Wifi, Zap, ShieldCheck, ChevronRight, Filter, Signal, Sparkles } from 'lucide-react';
import { getESimRecommendation } from '../services/gemini';

const ESimResultsPage: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const country = searchParams.get('country') || 'Global';
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRec = async () => {
      setLoading(true);
      const rec = await getESimRecommendation(country);
      setRecommendation(rec);
      setLoading(false);
    };
    fetchRec();
  }, [country]);

  const plans = [
    { id: 1, name: 'Lahoun Lite', data: '1GB', validity: '7 Days', price: '$4.50', network: '5G/LTE' },
    { id: 2, name: 'Lahoun Pro', data: '5GB', validity: '30 Days', price: '$12.00', network: '5G/LTE' },
    { id: 3, name: 'Lahoun Unlimited', data: 'Unlimited', validity: '30 Days', price: '$25.00', network: '5G' },
    { id: 4, name: 'Lahoun Explorer', data: '10GB', validity: '15 Days', price: '$18.50', network: '5G/LTE' },
  ];

  return (
    <div className="pt-24 pb-12 min-h-screen bg-slate-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-3xl md:text-5xl font-black mb-2 text-slate-900">
              eSIM Plans for <span className="text-emerald-600">{country}</span>
            </h1>
            <p className="text-slate-500">Instant activation. No roaming fees. Pure speed.</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 glass border border-slate-200 rounded-xl font-bold hover:bg-slate-100 transition-all text-slate-900">
            <Filter size={18} />
            Filter Plans
          </button>
        </div>

        {/* AI Insight */}
        {recommendation && (
          <div className="mb-12 p-6 bg-emerald-50 border border-emerald-100 rounded-[2rem] animate-in fade-in slide-in-from-bottom duration-500">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-emerald-600 rounded-2xl">
                <Sparkles size={20} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">Smart Insight for {country}</p>
                <p className="text-slate-700 italic leading-relaxed">{recommendation}</p>
              </div>
            </div>
          </div>
        )}

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan) => (
            <div key={plan.id} className="group glass rounded-[2.5rem] p-8 border border-slate-200 hover:border-emerald-500/30 transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                    <Signal size={24} />
                  </div>
                  {plan.data === 'Unlimited' && (
                    <span className="px-3 py-1 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                      Best Value
                    </span>
                  )}
                </div>
                
                <h3 className="text-2xl font-bold mb-2 text-slate-900">{plan.name}</h3>
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
                  <Globe size={14} />
                  {country} Coverage
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Data</span>
                    <span className="font-bold text-slate-900">{plan.data}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Validity</span>
                    <span className="font-bold text-slate-900">{plan.validity}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Network</span>
                    <span className="font-bold text-emerald-600">{plan.network}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-black text-slate-900">{plan.price}</span>
                  <span className="text-slate-400 text-xs">One-time</span>
                </div>
                <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold transition-all transform hover:scale-105 active:scale-95">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Help Section */}
        <div className="mt-24 p-12 glass rounded-[3rem] border border-slate-200 flex flex-col md:flex-row items-center gap-12">
          <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 shrink-0">
            <Zap size={48} />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4 text-slate-900">How it works?</h3>
            <p className="text-slate-500 leading-relaxed">
              After purchase, you'll receive a QR code via email. Scan it with your phone's camera to instantly install the eSIM. Your data plan will activate as soon as you connect to a supported network in {country}.
            </p>
          </div>
          <button className="shrink-0 px-8 py-4 glass border border-slate-200 rounded-2xl font-bold hover:bg-slate-100 transition-all text-slate-900">
            View Installation Guide
          </button>
        </div>
      </div>
    </div>
  );
};

export default ESimResultsPage;
