
import React from 'react';
import { Calendar, ChevronRight } from 'lucide-react';
import { ARTICLES } from '../constants';

const Articles: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Lahoun <span className="text-purple-600">Journal</span></h2>
          <button className="hidden md:flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">
            All Articles
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {ARTICLES.map((article) => (
            <div key={article.id} className="group cursor-pointer">
              <div className="aspect-[16/10] rounded-[2rem] overflow-hidden mb-6 relative">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                <div className="flex items-center gap-1">
                  <Calendar size={12} />
                  {article.date}
                </div>
                <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                <span className="text-purple-600">Travel Tech</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 leading-tight group-hover:text-purple-600 transition-colors text-slate-900">
                {article.title}
              </h3>
              
              <p className="text-slate-500 leading-relaxed text-sm mb-6">
                {article.excerpt}
              </p>
              
              <button className="text-sm font-bold flex items-center gap-2 group/btn">
                Read Story
                <span className="w-8 h-[2px] bg-purple-500 group-hover/btn:w-12 transition-all"></span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;
