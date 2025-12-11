import React from 'react';
import ConsultationForm from '../components/ConsultationForm';
import { Phone, Mail, Clock, ArrowRight } from 'lucide-react';

const ConsultationPage: React.FC = () => {
  return (
    <div className="min-h-screen py-12 pt-24 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-[fadeIn_0.8s_ease-out]">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            Expert Guidance
          </h1>
          <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            Safety isn't one-size-fits-all. Our specialists ensure you get the exact medical equipment for your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form Area */}
          <div className="lg:col-span-2 animate-[fadeInUp_0.8s_ease-out]">
            <ConsultationForm />
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-1 space-y-6 animate-[fadeInUp_1s_ease-out]">
            
            <div className="glass-panel rounded-2xl p-8 border-l-4 border-l-primary-500">
              <h3 className="text-xl font-display font-bold text-white mb-4">Why consult?</h3>
              <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                Medical equipment often requires precise sizing. A walker that is too high or a brace that fits poorly can cause more harm than good.
              </p>
              <div className="flex items-center text-primary-400 text-sm font-bold">
                Learn more <ArrowRight size={14} className="ml-2" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary-900/50 to-surface rounded-2xl p-8 border border-white/10 backdrop-blur-md">
              <h3 className="text-xl font-display font-bold text-white mb-6">Contact Support</h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mr-4 flex-shrink-0">
                    <Phone className="text-primary-400" size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Call Us</span>
                    <a href="tel:1-800-555-0199" className="text-lg font-bold text-white hover:text-primary-400 transition-colors">1-800-555-0199</a>
                  </div>
                </li>
                <li className="flex items-start">
                   <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mr-4 flex-shrink-0">
                    <Mail className="text-accent-400" size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Email Us</span>
                    <a href="mailto:support@alitaram.ca" className="text-white hover:text-accent-400 transition-colors">support@alitaram.ca</a>
                  </div>
                </li>
                <li className="flex items-start">
                   <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mr-4 flex-shrink-0">
                    <Clock className="text-gray-400" size={20} />
                  </div>
                  <div>
                    <span className="block text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Hours</span>
                    <span className="text-sm text-gray-300">Mon-Fri: 9am - 6pm EST</span>
                  </div>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationPage;