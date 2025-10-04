import React from 'react';
import PageLayout from '../common/PageLayout';

const AboutPage: React.FC = () => {
  return (
    <PageLayout title="About Terra">
      <p className="text-gray-300 leading-relaxed">
        The Terra database represents a comprehensive collection of environmental and geological data, gathered from various satellite missions and ground-based sensors. Our mission is to make this vast repository of information accessible and understandable to researchers, educators, and the general public.
        <br /><br />
        This application, TerraVis, provides interactive tools to explore key datasets, revealing patterns and trends in Earth's complex systems. From changes in global vegetation to long-term temperature shifts, we aim to provide a clearer picture of our planet's health and dynamism.
      </p>
    </PageLayout>
  );
};

export default AboutPage;