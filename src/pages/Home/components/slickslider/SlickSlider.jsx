import React, { useEffect, useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import slide1 from './assets/slide1.webp';
import slide2 from './assets/slide2.webp';
import slide3 from './assets/slide3.webp';
import slide4 from './assets/slide4.webp';

const images = [
  {
    src: slide1,
    title: "Need Spare Parts for Your Car or Bike?",
    subtitle: "Find the Best Deals in the UAE!",
    description: "Discover a wide range of parts for all types of vehicles. Whether repairing your engine or upgrading your brake system, Pitstop connects you with the best sellers across the UAE. Find new or used parts, compare prices, and make your purchase in a few clicks.",
    labelbutton: "Start Searching"
  },
  {
    src: slide2,
    title: "Car Broke Down?",
    subtitle: "We've Got You Covered.",
    description: "No more waiting on the side of the road! Use Pitstop's on-demand towing service to get help fast. Just request a tow, track the driver in real time, and rest easy knowing that help is on the way.",
    labelbutton: "Request Tow"
  },
  {
    src: slide3,
    title: "Get Your Vehicle Inspected at the ",
    subtitle: "Best Garages Near You.",
    description: "No more waiting on the side of the road! Use Pitstop's on-demand towing service to get help fast. Just request a tow, track the driver in real time, and rest easy knowing that help is on the way.",
    labelbutton: "Find a Garage"
  },
  {
    src: slide4,
    title: "Browse, Compare, and ",
    subtitle: "Rent Cars & Bikes",
    description: "Need a ride? Browse through a wide range of rental cars and bikes. Pitstop gives you the flexibility to rent vehicles that fit your needs, whether for a day, a week, or longer. Compare prices, features, and locations in one place.",
    labelbutton: "Browse Rentals"
  },
];

const SlickSlider = () => {
  const sliderRef = useRef(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Handle autoplay initialization after component mounts
  useEffect(() => {
    const slider = sliderRef.current;
    
    // Small delay to ensure the slider is fully rendered
    const timer = setTimeout(() => {
      if (slider) {
        slider.slickPlay();
        setIsInitialized(true);
      }
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  // Handle visibility changes (when user switches tabs)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && sliderRef.current && isInitialized) {
        sliderRef.current.slickPlay();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isInitialized]);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    cssEase: "ease",
    autoplay: true,
    autoplaySpeed: 3000,
    dotsClass: "custom-dots",
    arrows: false,
    pauseOnHover: false, // Prevent pausing on hover
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          dots: true
        }
      }
    ]
  };

  return (
    <div className="slider-wrapper position-relative">
      <button
        className="carousel-arrow prev"
        onClick={() => {
          if (sliderRef.current) {
            sliderRef.current.slickPrev();
            sliderRef.current.slickPlay(); // Ensure autoplay continues after manual navigation
          }
        }}
        aria-label="Previous slide"
        type="button"
      >
        <ChevronLeft size={54} />
      </button>
      
      <div className="slider-container">
        <Slider ref={sliderRef} {...settings}>
          {images.map((item, index) => (
            <div key={index} className="slide-item">
              <img src={item.src} alt={item.title} className="slide-image" />
              <div className="slide-overlay">
                <div className="slide-content">
                  <h2 className="slide-title">{item.title}</h2>
                  <h3 className="slide-subtitle">{item.subtitle}</h3>
                  <p className="slide-description">{item.description}</p>
                  <div className="button-container">
                    <button className="slide-button">
                      {item.labelbutton} <span><ArrowUpRight /></span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
      
      <button
        className="carousel-arrow next"
        onClick={() => {
          if (sliderRef.current) {
            sliderRef.current.slickNext();
            sliderRef.current.slickPlay(); // Ensure autoplay continues after manual navigation
          }
        }}
        aria-label="Next slide"
        type="button"
      >
        <ChevronRight size={54} />
      </button>
    </div>
  );
};

export default SlickSlider;