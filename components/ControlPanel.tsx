
import React from 'react';
import { AppMode, SourceImage } from '../types';
import ImageUploader from './ImageUploader';

interface ControlPanelProps {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  sourceImage: SourceImage | null;
  setSourceImage: (image: SourceImage | null) => void;
  prompt: string;
  setPrompt: (prompt: string) => void;
  numberOfImages: number;
  setNumberOfImages: (count: number) => void;
  isLoading: boolean;
  onGenerate: () => void;
  onReset: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  mode,
  setMode,
  sourceImage,
  setSourceImage,
  prompt,
  setPrompt,
  numberOfImages,
  setNumberOfImages,
  isLoading,
  onGenerate,
  onReset
}) => {
    const promptPlaceholders = {
        enhance: "e.g., Make it look like a vintage photograph...",
        series: "e.g., A futuristic city inspired by this architecture...",
    };

    const handleNewUpload = () => {
        onReset();
    }

  return (
    <div className="bg-dark-card p-6 rounded-xl shadow-2xl space-y-6 h-full flex flex-col">
      <div className="grid grid-cols-2 gap-2 bg-dark-bg p-1 rounded-lg">
        <button
          onClick={() => setMode('enhance')}
          className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${
            mode === 'enhance' ? 'bg-brand-primary text-white' : 'text-dark-text-secondary hover:bg-dark-border'
          }`}
        >
          Enhance Photo
        </button>
        <button
          onClick={() => setMode('series')}
          className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${
            mode === 'series' ? 'bg-brand-primary text-white' : 'text-dark-text-secondary hover:bg-dark-border'
          }`}
        >
          Image Series
        </button>
      </div>

      <ImageUploader sourceImage={sourceImage} setSourceImage={setSourceImage} onNewUpload={handleNewUpload} />

      {sourceImage && (
        <>
          <div className="flex-grow space-y-4">
             <div>
              <label htmlFor="prompt" className="block text-sm font-medium text-dark-text-secondary mb-2">
                {mode === 'enhance' ? 'Enhancement Instructions (Optional)' : 'Generation Prompt'}
              </label>
              <textarea
                id="prompt"
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={promptPlaceholders[mode]}
                className="w-full bg-dark-bg border border-dark-border rounded-lg p-3 text-sm focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
              />
            </div>

            {mode === 'series' && (
               <div>
                 <label htmlFor="numberOfImages" className="block text-sm font-medium text-dark-text-secondary mb-2">
                   Number of Images
                 </label>
                 <div className="flex items-center space-x-4">
                    <input
                        type="range"
                        id="numberOfImages"
                        min="1"
                        max="8"
                        value={numberOfImages}
                        onChange={(e) => setNumberOfImages(Number(e.target.value))}
                        className="w-full h-2 bg-dark-border rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="bg-dark-bg text-dark-text font-semibold text-sm px-3 py-1 rounded-md w-12 text-center">{numberOfImages}</span>
                 </div>
               </div>
            )}
          </div>
        
          <button
            onClick={onGenerate}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? (
                <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
                </>
            ) : 'Generate'}
          </button>
        </>
      )}
    </div>
  );
};

export default ControlPanel;
