
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ children, ...props }) => {
  return (
    <button
      {...props}
      className="relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-medium text-cyan-300 transition duration-300 ease-out border-2 border-cyan-500 rounded-full shadow-md group disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <span className="absolute inset-0 w-full h-full bg-transparent"></span>
      <span className="absolute bottom-0 right-0 w-full h-12 -mb-1 -mr-1 transition-all duration-200 ease-linear-out-of-bounds text-white rounded-full bg-cyan-600 group-hover:w-full group-hover:h-full group-hover:mr-0 group-hover:mb-0"></span>
      <span className="relative w-full text-left transition-colors duration-200 ease-in-out group-hover:text-black">
        {children}
      </span>
    </button>
  );
};
