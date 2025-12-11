import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowRight, Github, Twitter, Instagram } from 'lucide-react';
import Button from './Button';
import { CATEGORIES } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      
      {/* Floating Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 pointer-events-none">
        <header 
          className={`pointer-events-auto w-full max-w-7xl rounded-2xl transition-all duration-300 border ${
            scrolled 
              ? 'bg-[#030712]/80 backdrop-blur-xl border-white/10 shadow-lg shadow-black/20 py-3' 
              : 'bg-transparent border-transparent py-4'
          }`}
        >
          <div className="px-6 flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-lg shadow-[0_0_15px_rgba(139,92,246,0.5)] group-hover:shadow-[0_0_25px_rgba(139,92,246,0.8)] transition-shadow">
                A
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">AliTaram</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/5 rounded-full px-2 py-1 border border-white/5 backdrop-blur-sm">
              {[
                { label: 'Home', path: '/' },
                { label: 'Products', path: '/products' },
                { label: 'Finder', path: '/product-finder' },
                { label: 'Consultation', path: '/consultation' }
              ].map(link => (
                <Link 
                  key={link.path}
                  to={link.path} 
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    location.pathname === link.path 
                      ? 'bg-white/10 text-white shadow-sm' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <a href="tel:1-800-555-0199" className="text-sm font-medium text-gray-400 hover:text-primary-400 transition-colors">
                1-800-555-0199
              </a>
              <Button to="/consultation" variant="secondary" className="py-2 px-5 text-xs">
                Book Now
              </Button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-300 hover:text-white"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-[#030712] transition-transform duration-300 lg:hidden pt-32 px-6 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <nav className="flex flex-col gap-6 text-2xl font-display font-medium text-gray-300">
          <Link to="/" className="hover:text-primary-400">Home</Link>
          <Link to="/products" className="hover:text-primary-400">Products</Link>
          <Link to="/product-finder" className="hover:text-primary-400">Finder</Link>
          <Link to="/consultation" className="hover:text-primary-400">Consultation</Link>
          <div className="h-px bg-gray-800 my-4"></div>
          <Button to="/consultation" variant="primary" fullWidth>Book Consultation</Button>
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-grow pt-32">
        {children}
      </main>

      {/* Modern Footer */}
      <footer className="relative mt-20 border-t border-white/5 bg-[#050b1d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            <div className="space-y-6">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white font-bold">A</div>
                <span className="font-display font-bold text-xl text-white">AliTaram</span>
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed">
                Redefining mobility with cutting-edge rehabilitation technology. 
                Experience freedom through design.
              </p>
              <div className="flex gap-4">
                {[Twitter, Instagram, Github].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold text-white mb-6">Explore</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link to="/products" className="hover:text-primary-400 transition-colors">Catalog</Link></li>
                <li><Link to="/product-finder" className="hover:text-primary-400 transition-colors">AI Finder</Link></li>
                <li><Link to="/consultation" className="hover:text-primary-400 transition-colors">Process</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-white mb-6">Products</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                {CATEGORIES.slice(0,4).map(c => (
                  <li key={c.id}><Link to={`/products/${c.id}`} className="hover:text-primary-400 transition-colors">{c.name}</Link></li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h4 className="font-display font-bold text-white mb-2">Need assistance?</h4>
              <p className="text-gray-400 text-sm mb-4">Our specialists are ready to help you navigate your options.</p>
              <a href="tel:1-800-555-0199" className="block w-full py-3 text-center rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-colors">
                1-800-555-0199
              </a>
            </div>

          </div>
          
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
            <p>&copy; 2024 AliTaram Health. Made for the future.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;