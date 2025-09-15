
import React from 'react';
import { AppMode } from '../types';

interface LoaderProps {
    mode: AppMode;
}

const messages = {
    enhance: [
        "Polishing the pixels...",
        "Enhancing details...",
        "Adjusting lighting...",
        "Applying AI magic...",
        "Almost there...",
    ],
    series: [
        "Dreaming up new worlds...",
        "Generating image concepts...",
        "Painting with AI brushes...",
        "Creating your series...",
        "This may take a moment...",
    ],
};

const Loader: React.FC<LoaderProps> = ({ mode }) => {
    const [message, setMessage] = React.useState(messages[mode][0]);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setMessage(prev => {
                const currentMessages = messages[mode];
                const currentIndex = currentMessages.indexOf(prev);
                const nextIndex = (currentIndex + 1) % currentMessages.length;
                return currentMessages[nextIndex];
            });
        }, 2500);
        return () => clearInterval(interval);
    }, [mode]);

    return (
        <div className="flex flex-col items-center justify-center text-center">
            <svg className="animate-spin h-12 w-12 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="mt-4 text-lg font-semibold text-dark-text transition-opacity duration-500">{message}</p>
        </div>
    );
};

export default Loader;
