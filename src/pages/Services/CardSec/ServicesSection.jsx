// ServicesSection.jsx
import React, { useState } from 'react'; // Import useState
import styles from './ServicesSection.module.css'; // Import the CSS module
import { FaMapMarkerAlt } from "react-icons/fa";
import HeroSection from '../HeroSec/HeroSection'; 
import carImage from '../assets1/car.png'; 
const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.472c1.173.104 1.632 1.587.77 2.323l-4.186 3.528 1.25 5.27c.271 1.136-.964 2.033-1.96 1.425L12 18.354l-4.692 2.89c-.996.608-2.231-.289-1.96-1.425l1.25-5.27-4.185-3.528c-.862-.736-.403-2.22 0-2.323l5.404-.472 2.082-5.007z" clipRule="evenodd" />
  </svg>
);
const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25h2.25a.75.75 0 0 0 0-1.5h-2.25V9Z" clipRule="evenodd" />
  </svg>
);


const ServiceCard = ({ garageName, location, timings, imageUrl, services }) => {
  return (
    <div className={styles.serviceCard}>
      <div className={styles.cardImageContainer}>
        <img
          src={imageUrl} 
          alt={garageName}
          className={styles.cardImage}
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/200x200/E0E0E0/333333?text=Garage+Image'; }}
        />
      </div>
      <div className={styles.cardContent}>
        <div className={styles.garageNameContainer}>
          <h3 className={styles.garageName}>{garageName}</h3>
          <div className={styles.starRating}>
            <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
          </div>
        </div>
        <div className={styles.infoRow}>
          <p className={styles.infoItem}>
          <FaMapMarkerAlt />
            {location}
          </p>
          <p className={styles.infoItem}>
            <ClockIcon />
            {timings}
          </p>
        </div>
        <div className={styles.serviceTags}>
          {services.map((service, index) => (
            <span key={index} className={styles.serviceTag}>
              {service}
            </span>
          ))}
        </div>
        <div className={styles.buttonGroup}>
          <button className={styles.viewProfileButton}>
            View Profile
          </button>
          <button className={styles.bookAppointmentButton}>
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

const ServicesSection = () => {

  const initialServiceCardsData = [
    {
      id: '1', 
      garageName: "Carzilla Auto Service",
      location: "Al Wahda Road, Sharjah",
      timings: "8 AM - 11 PM",
      imageUrl: carImage, 
      services: ["Engine & Transmission Services", "Body & Paint Services", "Routine Maintenance Services", "AC & Heating System Services", "AC & Heating System Services", "Engine & Transmission Services"],
    },
    {
      id: '2',
      garageName: "Speedy Motors Garage",
      location: "Dubai Industrial City",
      timings: "9 AM - 10 PM",
      imageUrl: carImage, 
      services: ["Oil Change", "Brake Inspection", "Tire Rotation", "Battery Check", "Wheel Alignment", "Exhaust Repair"],
    },
    {
      id: '3',
      garageName: "Elite Auto Repair",
      location: "Abu Dhabi, Musaffah",
      timings: "7 AM - 9 PM",
      imageUrl: carImage, 
      services: ["Diagnostic Services", "Electrical Repairs", "Suspension & Steering", "Pre-purchase Inspection", "Full Detailing", "Paint Protection"],
    },
    {
      id: '4',
      garageName: "ProFix Car Care",
      location: "Ras Al Khor, Dubai",
      timings: "8:30 AM - 7:30 PM",
      imageUrl: carImage, 
      services: ["Wheel Alignment", "Exhaust System", "Cooling System", "Transmission Fluid", "Brake Fluid", "Engine Tune-up"],
    },
    {
      id: '5',
      garageName: "Grand Service Center",
      location: "Al Quoz, Dubai",
      timings: "9 AM - 6 PM",
      imageUrl: carImage, 
      services: ["Car Detailing", "Paint Protection", "Window Tinting", "Ceramic Coating", "Interior Cleaning", "Ozone Treatment"],
    },
    
  ];

  const [serviceCards, setServiceCards] = useState(initialServiceCardsData);

  return (
    <div className={styles.servicesSectionContainer}>
      <div className={styles.filtersContainer}>
        <div className={styles.filterSelectWrapper}>
          <select className={styles.filterSelect}>
            <option>Location</option>
            <option>Sharjah</option>
            <option>Dubai</option>
            <option>Abu Dhabi</option>
          </select>
          <div className={styles.selectArrow}>
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>
        <div className={styles.filterSelectWrapper}>
          <select className={styles.filterSelect}>
            <option>Service Type</option>
            <option>Engine & Transmission</option>
            <option>Body & Paint</option>
            <option>Routine Maintenance</option>
          </select>
          <div className={styles.selectArrow}>
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>
        <input
          type="text"
          placeholder="Search"
          className={styles.filterInput}
        />
        <button className={styles.viewAllCarsButton}>
          VIEW ALL CARS
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>

      <div className={styles.serviceCardsWrapper}>
        {serviceCards.map((card) => (
          <ServiceCard key={card.id} {...card} />
        ))}
      </div>
    </div>
  );
};

export default ServicesSection;
