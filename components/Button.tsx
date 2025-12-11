import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  to?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  disabled?: boolean;
  withArrow?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  to, 
  onClick, 
  className = '', 
  type = 'button',
  fullWidth = false,
  disabled = false,
  withArrow = false
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-6 py-3 text-sm font-bold tracking-wide rounded-full transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden";
  
  const variants = {
    primary: "text-white bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:shadow-[0_0_30px_rgba(56,189,248,0.5)]",
    secondary: "text-gray-900 bg-primary-400 hover:bg-primary-300 shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] border border-transparent",
    outline: "text-gray-300 border border-white/20 hover:border-primary-400 hover:text-white bg-transparent",
    ghost: "text-gray-400 hover:text-white hover:bg-white/5"
  };

  const widthClass = fullWidth ? "w-full" : "";
  const combinedClasses = `${baseStyles} ${variants[variant]} ${widthClass} ${className}`;

  const content = (
    <>
      <span className="relative z-10 flex items-center">
        {children}
        {withArrow && <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />}
      </span>
      {/* Shine effect for primary/secondary */}
      {(variant === 'primary' || variant === 'secondary') && (
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent z-0"></div>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button 
      type={type} 
      className={combinedClasses} 
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
};

export default Button;