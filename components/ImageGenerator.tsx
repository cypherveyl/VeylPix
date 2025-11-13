
import React, { useState } from 'react';
import type { ImageResult } from '../types';
import { Button } from './common/Button';
import { DownloadIcon } from './common/Icon';

interface ImageGeneratorProps {
  onGenerate: (prompt: string, filter: string) => void;
  generatedImage: ImageResult | null;
  quickFilters: Record<string, string>;
}

export const ImageGenerator: React.FC<ImageGeneratorProps> = ({ onGenerate, generatedImage, quickFilters }) => {
  const [prompt, setPrompt] = useState('');
  const [activeFilter, setActiveFilter] = useState('Cinematic');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt, quickFilters[activeFilter]);
    }
  };

  return (
    <div className="w-full flex flex-col items-center animate-fade-in">
      <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-gray-900/50 border border-gray-700 rounded-lg p-4 shadow-lg shadow-cyan-500/10">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="A lone astronaut discovering a glowing alien forest..."
          className="w-full h-24 bg-transparent border-b-2 border-gray-600 focus:border-cyan-400 focus:outline-none resize-none p-2 transition-colors duration-300 text-lg font-light"
        />
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-400 mb-2">Quick Filters</p>
          <div className="flex flex-wrap gap-2">
            {Object.keys(quickFilters).map((filterName) => (
              <button
                key={filterName}
                type="button"
                onClick={() => setActiveFilter(filterName)}
                className={`px-3 py-1 text-xs rounded-full border transition-all duration-200 ${
                  activeFilter === filterName
                    ? 'bg-cyan-400 text-black border-cyan-400 shadow-[0_0_8px_rgba(0,255,255,0.6)]'
                    : 'bg-gray-800 border-gray-600 hover:bg-gray-700 hover:border-cyan-500'
                }`}
              >
                {filterName}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6 flex justify-center">
            <Button type="submit" disabled={!prompt.trim()}>
                Generate Image
            </Button>
        </div>
      </form>

      {generatedImage && (
        <div className="mt-12 w-full max-w-2xl flex flex-col items-center animate-fade-in-slow">
            <h3 className="text-2xl font-thin tracking-widest text-cyan-400 mb-4">GENERATED VISION</h3>
            <div className="relative group bg-black p-1 border border-gray-700 rounded-lg shadow-lg shadow-yellow-400/20">
                <img
                    src={`data:${generatedImage.mimeType};base64,${generatedImage.base64}`}
                    alt="Generated content"
                    className="rounded-md max-w-full h-auto"
                />
                <a
                    href={`data:${generatedImage.mimeType};base64,${generatedImage.base64}`}
                    download="veylpix-generated.png"
                    className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm hover:bg-cyan-500 hover:text-black"
                    title="Download Image"
                >
                    <DownloadIcon className="w-6 h-6" />
                </a>
            </div>
        </div>
      )}
    </div>
  );
};
