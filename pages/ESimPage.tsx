
import React from 'react';
import ESimSection from '../components/ESimSection';
import Services from '../components/Services';
import { Wifi, Globe, Zap, ShieldCheck } from 'lucide-react';

const ESimPage: React.FC = () => {
  return (
    <div className="pt-20">
      {/* eSIM Hero Header */}
      <section className="relative py-24 px-6 overflow-hidden star-bg">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-50 blur-[150px] rounded-full"></div>
        
        <div className="container mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-slate-200 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Global Connectivity
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tight">
            Stay Connected <br />
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">Anywhere on Earth.</span>
          </h1>
          
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-12">
            Skip the roaming fees and physical SIM cards. Lahoun eSIM provides instant high-speed data in over 190 countries with AI-powered plan recommendations.
          </p>
        </div>
      </section>

      {/* Main eSIM Search & Section */}
      <ESimSection />

      {/* Benefits Grid */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Zap className="text-emerald-600" />,
                title: "Instant Setup",
                desc: "Receive your QR code via email and activate in seconds. No waiting for shipping."
              },
              {
                icon: <Globe className="text-blue-600" />,
                title: "190+ Countries",
                desc: "One platform for global coverage. Switch plans as you cross borders seamlessly."
              },
              {
                icon: <ShieldCheck className="text-purple-600" />,
                title: "Secure & Private",
                desc: "Encrypted connections and no physical card to lose or have stolen."
              },
              {
                icon: <Wifi className="text-pink-600" />,
                title: "5G Ready",
                desc: "Access the fastest local networks available in your destination country."
              }
            ].map((benefit, i) => (
              <div key={i} className="p-8 glass border border-slate-200 rounded-[2rem] hover:border-emerald-500/30 transition-all">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Services />
    </div>
  );
};

export default ESimPage;
