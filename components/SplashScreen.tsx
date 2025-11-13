import React from 'react';
import { AnimatedVeylpixLogo } from './common/Icon';

export const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-black flex justify-center items-center z-50">
      <AnimatedVeylpixLogo className="w-64 text-cyan-400" />
    </div>
  );
};
