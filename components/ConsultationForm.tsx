import React, { useState } from 'react';
import { ConsultationFormData } from '../types';
import { PROVINCES } from '../constants';
import Button from './Button';
import { Check, ChevronRight, ChevronLeft } from 'lucide-react';

interface ConsultationFormProps {
  initialProductOfInterest?: string;
  onComplete?: () => void;
}

const ConsultationForm: React.FC<ConsultationFormProps> = ({ initialProductOfInterest, onComplete }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState<ConsultationFormData>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    city: '',
    province: '',
    ageRange: '',
    condition: '',
    mobilityLevel: '',
    usageContext: [],
    height: '',
    weight: '',
    notes: '',
    referringProduct: initialProductOfInterest || ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setFormData(prev => {
      const currentContext = prev.usageContext || [];
      if (checked) {
        return { ...prev, usageContext: [...currentContext, value] };
      } else {
        return { ...prev, usageContext: currentContext.filter(item => item !== value) };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    } else {
      setIsSubmitting(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSubmitting(false);
      setIsSuccess(true);
      if (onComplete) onComplete();
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const inputClasses = "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-gray-500 transition-all outline-none";
  const labelClasses = "block text-sm font-medium text-gray-300 mb-2";

  if (isSuccess) {
    return (
      <div className="glass-panel rounded-2xl p-10 text-center border border-green-500/30 bg-green-900/10">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-[bounce_1s]">
          <Check className="text-green-400" size={40} />
        </div>
        <h3 className="text-3xl font-display font-bold text-white mb-4">Request Received</h3>
        <p className="text-gray-300 mb-8 max-w-lg mx-auto text-lg">
          Thank you, {formData.firstName}. Our specialists will review your details and call <strong className="text-white">{formData.phone}</strong> within 24 hours.
        </p>
        <div className="bg-black/20 p-6 rounded-xl border border-white/5 inline-block text-left w-full max-w-md">
          <h4 className="font-bold text-primary-400 mb-4 uppercase text-xs tracking-wider">Next Steps</h4>
          <ol className="list-decimal list-inside text-sm text-gray-400 space-y-3">
            <li>Verify availability & funding options.</li>
            <li>Confirm sizing requirements.</li>
            <li>Schedule delivery or pickup.</li>
          </ol>
        </div>
        <div className="mt-10">
          <Button to="/" variant="primary">Return to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
      {/* Progress Bar */}
      <div className="bg-black/20 px-6 py-6 border-b border-white/5">
        <div className="flex items-center justify-between text-sm font-medium text-gray-500 mb-4">
          <span className={step >= 1 ? "text-primary-400 font-bold" : ""}>01 Contact</span>
          <ChevronRight size={14} className="opacity-30" />
          <span className={step >= 2 ? "text-primary-400 font-bold" : ""}>02 Profile</span>
          <ChevronRight size={14} className="opacity-30" />
          <span className={step >= 3 ? "text-primary-400 font-bold" : ""}>03 Details</span>
        </div>
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-500 ease-out relative" 
            style={{ width: `${(step / 3) * 100}%` }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/50 blur-[5px]"></div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 md:p-10">
        
        {step === 1 && (
          <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
            <div>
              <h3 className="text-2xl font-display font-bold text-white">Contact Information</h3>
              <p className="text-gray-400 mt-1">Where can we reach you?</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClasses}>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="John"
                />
              </div>
              <div>
                <label className={labelClasses}>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="Doe"
                />
              </div>
              <div>
                <label className={labelClasses}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="555-123-4567"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>
              <div>
                <label className={labelClasses}>Email (Optional)</label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>
              <div>
                <label className={labelClasses}>City</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>
              <div>
                <label className={labelClasses}>Province</label>
                <select
                  name="province"
                  required
                  value={formData.province}
                  onChange={handleChange}
                  className={`${inputClasses} appearance-none`}
                >
                  <option value="" className="bg-gray-900 text-gray-400">Select Province</option>
                  {PROVINCES.map(p => (
                    <option key={p} value={p} className="bg-gray-900">{p}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
            <div>
              <h3 className="text-2xl font-display font-bold text-white">User Profile</h3>
              <p className="text-gray-400 mt-1">Tell us about who needs this product.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClasses}>Age Range</label>
                <select
                  name="ageRange"
                  value={formData.ageRange}
                  onChange={handleChange}
                  className={inputClasses}
                >
                  <option value="" className="bg-gray-900">Select Range</option>
                  <option value="under_18" className="bg-gray-900">Under 18</option>
                  <option value="18_40" className="bg-gray-900">18 - 40</option>
                  <option value="41_64" className="bg-gray-900">41 - 64</option>
                  <option value="65_plus" className="bg-gray-900">65+</option>
                </select>
              </div>

              <div>
                <label className={labelClasses}>Mobility Level</label>
                <select
                  name="mobilityLevel"
                  value={formData.mobilityLevel}
                  onChange={handleChange}
                  className={inputClasses}
                >
                  <option value="" className="bg-gray-900">Select Level</option>
                  <option value="independent" className="bg-gray-900">Walks Independently</option>
                  <option value="cane" className="bg-gray-900">Uses Cane</option>
                  <option value="walker" className="bg-gray-900">Uses Walker</option>
                  <option value="wheelchair" className="bg-gray-900">Wheelchair User</option>
                  <option value="bedbound" className="bg-gray-900">Mostly Bedbound</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className={labelClasses}>Primary Condition</label>
                <input
                  type="text"
                  name="condition"
                  placeholder="e.g. Post-Surgery, Arthritis"
                  value={formData.condition}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
            <div>
              <h3 className="text-2xl font-display font-bold text-white">Specifics</h3>
              <p className="text-gray-400 mt-1">Context helps us ensure safety.</p>
            </div>
            
            {initialProductOfInterest && (
              <div className="bg-primary-500/10 p-4 rounded-xl border border-primary-500/20 mb-4 flex items-center">
                <div className="w-2 h-2 rounded-full bg-primary-400 mr-3 animate-pulse"></div>
                <span className="text-sm text-primary-200">Interested in: <strong className="text-white ml-1">{initialProductOfInterest}</strong></span>
              </div>
            )}

            <div>
              <label className={labelClasses}>Usage Environment</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Home (Indoor)', 'Outdoors', 'Travel', 'Bathroom', 'Care Facility'].map((ctx) => (
                  <label key={ctx} className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-all ${formData.usageContext.includes(ctx) ? 'bg-primary-500/20 border-primary-500/50' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}>
                    <input 
                      type="checkbox" 
                      name="usageContext"
                      value={ctx}
                      checked={formData.usageContext.includes(ctx)}
                      onChange={handleCheckboxChange}
                      className="form-checkbox h-4 w-4 text-primary-500 rounded border-gray-500 bg-gray-800 focus:ring-offset-gray-900"
                    />
                    <span className="text-sm text-gray-300">{ctx}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClasses}>Approx Height</label>
                <input
                  type="text"
                  name="height"
                  placeholder="e.g. 5'8"
                  value={formData.height}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>
              <div>
                <label className={labelClasses}>Approx Weight</label>
                <input
                  type="text"
                  name="weight"
                  placeholder="e.g. 160 lbs"
                  value={formData.weight}
                  onChange={handleChange}
                  className={inputClasses}
                />
              </div>
            </div>

            <div>
              <label className={labelClasses}>Notes</label>
              <textarea
                name="notes"
                rows={3}
                placeholder="Any specific concerns?"
                value={formData.notes}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="mt-10 flex justify-between pt-6 border-t border-white/5">
          {step > 1 ? (
            <Button variant="outline" onClick={handleBack} disabled={isSubmitting}>
              <ChevronLeft size={16} className="mr-1" /> Back
            </Button>
          ) : (
            <div></div> 
          )}
          
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? 'Processing...' : step === 3 ? 'Submit Request' : 'Next Step'}
            {!isSubmitting && step < 3 && <ChevronRight size={16} className="ml-1" />}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ConsultationForm;