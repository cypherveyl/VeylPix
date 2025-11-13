
import React from 'react';
import { VeylpixLogo } from './common/Icon';

export const Header: React.FC = () => {
  return (
    <header className="flex flex-col items-center text-center w-full">
      <div className="flex items-center">
        <VeylpixLogo className="h-10 sm:h-12 text-cyan-400" />
      </div>
      <p className="mt-2 text-sm sm:text-base font-thin text-gray-400 tracking-wider">
        Cinematic Visuals from Text and Photos
      </p>
    </header>
  );
};
