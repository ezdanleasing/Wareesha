
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-dark-card shadow-lg sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
             <svg className="h-8 w-8 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 3.104l-2.28 2.28-1.422 3.555a3.75 3.75 0 005.304 5.304l3.555-1.422 2.28-2.28a3.75 3.75 0 00-5.304-5.304l-2.133 2.133M12.75 6.104l2.133-2.133a3.75 3.75 0 115.304 5.304l-2.28 2.28-3.555 1.422m-3.555-1.422l-1.422 3.555-2.28 2.28a3.75 3.75 0 01-5.304-5.304l2.133-2.133" />
            </svg>
            <h1 className="text-xl sm:text-2xl font-bold text-dark-text tracking-tight">
              Wareesha AI Image Generator
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
