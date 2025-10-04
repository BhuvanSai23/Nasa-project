import React from 'react';
import NavLinkButton from '../common/NavLinkButton';
import Globe from '../common/Globe';
import { InfoIcon } from '../icons/InfoIcon';
import { LeafIcon } from '../icons/LeafIcon';
import { ThermometerIcon } from '../icons/ThermometerIcon';
import { ChartBarIcon } from '../icons/ChartBarIcon';

const HomePage: React.FC = () => {
  return (
    <main className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"></div>
      <div className="relative z-10 container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white to-cyan-300 mb-4 animate-fade-in-down">
            TerraVis
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-xl mb-10 animate-fade-in-up">
            Exploring Earth's Vital Signs. Interactive visualizations of our planet's changing environmental and geological data.
          </p>
          <div className="flex flex-col space-y-4 w-full max-w-sm animate-fade-in">
            <NavLinkButton to="/about" label="About Terra" icon={<InfoIcon />} />
            <NavLinkButton to="/vegetation" label="Vegetation Shifts" icon={<LeafIcon />} />
            <NavLinkButton to="/temperature" label="Land Temperature Trends" icon={<ThermometerIcon />} />
            <NavLinkButton to="/annual-highs-lows" label="Annual Highs & Lows" icon={<ChartBarIcon />} />
          </div>
        </div>
        <div className="flex items-center justify-center">
          <Globe />
        </div>
      </div>
    </main>
  );
};

export default HomePage;