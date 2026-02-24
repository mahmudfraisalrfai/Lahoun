
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, User, ShoppingBag } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass shadow-lg' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center glow-purple">
            <span className="text-white font-bold text-xl">L</span>
          </div>
          <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-purple-600 bg-clip-text text-transparent">
            LAHOUN
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium hover:text-purple-400 transition-colors">Hotels</Link>
          <Link to="/flights" className="text-sm font-medium hover:text-purple-400 transition-colors">Flights</Link>
          <Link to="/esim" className="text-sm font-medium hover:text-purple-400 transition-colors">eSIM</Link>
          <a href="#" className="text-sm font-medium hover:text-purple-400 transition-colors">Guides</a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ShoppingBag size={20} />
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-full font-bold text-sm hover:bg-slate-800 transition-all transform hover:scale-105">
            <User size={18} />
            Sign In
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Hotels</Link>
          <Link to="/flights" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Flights</Link>
          <Link to="/esim" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">eSIM</Link>
          <a href="#" className="text-lg font-medium">Guides</a>
          <hr className="border-slate-200" />
          <button className="w-full py-3 bg-purple-600 text-white rounded-xl font-bold">Sign In</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
