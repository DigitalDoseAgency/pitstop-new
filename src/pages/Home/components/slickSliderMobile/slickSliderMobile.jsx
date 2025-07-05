import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './slickSliderMobile.css';
import img1 from './assets/img1.webp';
import img2 from './assets/img2.webp';
import img3 from './assets/img3.webp';
import img4 from './assets/img4.webp';

const MobileImageSlider = () => {
  // Card data
  const cardsData = [
    {
      id: 1,
      title: "Need Spare Parts for Your Car or Bike?",
      heading: "Find the Best Deals in the UAE!",
      button: "Start Searching",
      imageUrl: img1,
      alt: "Car spare parts",
    },
    {
      id: 2,
      title: "Car Broke Down?",
      heading: "We’ve Got You Covered.",
      button: "Request Tow",
      imageUrl: img2,
      alt: "Request Tow",
    },
    {
      id: 3,
      title: "Get Your Vehicle Inspected at the",
      heading: "Best Garages Near You.",
      button: "Find a Garage",
      imageUrl: img3,
      alt: "Find a Garage",
    },
    {
      id: 4,
      title: "Browse Compare",
      heading: "Rent Cars & Bikes",
      button: "Browse Rentals",
      imageUrl: img4,
      alt: "Browse Rentals",
    },
  ];

  return (
    <div className="slider-container container-fluid py-3">
      <div className="row flex-nowrap overflow-auto mobile-scroll">
        {cardsData.map((card) => (
          <div key={card.id} className=" carddiv col-12 col-md-6 px-2">
            <div className="card slider-card">
              <div className="image-container">
                <img
                  src={card.imageUrl}
                  className="card-img"
                  alt={card.alt}
                />
                <div className="card-overlay">
                  <h3 className="card-mobile-title py-3">{card.title}</h3>
                  <h2 className="card-heading text-warning py-3">{card.heading}</h2>
                  <button className="btn btn-warning text-white">
                    {card.button}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MobileImageSlider;