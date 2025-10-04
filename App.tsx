import React from 'react';
// FIX: Use namespace import for react-router-dom to handle potential module resolution issues.
import * as ReactRouterDOM from 'react-router-dom';
import HomePage from './components/pages/HomePage';
import AboutPage from './components/pages/AboutPage';
import VegetationPage from './components/pages/VegetationPage';
import TemperaturePage from './components/pages/TemperaturePage';
import AnnualHighsLowsPage from './components/pages/AnnualHighsLowsPage';

const { HashRouter, Routes, Route } = ReactRouterDOM;

function App() {
  return (
    <div className="min-h-screen bg-cover bg-center bg-fixed text-white" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2424&auto=format&fit=crop')" }}>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/vegetation" element={<VegetationPage />} />
          <Route path="/temperature" element={<TemperaturePage />} />
          <Route path="/annual-highs-lows" element={<AnnualHighsLowsPage />} />
        </Routes>
      </HashRouter>
    </div>
  );
}

export default App;
