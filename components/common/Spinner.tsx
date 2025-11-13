
import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div className="relative w-24 h-24">
      <div className="absolute inset-0 border-4 border-t-4 border-gray-800 border-t-cyan-400 rounded-full animate-spin"></div>
      <div className="absolute inset-2 border-4 border-t-4 border-gray-800 border-t-yellow-400 rounded-full animate-spin-reverse" style={{animationDuration: '1.5s'}}></div>
    </div>
  );
};

// Add keyframes for the reverse spin if they are not in your global CSS
const style = document.createElement('style');
style.innerHTML = `
  @keyframes spin-reverse {
    from {
      transform: rotate(360deg);
    }
    to {
      transform: rotate(0deg);
    }
  }
  .animate-spin-reverse {
    animation: spin-reverse 1s linear infinite;
  }
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fade-in 0.5s ease-out forwards;
  }
  @keyframes fade-in-slow {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in-slow {
    animation: fade-in-slow 0.8s ease-out forwards;
  }
`;
document.head.appendChild(style);
