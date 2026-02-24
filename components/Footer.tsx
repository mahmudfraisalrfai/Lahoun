
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-24 pb-12 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">L</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">LAHOUN</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Designing the future of travel with AI-driven experiences and seamless global connectivity.
            </p>
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-purple-600/20 hover:text-purple-600 transition-all text-slate-900">
                <Twitter size={18} />
              </button>
              <button className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-purple-600/20 hover:text-purple-600 transition-all text-slate-900">
                <Instagram size={18} />
              </button>
              <button className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-purple-600/20 hover:text-purple-600 transition-all text-slate-900">
                <Facebook size={18} />
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-slate-900">Company</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-purple-600 transition-colors">About Lahoun</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Press Kit</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-slate-900">Services</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-purple-600 transition-colors">Hotel Booking</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">eSIM Global</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Travel API</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Concierge</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-slate-900">Join our Odyssey</h4>
            <p className="text-sm text-slate-500 mb-6 leading-relaxed">
              Get exclusive travel deals and AI-powered insights delivered to your inbox.
            </p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-purple-600 p-2 rounded-lg hover:bg-purple-700 transition-all text-white">
                <Mail size={16} />
              </button>
            </div>
          </div>

        </div>

        <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-slate-400">
            &copy; 2024 Lahoun Travel Technologies Inc. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-slate-400">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
