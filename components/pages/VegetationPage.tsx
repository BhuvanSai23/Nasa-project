import React from 'react';
import PageLayout from '../common/PageLayout';

const VegetationPage: React.FC = () => {
  return (
    <PageLayout title="Vegetation Shifts">
      <div className="text-gray-300 leading-relaxed">
        <p>This section will feature interactive maps and charts visualizing changes in global vegetation density over time. Users will be able to explore data such as the Normalized Difference Vegetation Index (NDVI) to see how forests, grasslands, and deserts have evolved due to climate change, land use, and other factors.</p>
        <div className="mt-8 flex justify-center items-center h-64 bg-gray-800/50 rounded-lg border border-dashed border-gray-500">
          <p className="text-gray-400">Interactive Map / Chart Placeholder</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default VegetationPage;