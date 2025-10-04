import React from 'react';
import PageLayout from '../common/PageLayout';

const TemperaturePage: React.FC = () => {
  return (
    <PageLayout title="Land Temperature Trends">
      <div className="text-gray-300 leading-relaxed">
        <p>Explore long-term trends in land surface temperatures across the globe. This visualization will allow users to compare temperature anomalies by region and decade, highlighting areas of significant warming or cooling. The data is crucial for understanding the local and global impacts of climate change.</p>
        <div className="mt-8 flex justify-center items-center h-64 bg-gray-800/50 rounded-lg border border-dashed border-gray-500">
          <p className="text-gray-400">Interactive Heatmap / Timeline Placeholder</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default TemperaturePage;