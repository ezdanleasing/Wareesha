
import React, { useRef, useCallback } from 'react';
import { SourceImage } from '../types';

interface ImageUploaderProps {
  sourceImage: SourceImage | null;
  setSourceImage: (image: SourceImage | null) => void;
  onNewUpload: () => void;
}

const UploadIcon = () => (
    <svg className="w-10 h-10 mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-4-4V7a4 4 0 014-4h10a4 4 0 014 4v5a4 4 0 01-4 4H7z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 16v-4m0 0l-2 2m2-2l2 2m6 0h-2a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2z"></path></svg>
);

const ImageUploader: React.FC<ImageUploaderProps> = ({ sourceImage, setSourceImage, onNewUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setSourceImage({
          base64: base64String.split(',')[1],
          mimeType: file.type,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const onUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  if (sourceImage) {
    return (
      <div className="w-full text-center">
        <img
          src={`data:${sourceImage.mimeType};base64,${sourceImage.base64}`}
          alt="Uploaded preview"
          className="w-full h-48 object-cover rounded-lg mb-4 border-2 border-dark-border"
        />
        <button 
            onClick={onNewUpload}
            className="w-full text-sm bg-gray-600 hover:bg-gray-500 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
        >
            Upload New Image
        </button>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col items-center justify-center w-full p-6 border-2 border-dark-border border-dashed rounded-lg cursor-pointer hover:bg-gray-800 transition-colors duration-200"
      onClick={onUploadClick}
    >
      <UploadIcon />
      <p className="mb-2 text-sm text-dark-text-secondary">
        <span className="font-semibold text-brand-primary">Click to upload</span> or drag and drop
      </p>
      <p className="text-xs text-dark-text-secondary">PNG, JPG or WEBP</p>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default ImageUploader;
