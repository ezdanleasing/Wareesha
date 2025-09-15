
import React from 'react';
import { GeneratedImage, SourceImage, AppMode } from '../types';
import Loader from './Loader';
import GeneratedImageCard from './GeneratedImageCard';

interface DisplayAreaProps {
  isLoading: boolean;
  error: string | null;
  generatedImages: GeneratedImage[];
  sourceImage: SourceImage | null;
  mode: AppMode;
}

const WelcomeState: React.FC = () => (
    <div className="text-center">
        <svg className="mx-auto h-16 w-16 text-dark-border" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>

        <h3 className="mt-4 text-lg font-medium text-dark-text">Welcome to Wareesha AI</h3>
        <p className="mt-1 text-sm text-dark-text-secondary">Upload an image to get started.</p>
    </div>
);

const ReadyState: React.FC = () => (
     <div className="text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 text-dark-border" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 15l-1.813-1.813a2.25 2.25 0 010-3.181l4.5-4.5a2.25 2.25 0 013.182 0l4.5 4.5a2.25 2.25 0 010 3.181l-1.813 1.813L15 15l.813.904a2.25 2.25 0 010 3.182l-4.5 4.5a2.25 2.25 0 01-3.182 0l-4.5-4.5a2.25 2.25 0 010-3.182z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 15l-1.813-1.813a2.25 2.25 0 010-3.181l4.5-4.5a2.25 2.25 0 013.182 0l4.5 4.5a2.25 2.25 0 010 3.181L15 15" />
        </svg>
        <h3 className="mt-4 text-lg font-medium text-dark-text">Ready to Go!</h3>
        <p className="mt-1 text-sm text-dark-text-secondary">Adjust your settings and click 'Generate'.</p>
    </div>
);


const DisplayArea: React.FC<DisplayAreaProps> = ({ isLoading, error, generatedImages, sourceImage, mode }) => {
  const renderContent = () => {
    if (isLoading) {
      return <Loader mode={mode} />;
    }
    if (error) {
      return (
        <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">
          <h3 className="font-bold">An Error Occurred</h3>
          <p>{error}</p>
        </div>
      );
    }
    if (generatedImages.length > 0) {
      const gridCols = `grid-cols-1 sm:grid-cols-2 ${generatedImages.length > 2 ? 'xl:grid-cols-2' : ''}`;
      return (
        <div className={`grid ${gridCols} gap-6`}>
          {generatedImages.map((image) => (
            <GeneratedImageCard key={image.id} image={image} />
          ))}
        </div>
      );
    }
    if(sourceImage) {
        return <ReadyState />;
    }

    return <WelcomeState />;
  };

  return (
    <div className="bg-dark-card p-6 rounded-xl shadow-2xl min-h-[60vh] flex items-center justify-center">
      {renderContent()}
    </div>
  );
};

export default DisplayArea;
