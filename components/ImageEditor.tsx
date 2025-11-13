
import React, { useState, useRef } from 'react';
import type { ImageResult } from '../types';
import { Button } from './common/Button';
import { UploadIcon, DownloadIcon } from './common/Icon';

interface ImageEditorProps {
  onEdit: (file: File, prompt: string, filter: string) => void;
  originalImage: ImageResult | null;
  editedImage: ImageResult | null;
  quickFilters: Record<string, string>;
}

export const ImageEditor: React.FC<ImageEditorProps> = ({ onEdit, originalImage, editedImage, quickFilters }) => {
  const [prompt, setPrompt] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('None');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFile && prompt.trim()) {
      onEdit(selectedFile, prompt, quickFilters[activeFilter]);
    }
  };

  return (
    <div className="w-full flex flex-col items-center animate-fade-in">
      <div className="w-full max-w-4xl bg-gray-900/50 border border-gray-700 rounded-lg p-4 shadow-lg shadow-cyan-500/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-600 rounded-lg cursor-pointer hover:border-cyan-400 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/png, image/jpeg, image/webp"
            />
            {previewUrl ? (
              <img src={previewUrl} alt="Preview" className="max-h-64 rounded-md" />
            ) : (
              <div className="text-center text-gray-400">
                <UploadIcon className="w-12 h-12 mx-auto mb-2" />
                <p>Click to upload an image</p>
                <p className="text-xs">PNG, JPG, WEBP</p>
              </div>
            )}
          </div>
          <form onSubmit={handleSubmit}>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Add a retro filter and a glowing moon..."
              className="w-full h-28 bg-transparent border-b-2 border-gray-600 focus:border-cyan-400 focus:outline-none resize-none p-2 transition-colors duration-300 text-lg font-light"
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
              <Button type="submit" disabled={!prompt.trim() || !selectedFile}>
                Edit Image
              </Button>
            </div>
          </form>
        </div>
      </div>
      
      {(originalImage && editedImage) && (
        <div className="mt-12 w-full max-w-5xl flex flex-col items-center animate-fade-in-slow">
            <h3 className="text-2xl font-thin tracking-widest text-cyan-400 mb-4">REALITY REBUILT</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full">
                <div className="flex flex-col items-center">
                    <h4 className="text-lg font-light text-gray-400 mb-2">Original</h4>
                    <img src={`data:${originalImage.mimeType};base64,${originalImage.base64}`} alt="Original" className="rounded-lg border border-gray-700 w-full" />
                </div>
                 <div className="flex flex-col items-center">
                    <h4 className="text-lg font-light text-gray-400 mb-2">Edited</h4>
                    <div className="relative group w-full">
                        <img src={`data:${editedImage.mimeType};base64,${editedImage.base64}`} alt="Edited" className="rounded-lg border border-yellow-400/50 w-full" />
                        <a
                            href={`data:${editedImage.mimeType};base64,${editedImage.base64}`}
                            download="veylpix-edited.png"
                            className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm hover:bg-cyan-500 hover:text-black"
                            title="Download Image"
                        >
                            <DownloadIcon className="w-6 h-6" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};
