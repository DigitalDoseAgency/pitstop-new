import React from 'react';

// Main App component for the Hero Section
const HeroSection = () => {
  // NOTE: Assuming this path is correct for your asset environment.
  const backgroundImageUrl = "/HomeAssets/SpareParts/HeroBg.png";

  return (
    <section 
      // Set fixed height and ensure full width, making it responsive.
      className="relative w-full h-[35.125rem] min-h-[320px] overflow-hidden flex items-center justify-start text-left text-white" 
    >
      {/* 1. Background Image (Z-index 10) */}
      <div 
        className="absolute inset-0 z-10"
        style={{
          backgroundImage: `url('${backgroundImageUrl}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
        }}
        aria-hidden="true"
      ></div>

      {/* 2. Overlay (Z-index 20) */}
      <div 
        className="absolute inset-0 z-20" 
        style={{ 
          backgroundColor: 'rgba(0, 0, 0, 0.4)' // Adjusted slightly darker for contrast against the image
        }}
      ></div>

      {/* 3. Content Container (Z-index 30) */}
      {/* The padding classes control the left margin at different screen sizes:
        px-6: small screens (left/right padding)
        sm:px-12: medium screens
        md:px-20: desktop screens 
        
        ***REMOVED MAX-WIDTH classes (max-w-lg lg:max-w-4xl) to allow text to fill available width***
      */}
      <div className="relative z-30 flex flex-col items-start justify-center px-6 sm:px-12 md:px-20 w-full h-full">
        
        {/* H1: Find Spare Parts for Your... */}
        <h1 className="font-extrabold leading-tight mb-4 text-[2rem] sm:text-[3.25rem] md:text-[4rem] font-['Plus_Jakarta_Sans',sans-serif]">
          <span className="block">Find Spare Parts for Your</span>
          
          {/* Highlighted span: Car or Bike */}
          <span 
            className="block font-extrabold text-[1.8rem] sm:text-[2.5rem] md:text-[4rem] " 
            style={{ 
              color: '#f4b520', // Matching the yellow/orange color
            }}
          >
            {' '}Car or Bike
          </span>
        </h1>
        
        {/* P: From Engines to Lights... */}
        <div className="w-full">
          <p 
            // Ensures responsiveness for the tagline font size
            className="font-semibold text-[1rem] sm:text-[1.2rem] md:text-[2rem] font-['Nunito',sans-serif]"
          >
            From Engines to Lights, We’ve Got Everything You Need!
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;