
import React from 'react';
import { Sparkles, Zap, CreditCard, Headphones } from 'lucide-react';
import { WHY_LAHOUN } from '../constants';

const IconMap: Record<string, React.ReactNode> = {
  sparkles: <Sparkles className="text-purple-600" />,
  zap: <Zap className="text-purple-600" />,
  'credit-card': <CreditCard className="text-purple-600" />,
  headphones: <Headphones className="text-purple-600" />
};

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Why Lahoun?</h2>
          <p className="text-slate-600 max-w-xl mx-auto">We combine cutting-edge technology with premium travel services to create unforgettable journeys.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_LAHOUN.map((item) => (
            <div key={item.id} className="group glass p-8 rounded-3xl border border-slate-200 hover:border-purple-500/50 transition-all duration-500 hover:translate-y--2">
              <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600/20 group-hover:scale-110 transition-all">
                {IconMap[item.icon]}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
