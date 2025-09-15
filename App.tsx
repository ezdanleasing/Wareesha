
import React, { useState } from 'react';
import { AppMode, GeneratedImage, SourceImage } from './types';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import DisplayArea from './components/DisplayArea';
import { enhancePhoto, createImageSeries } from './services/geminiService';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('enhance');
  const [sourceImage, setSourceImage] = useState<SourceImage | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [numberOfImages, setNumberOfImages] = useState<number>(4);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!sourceImage) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      let result: GeneratedImage[] = [];
      if (mode === 'enhance') {
        result = await enhancePhoto(sourceImage.base64, sourceImage.mimeType, prompt);
      } else {
        result = await createImageSeries(sourceImage.base64, sourceImage.mimeType, prompt, numberOfImages);
      }
      setGeneratedImages(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetState = () => {
    setSourceImage(null);
    setPrompt('');
    setGeneratedImages([]);
    setError(null);
    setIsLoading(false);
  }

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text font-sans">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
          <div className="lg:col-span-4 xl:col-span-3">
            <ControlPanel
              mode={mode}
              setMode={setMode}
              sourceImage={sourceImage}
              setSourceImage={setSourceImage}
              prompt={prompt}
              setPrompt={setPrompt}
              numberOfImages={numberOfImages}
              setNumberOfImages={setNumberOfImages}
              isLoading={isLoading}
              onGenerate={handleGenerate}
              onReset={resetState}
            />
          </div>
          <div className="lg:col-span-8 xl:col-span-9">
            <DisplayArea
              isLoading={isLoading}
              error={error}
              generatedImages={generatedImages}
              sourceImage={sourceImage}
              mode={mode}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
