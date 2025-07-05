import React, { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { CircleChevronLeft, CircleChevronRight ,ArrowUpRight} from 'lucide-react';
import { BsFillFuelPumpFill } from "react-icons/bs";
import { TbGaugeFilled } from "react-icons/tb";
import carImg1 from './assets/carImg1.webp'
import gauge from './assets/gauge.svg'
import pump from './assets/pump.svg'
import profile from './assets/profile.svg'
import automatic from './assets/automatic.svg'

import './carSlider.css'; // We'll create this file separately
const CarSlider = () => {
  // Sample car data
  const cars = [
    {
      id: 1,
      model: 'Lamborghini Huracan',
      year: '2022',
      km: '7,000 km',
      fuel: 'Petrol',
      transmission: 'Automatic',
      owner: '1st Owner',
      price: 'AED 855,000',
      image: carImg1
    },
    {
      id: 2,
      model: 'Lamborghini Huracan',
      year: '2022',
      km: '7,000 km',
      fuel: 'Petrol',
      transmission: 'Automatic',
      owner: '1st Owner',
      price: 'AED 855,000',
      image: carImg1
    },
    {
      id: 3,
      model: 'Lamborghini Huracan',
      year: '2022',
      km: '7,000 km',
      fuel: 'Petrol',
      transmission: 'Automatic',
      owner: '1st Owner',
      price: 'AED 855,000',
      image: carImg1
    },
    {
      id: 4,
      model: 'Lamborghini Huracan',
      year: '2022',
      km: '7,000 km',
      fuel: 'Petrol',
      transmission: 'Automatic',
      owner: '1st Owner',
      price: 'AED 855,000',
      image: carImg1
    },
    {
      id: 5,
      model: 'Lamborghini Huracan',
      year: '2022',
      km: '7,000 km',
      fuel: 'Petrol',
      transmission: 'Automatic',
      owner: '1st Owner',
      price: 'AED 855,000',
      image: carImg1
    },
    {
      id: 6,
      model: 'Lamborghini Huracan',
      year: '2022',
      km: '7,000 km',
      fuel: 'Petrol',
      transmission: 'Automatic',
      owner: '1st Owner',
      price: 'AED 855,000',
      image: carImg1
    },
    {
      id: 7,
      model: 'Lamborghini Huracan',
      year: '2022',
      km: '7,000 km',
      fuel: 'Petrol',
      transmission: 'Automatic',
      owner: '1st Owner',
      price: 'AED 855,000',
      image: carImg1
    }
  ];

  // Custom arrow components
  const PrevArrow = (props) => {
    const { onClick } = props;
    return (
      <div className="slick-arrow slick-prev" onClick={onClick}>
        <CircleChevronLeft size={54} color="#F4B520" />
      </div>
    );
  };
  
  const NextArrow = (props) => {
    const { onClick } = props;
    return (
      <div className="slick-arrow slick-next" onClick={onClick}>
        <CircleChevronRight size={54} color="#F4B520" />
      </div>
    );
  };

  // Slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,

    // swipeToSlide: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: '0',
    focusOnSelect: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: true,
          centerPadding: '0',
        }
      }
    ]
  };

  return (
    <div className="car-slider-container">
      <Slider {...settings}>
        {cars.map(car => (
          <div key={car.id} className="car-card">
            <div className="car-image-container">
              <img src={car.image} alt={car.model} className="car-image" />
              <div className="car-title">
                {car.model} - {car.year}
              </div>
            </div>
            <div className="car-details">
              <div className="car-specs">
                <div className="spec">
                  <img src={gauge} className="spec-icon km-icon"></img>
                  <span>
                  {car.km} </span>
                </div>
                <div className="spec">
                  <img src={pump} className="spec-icon fuel-icon"></img>
                  <span>
                  {car.fuel}</span>
                </div>
                <div className="spec">
                  <img src={automatic} className="spec-icon transmission-icon"></img>
                  <span>{car.transmission}</span>
                </div>
              </div>
              <div className="car-ownership">
                <div className="owner-info">
                  <img src={profile} className="owner-icon"></img>
                  <span>{car.owner}</span>
                </div>
                <div className="car-price">{car.price}</div>
              </div>
              <div className="view-details-btn">
                <button>View Details <ArrowUpRight /></button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default CarSlider;