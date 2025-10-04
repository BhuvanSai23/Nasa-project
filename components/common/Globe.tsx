import React from 'react';

const Globe: React.FC = () => {
  return (
    <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] flex items-center justify-center animate-fade-in-slow">
      <img
        src="https://www.pngall.com/wp-content/uploads/2016/06/Earth-Free-Download-PNG.png"
        alt="Rotating Earth"
        className="w-full h-full object-contain animate-[spin_60s_linear_infinite] drop-shadow-[0_0_15px_rgba(0,255,255,0.4)]"
      />
    </div>
  );
};

export default Globe;