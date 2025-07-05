import React, { useRef, useState, useEffect } from 'react';
import img1 from './assets/auto-service.webp';
import location from './assets/location.svg';
import clock from './assets/clock.svg';
import phone from './assets/phone.svg';
import './garage.css';

const Garage = () => {
  const sliderRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Prevent text selection when dragging
  useEffect(() => {
    const preventSelection = (e) => {
      if (isDragging) {
        e.preventDefault();
      }
    };

    document.addEventListener('selectstart', preventSelection);
    
    return () => {
      document.removeEventListener('selectstart', preventSelection);
    };
  }, [isDragging]);

  // Mouse events for dragging functionality
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
    // Set cursor to grabbing
    if (sliderRef.current) {
      sliderRef.current.style.cursor = 'grabbing';
      sliderRef.current.style.userSelect = 'none';
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    // Reset cursor
    if (sliderRef.current) {
      sliderRef.current.style.cursor = 'grab';
      sliderRef.current.style.userSelect = '';
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    // Reset cursor
    if (sliderRef.current) {
      sliderRef.current.style.cursor = 'grab';
      sliderRef.current.style.userSelect = '';
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX); // Removed multiplier for more precise control
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  // Touch events for mobile with improved responsiveness
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const x = e.touches[0].clientX - sliderRef.current.offsetLeft;
    const walk = (x - startX); // Removed multiplier for more precise control
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  // Sample data for the garages
  const garagesData = [
    {
      title: "Carzilla Auto Service",
      image: img1,
      location: "36 20C St - Al Quoz - Al Quoz Industrial Area 2 - Dubai - UAE",
      hours: "8 AM - 11 PM",
      contact: "Mr. Owais: 04-2858346",
    },
    {
      title: "Carzilla Auto Service",
      image: img1,
      location: "36 20C St - Al Quoz - Al Quoz Industrial Area 2 - Dubai - UAE",
      hours: "8 AM - 11 PM",
      contact: "Mr. Owais: 04-2858346",
    },
    {
      title: "Premium Auto Repair",
      image: img1,
      location: "Sheikh Zayed Road - Dubai - UAE",
      hours: "7 AM - 10 PM",
      contact: "Mr. Owais: 04-2858346",
    },
    {
      title: "Luxury Car Service",
      image: img1,
      location: "Jumeirah - Dubai - UAE",
      hours: "9 AM - 9 PM",
      contact: "Mr. Owais: 04-2858346",
    },
  ];

  return (
    <div className="garage-container">
      <div className="card-slider-container">
        <div 
          className={`card-slider ${isDragging ? 'dragging' : ''}`}
          ref={sliderRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
        >
          {garagesData.map((garage, index) => (
            <div key={index} className="card-item mb-2">
              <div className="garage-card m-lg-3 m-0">
                <div className="garage-card-inner">
                  <div className="garage-card-img">
                    <img src={garage.image} alt={garage.title} />
                  </div>
                  <div className="garage-card-content">
                    <h5 className="garage-title">{garage.title}</h5>
                    <div className="garage-info">
                      <div className="garage-location my-lg-2 my-0">
                        <img className="location-icon" src={location} alt="" />
                        <span>{garage.location}</span>
                      </div>
                      <div className="garage-hours my-lg-4 my-0">
                        <img className="hours-icon" src={clock} alt="" />
                        <span>{garage.hours}</span>
                      </div>
                      {garage.contact && (
                        <div className="garage-contact">
                          <img className="contact-icon" src={phone} alt="" />
                          <span>{garage.contact}</span>
                        </div>
                      )}
                    </div>
                    <div className="garage-button">
                      <button className="view-profile-btn">View Profile</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Garage;