import React, { useState, useEffect, useRef } from 'react';
import { ProgressBar } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import carIcon from "./assets/carIcon.svg";
import bus from "./assets/bus.png";
import gear1 from "./assets/gear1.png";
import phone from "./assets/phone.png";
import signal from "./assets/signal.png";
import key from "./assets/key.png";
import gear2 from "./assets/gear2.png";
import "./progressBar.css";

const ProgressBarComponent = ({ 
  progressSpeed = 1.3,  
  progressInterval = 30,  
  resetDelay = 1000  
}) => {
  const [progress, setProgress] = useState(0);
  const [activeIcons, setActiveIcons] = useState([false, false, false, false, false, false]);
  const [animationState, setAnimationState] = useState("running");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);

  // Icon positions (percentage points where icons should highlight)
  const iconPositions = [20, 35, 50, 65, 80, 95];

  // Function to handle the animation steps
  const runAnimation = () => {
    // Clear any existing intervals and timeouts
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (animationState === "running") {
      intervalRef.current = setInterval(() => {
        setProgress(prevProgress => {
          if (prevProgress < 100) {
            // Use the configurable progress speed
            const newProgress = Math.min(prevProgress + progressSpeed, 100);

            // Update active icons
            const newActiveIcons = iconPositions.map(pos => newProgress >= pos);
            setActiveIcons(newActiveIcons);

            // If we've reached 100%, reset the animation
            if (newProgress === 100) {
              clearInterval(intervalRef.current);
              
              timeoutRef.current = setTimeout(() => {
                setAnimationState("reset");
              }, resetDelay);
            }

            return newProgress;
          }
          return prevProgress;
        });
      }, progressInterval);
    } else if (animationState === "reset") {
      // Reset everything
      setProgress(0);
      setActiveIcons([false, false, false, false, false, false]);

      // Start over immediately
      setAnimationState("running");
    }
  };

  // Effect to manage the animation state
  useEffect(() => {
    runAnimation();

    // Cleanup function
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [animationState, progressSpeed, progressInterval, resetDelay]);

  // Effect to detect screen size changes
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate car position
  const carPosition = `${progress}%`;

  // Icon component for the progress bar
  const IconButton = ({ active, icon }) => {
    const getIcon = () => {
      switch (icon) {
        case 'tools':
          return <img src={gear2} alt="Gear" width="24" height="24" />;
        case 'tools2':
          return <img src={gear1} alt="Gear" width="24" height="24" />;
        case 'truck':
          return <img src={bus} alt="Bus" width="24" height="24" />;
        case 'search':
          return <img src={signal} alt="Signal" width="24" height="24" />;
        case 'document':
          return <img src={phone} alt="Phone" width="24" height="24" />;
        case 'wrench':
          return <img src={key} alt="Key" width="24" height="24" />;
        default:
          return null;
      }
    };

    return (
      <div className={`icon-button ${active ? 'active' : ''}`}>
        {getIcon()}
      </div>
    );
  };

  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", width: "100%" }}>
      <div className=" mb-5" style={{ width: "100%" }}>
        <div className="w-100 position-relative progress-container">
          <div className="d-flex justify-content-between icon-container">
            <IconButton active={activeIcons[0]} icon="tools" />
            <IconButton active={activeIcons[1]} icon="tools2" />
            <IconButton active={activeIcons[2]} icon="truck" />
            <IconButton active={activeIcons[3]} icon="search" />
            <IconButton active={activeIcons[4]} icon="document" />
            <IconButton active={activeIcons[5]} icon="wrench" />
          </div>

          <div className="position-relative">
            <ProgressBar now={progress} variant="warning" className="custom-progress" />
            <div className="car-icon" style={{ left: carPosition, transition: "left 0.1s linear" }}>
              <div className="car-container">
                <img src={carIcon} alt="Car" className="carIcon" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBarComponent;