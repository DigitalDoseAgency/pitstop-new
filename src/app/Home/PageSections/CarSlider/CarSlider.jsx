'use client';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { ArrowRight } from 'lucide-react';
// Replace static icon imports with React icons
import { FaUser } from "react-icons/fa6";
import { PiSpeedometerFill } from "react-icons/pi";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { GiGearStickPattern } from "react-icons/gi";
import carImg1 from './assets/carImg1.webp'
import Image from 'next/image';
import styles from './carSlider.module.css';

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
    // ...existing car data...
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
    },
    {
      id: 8,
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
      id: 9,
      model: 'Lamborghini Huracan',
      year: '2022',
      km: '7,000 km',
      fuel: 'Petrol',
      transmission: 'Automatic',
      owner: '1st Owner',
      price: 'AED 855,000',
      image: carImg1
    },
  ];

  return (
    <main className={styles.sliderMain}>

    <div className={styles['car-slider-container']}>
      {/* Header Section */}
      <div className={styles['section-header']}>
        <h1 className={styles['main-heading']}>Most Popular</h1>
        <p className={styles['sub-heading']}>
          "Find Your Favorite Cars & Bikes Here"
        </p>
      </div>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={5}
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        breakpoints={{
          320: {
            slidesPerView: 1,
            spaceBetween: 20,
            centeredSlides: false,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 25,
            centeredSlides: true,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 30,
            centeredSlides: true,
          },
        }}
      >
        {cars.map((car, index) => (
          <SwiperSlide key={`${car.id}-${index}`}>
            <div className={styles['car-card']}>
              <div className={styles['car-image-container']}>
                <Image
                  src="/HomeAssets/CarSlider/Car.png" 
                  width={400}
                  height={300}
                  alt='carimg'
                />
                <div className={styles['car-title']}>
                  {car.model} - {car.year}
                </div>
              </div>
              <div className={styles['car-details']}>
                <div className={styles['car-specs']}>
                  <div className={styles['spec']}>
                    <PiSpeedometerFill className={styles['spec-icon']} />
                    <span>{car.km}</span>
                  </div>
                  <div className={styles['spec']}>
                    <BsFillFuelPumpFill className={styles['spec-icon']} />
                    <span>{car.fuel}</span>
                  </div>
                  <div className={styles['spec']}>
                    <GiGearStickPattern className={styles['spec-icon']} />
                    <span>{car.transmission}</span>
                  </div>
                </div>
                <div className={styles['car-ownership']}>
                  <div className={styles['owner-info']}>
                    <FaUser className={styles['owner-icon']} />
                    <span>{car.owner}</span>
                  </div>
                  <div className={styles['car-price']}>{car.price}</div>
                </div>
                <div className={styles['view-details-btn']}>
                  <button>
                    View Details
                    <ArrowRight size={12} className={styles['arrow-icon']} />
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
    </main>

  );
};

export default CarSlider;