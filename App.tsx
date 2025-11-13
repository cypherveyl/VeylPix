
import React, { useState, useEffect, useCallback } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { ImageGenerator } from './components/ImageGenerator';
import { ImageEditor } from './components/ImageEditor';
import { Spinner } from './components/common/Spinner';
import { LOADING_MESSAGES, QUICK_FILTERS } from './constants';
import { fileToBase64, generateImage, editImage } from './services/geminiService';
import type { ImageResult } from './types';

enum Mode {
  Generate,
  Edit,
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [mode, setMode] = useState<Mode>(Mode.Generate);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  
  const [generatedImage, setGeneratedImage] = useState<ImageResult | null>(null);
  const [originalImageForEdit, setOriginalImageForEdit] = useState<ImageResult | null>(null);
  const [editedImage, setEditedImage] = useState<ImageResult | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const selectRandomLoadingMessage = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * LOADING_MESSAGES.length);
    setLoadingMessage(LOADING_MESSAGES[randomIndex]);
  }, []);

  const handleGenerate = useCallback(async (prompt: string, filter: string) => {
    setIsLoading(true);
    selectRandomLoadingMessage();
    setGeneratedImage(null);
    try {
      const enhancedPrompt = `${prompt}, ${filter}, 8k render, volumetric lighting, realistic skin, detailed textures`;
      const result = await generateImage(enhancedPrompt);
      if (result) {
        setGeneratedImage(result);
      }
    } catch (error) {
      console.error("Image generation failed:", error);
      alert("Error: Could not generate image. Check the console for details.");
    } finally {
      setIsLoading(false);
    }
  }, [selectRandomLoadingMessage]);

  const handleEdit = useCallback(async (imageFile: File, prompt: string, filter: string) => {
    setIsLoading(true);
    selectRandomLoadingMessage();
    setEditedImage(null);
    try {
      const base64Data = await fileToBase64(imageFile);
      const mimeType = imageFile.type;
      setOriginalImageForEdit({ base64: base64Data, mimeType });

      const enhancedPrompt = filter ? `${prompt}, ${filter}` : prompt;
      const result = await editImage(base64Data, mimeType, enhancedPrompt);
      if (result) {
        setEditedImage(result);
      }
    } catch (error) {
      console.error("Image editing failed:", error);
      alert("Error: Could not edit image. Check the console for details.");
    } finally {
      setIsLoading(false);
    }
  }, [selectRandomLoadingMessage]);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div className="min-h-screen bg-black text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex flex-col justify-center items-center z-50 backdrop-blur-sm">
          <Spinner />
          <p className="mt-4 text-cyan-400 font-thin tracking-widest animate-pulse">{loadingMessage}</p>
        </div>
      )}

      <Header />
      
      <main className="w-full max-w-6xl mt-8 flex flex-col items-center">
        <div className="flex space-x-2 sm:space-x-4 p-1 bg-gray-900 rounded-full border border-gray-700 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
          <button
            onClick={() => { setMode(Mode.Generate); setGeneratedImage(null); }}
            className={`px-4 sm:px-6 py-2 rounded-full text-sm sm:text-base font-medium transition-all duration-300 focus:outline-none ${mode === Mode.Generate ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(0,255,255,0.7)]' : 'bg-transparent text-gray-400 hover:text-white'}`}
          >
            Generate
          </button>
          <button
            onClick={() => { setMode(Mode.Edit); setOriginalImageForEdit(null); setEditedImage(null); }}
            className={`px-4 sm:px-6 py-2 rounded-full text-sm sm:text-base font-medium transition-all duration-300 focus:outline-none ${mode === Mode.Edit ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(0,255,255,0.7)]' : 'bg-transparent text-gray-400 hover:text-white'}`}
          >
            Edit
          </button>
        </div>

        <div className="w-full mt-8">
          {mode === Mode.Generate ? (
            <ImageGenerator onGenerate={handleGenerate} generatedImage={generatedImage} quickFilters={QUICK_FILTERS} />
          ) : (
            <ImageEditor onEdit={handleEdit} originalImage={originalImageForEdit} editedImage={editedImage} quickFilters={QUICK_FILTERS}/>
          )}
        </div>
      </main>
    </div>
  );
}
