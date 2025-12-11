import React, { useState } from 'react';
import Button from '../components/Button';
import { CATEGORIES } from '../constants';
import { ChevronRight, RefreshCw, CheckCircle2, Search, ArrowRight } from 'lucide-react';

const ProductFinderPage: React.FC = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const questions = [
    {
      id: 'who',
      text: "Who needs assistance?",
      options: [
        { label: "Myself", value: "self", desc: "For my daily independence." },
        { label: "Parent / Senior", value: "parent", desc: "Safety for a loved one." },
        { label: "Patient", value: "patient", desc: "I am a healthcare professional." },
      ]
    },
    {
      id: 'need',
      text: "Primary challenge?",
      options: [
        { label: "Walking & Balance", value: "mobility", desc: "Stability is the main concern." },
        { label: "Surgery Recovery", value: "recovery", desc: "Post-op healing support." },
        { label: "Bathroom Safety", value: "bathroom", desc: "Slips or standing difficulty." },
        { label: "Leg Swelling", value: "circulation", desc: "Edema or venous issues." },
      ]
    },
    {
      id: 'location',
      text: "Primary environment?",
      options: [
        { label: "Indoors", value: "indoor", desc: "Home navigation." },
        { label: "Outdoors", value: "outdoor", desc: "Errands and walks." },
        { label: "Hybrid", value: "both", desc: "Versatile use needed." },
      ]
    }
  ];

  const handleSelect = (value: string) => {
    setAnswers({ ...answers, [questions[step].id]: value });
    setStep(step + 1);
  };

  const getRecommendation = () => {
    const need = answers['need'];
    if (need === 'mobility') return CATEGORIES.find(c => c.id === 'mobility');
    if (need === 'recovery') return CATEGORIES.find(c => c.id === 'supports');
    if (need === 'bathroom') return CATEGORIES.find(c => c.id === 'bathroom');
    if (need === 'circulation') return CATEGORIES.find(c => c.id === 'compression');
    return CATEGORIES[0];
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
  };

  const currentQuestion = questions[step];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary-900/30 to-accent-900/30 rounded-full blur-[120px] animate-pulse-slow"></div>

      <div className="max-w-2xl w-full relative z-10">
        <div className="glass-panel rounded-3xl p-8 md:p-12 animate-[float_6s_ease-in-out_infinite] shadow-2xl shadow-black/50 border border-white/10">
          
          <div className="text-center mb-10">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/10">
              <Search className="text-primary-400" size={24} />
            </div>
            <h2 className="text-3xl font-display font-bold text-white mb-2">AI Product Finder</h2>
            <p className="text-gray-400 text-sm tracking-wide uppercase font-medium">
              {step < questions.length ? `Question ${step + 1} / ${questions.length}` : 'Analysis Complete'}
            </p>
          </div>

          {step < questions.length ? (
            <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
               {/* Progress Bar */}
               <div className="w-full bg-white/5 rounded-full h-1 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-primary-400 to-accent-400 h-full rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(14,165,233,0.5)]" 
                    style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                  ></div>
               </div>
               
               <h3 className="text-4xl font-display font-bold text-white text-center leading-tight">{currentQuestion.text}</h3>
               
               <div className="grid gap-4">
                 {currentQuestion.options.map((opt) => (
                   <button
                     key={opt.value}
                     onClick={() => handleSelect(opt.value)}
                     className="w-full flex items-center justify-between p-6 text-left border border-white/5 bg-white/5 rounded-xl hover:bg-white/10 hover:border-primary-500/50 hover:shadow-[0_0_20px_rgba(14,165,233,0.1)] transition-all duration-300 group"
                   >
                     <div>
                       <span className="block font-bold text-white text-lg group-hover:text-primary-400 transition-colors">{opt.label}</span>
                       <span className="block text-sm text-gray-500 mt-1">{opt.desc}</span>
                     </div>
                     <div className="w-10 h-10 rounded-full bg-black/20 group-hover:bg-primary-500 group-hover:text-white flex items-center justify-center transition-all text-gray-500">
                       <ArrowRight size={20} />
                     </div>
                   </button>
                 ))}
               </div>
            </div>
          ) : (
            <div className="text-center space-y-8 animate-[fadeInUp_0.5s_ease-out]">
              <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(34,197,94,0.3)] animate-[bounce_1s]">
                <CheckCircle2 size={48} className="text-green-400" />
              </div>
              
              <div>
                <h3 className="text-3xl font-display font-bold text-white mb-2">Match Found</h3>
                <p className="text-gray-400">Based on your needs, we recommend:</p>
              </div>
              
              {getRecommendation() && (
                <div className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
                   <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                   <div className="h-48 bg-black/20 overflow-hidden relative">
                      <img 
                          src={getRecommendation()?.imageUrl} 
                          alt="Recommended category" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                      />
                   </div>
                   <div className="p-8 relative z-10">
                      <h4 className="text-2xl font-display font-bold text-white mb-2">{getRecommendation()?.name}</h4>
                      <p className="text-gray-400 text-sm mb-6">{getRecommendation()?.description}</p>
                      <Button to={`/products/${getRecommendation()?.id}`} variant="primary" fullWidth>
                        View Collection
                      </Button>
                   </div>
                </div>
              )}

              <button 
                onClick={reset}
                className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-wider"
              >
                <RefreshCw size={14} className="mr-2" /> Start Over
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductFinderPage;