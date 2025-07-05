import React, { useState, useEffect } from 'react';
import ProgressBarComponent from '/src/components/Porgressbar/progressBar.jsx';
import './preloader.css';

const Preloader = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true);
  
    useEffect(() => {
      // Simulate loading process
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 3000); // Adjust the time as needed
  
      return () => clearTimeout(timer);
    }, []);
  
    return (
      <div className={`preloader-container ${isLoading ? 'loading' : ''}`}>
        {/* Blurred Home Page Content */}
        <div className="home-page-content">
          {children}
        </div>
  
        {/* Preloader */}
        {isLoading && (
          <div className="preloader-overlay">
            <ProgressBarComponent />
          </div>
        )}
      </div>
    );
  };
  
  

export default Preloader;