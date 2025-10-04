import React from 'react';
import PageLayout from '../common/PageLayout';

const AnnualHighsLowsPage: React.FC = () => {
  return (
    <PageLayout title="Annual Highs & Lows">
       <div className="text-gray-300 leading-relaxed">
        <p>This section provides a detailed look at extreme weather and climate events by visualizing annual high and low records for temperature, precipitation, and other key climate variables. Track how the frequency and intensity of extreme events are changing over time in different parts of the world.</p>
        <div className="mt-8 flex justify-center items-center h-64 bg-gray-800/50 rounded-lg border border-dashed border-gray-500">
          <p className="text-gray-400">Interactive Bar Chart / Data Table Placeholder</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default AnnualHighsLowsPage;