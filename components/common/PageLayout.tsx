import React from 'react';
// FIX: Use namespace import for react-router-dom to handle potential module resolution issues.
import * as ReactRouterDOM from 'react-router-dom';
import { ChevronLeftIcon } from '../icons/ChevronLeftIcon';

const { Link } = ReactRouterDOM;

interface PageLayoutProps {
  title: string;
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ title, children }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 animate-fade-in">
      <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-md"></div>
      <div className="relative z-10 w-full max-w-4xl text-center">
        <Link 
          to="/" 
          className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center text-cyan-300 hover:text-white transition-colors duration-300 group"
        >
          <ChevronLeftIcon className="w-6 h-6 mr-2 transition-transform duration-300 group-hover:-translate-x-1" />
          Return to Home
        </Link>
        <h1 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-cyan-300 mb-8">
          {title}
        </h1>
        <div className="bg-white/5 border border-white/10 rounded-lg p-6 sm:p-8 text-left backdrop-blur-lg shadow-2xl">
          {children}
        </div>
      </div>
    </div>
  );
};

export default PageLayout;
