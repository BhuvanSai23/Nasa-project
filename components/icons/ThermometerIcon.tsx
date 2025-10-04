import React from 'react';

export const ThermometerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    className="w-6 h-6"
    {...props}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M12 4.5v15m0 0a2.25 2.25 0 0 0 0 4.5 2.25 2.25 0 0 0 0-4.5ZM12 4.5A2.25 2.25 0 0 1 14.25 6.75 2.25 2.25 0 0 1 12 9a2.25 2.25 0 0 1-2.25-2.25A2.25 2.25 0 0 1 12 4.5Zm0 0V2.25m0 0a2.25 2.25 0 0 0-2.25 2.25" 
    />
  </svg>
);