import React from 'react';
import Button from '../components/Button';
import { Home } from 'lucide-react';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 relative">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
         <div className="w-96 h-96 bg-primary-900 rounded-full blur-[100px] animate-pulse-slow"></div>
      </div>
      
      <h1 className="text-9xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-transparent leading-none">404</h1>
      <h2 className="text-3xl font-display font-bold text-white mt-4">Page Lost in Space</h2>
      <p className="text-gray-400 mt-4 mb-10 text-center max-w-md">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Button to="/" variant="secondary" withArrow>
        Return Base
      </Button>
    </div>
  );
};

export default NotFoundPage;