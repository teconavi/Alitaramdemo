import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import Button from '../components/Button';
import { ShieldCheck, Zap, Activity, Globe, ArrowRight, Play } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-500/20 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 animate-[fadeIn_1s_ease-out]">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-xs font-medium text-gray-300 tracking-wide uppercase">Canadian Medical Grade Standard</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-white mb-8 leading-[1.1] animate-[float_6s_ease-in-out_infinite]">
            Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Mobility & Care</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-12 leading-relaxed">
            Experience the next generation of rehabilitation technology. 
            We combine medical expertise with premium design to keep you moving forward.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button to="/products" variant="secondary" className="px-8 py-4 text-base" withArrow>
              Explore Catalog
            </Button>
            <Button to="/consultation" variant="primary" className="px-8 py-4 text-base">
              Book Consultation
            </Button>
          </div>

          {/* Floating UI Elements Decor */}
          <div className="absolute top-1/2 left-10 hidden xl:block glass-panel p-4 rounded-2xl animate-float" style={{ animationDelay: '1s' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                <Activity size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400">Recovery Rate</p>
                <p className="text-sm font-bold text-white">+85% Improved</p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-20 right-10 hidden xl:block glass-panel p-4 rounded-2xl animate-float" style={{ animationDelay: '2.5s' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400">Safety Rating</p>
                <p className="text-sm font-bold text-white">ISO Certified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid - Webflow Style Cards */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Smart Consultation", 
                desc: "AI-driven assessment paired with human experts.",
                icon: Zap,
                gradient: "from-yellow-400/20 to-orange-500/20",
                textGradient: "from-yellow-400 to-orange-500"
              },
              { 
                title: "Global Standards", 
                desc: "Sourced from top medical manufacturers worldwide.",
                icon: Globe,
                gradient: "from-blue-400/20 to-cyan-500/20",
                textGradient: "from-blue-400 to-cyan-500"
              },
              { 
                title: "Funding Assistance", 
                desc: "Direct integration with insurance providers.",
                icon: ShieldCheck,
                gradient: "from-purple-400/20 to-pink-500/20",
                textGradient: "from-purple-400 to-pink-500"
              }
            ].map((feature, i) => (
              <div key={i} className="group glass-panel rounded-3xl p-8 hover:bg-white/5 transition-all duration-500 relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.gradient} blur-[40px] rounded-full group-hover:scale-150 transition-transform duration-700`}></div>
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`text-transparent bg-clip-text bg-gradient-to-br ${feature.textGradient}`} size={28} />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories - Horizontal Scroll or Grid */}
      <section className="py-24 bg-gradient-to-b from-transparent to-[#050b1d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Curated Collections</h2>
              <p className="text-gray-400">Designed for every stage of mobility.</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center text-primary-400 hover:text-white transition-colors">
              View All <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat, i) => (
              <Link 
                key={cat.id} 
                to={`/products/${cat.id}`}
                className={`group relative rounded-3xl overflow-hidden aspect-[4/5] glass-card-hover ${i === 0 ? 'md:col-span-2 md:aspect-[2/1]' : ''}`}
              >
                <img 
                  src={cat.imageUrl} 
                  alt={cat.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-accent-400 text-sm font-bold uppercase tracking-wider mb-2">Collection 0{i+1}</p>
                      <h3 className="text-3xl font-display font-bold text-white mb-2">{cat.name}</h3>
                      <p className="text-gray-400 line-clamp-2 max-w-sm">{cat.description}</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - The "Finder" */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-600/10"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8">
            Unsure where to start?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Our AI-powered Product Finder analyzes your needs to recommend the perfect medical equipment in seconds.
          </p>
          <div className="relative inline-block group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 blur-xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
            <Button to="/product-finder" className="relative bg-white text-black px-10 py-5 text-lg hover:bg-gray-100 border-none">
              Launch Product Finder
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;