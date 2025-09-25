"use client";
import React, { useState } from 'react';
import { useRouter } from "next/navigation";
import styles from './spareMain.module.css';
import SidebarFilter from '../../../../../components/SidebarFilter/SidebarFilter';
import { RiArrowDropDownLine } from "react-icons/ri";

import SparePartsCard from '../../../../../components/ResuableCards/SparePartsCard/SparePartsCard'; 

const SparePartsMain = () => {
  const router = useRouter();
  const [activeToggle, setActiveToggle] = useState('cars');
  const [isSortByOpen, setIsSortByOpen] = useState(false);
  const [sortOption, setSortOption] = useState('Relevance');

  const sortOptions = [
    'Relevance', 
    'Price (low to high)', 
    'Price (high to low)', 
    'Newest first', 
    'Oldest first'
  ];
  
  const cardsData = [
    { id: 1, partName: "BMW Bumper", price: "AED 2500" },
    { id: 2, partName: "Audi Headlight", price: "AED 1800" },
    { id: 3, partName: "Mercedes Mirror", price: "AED 900" },
    { id: 4, partName: "Toyota Grill", price: "AED 600" },
    { id: 5, partName: "Honda Taillight", price: "AED 700" },
    { id: 6, partName: "Nissan Bonnet", price: "AED 1200" },
    { id: 7, partName: "Kia Door Handle", price: "AED 250" },
    { id: 8, partName: "Ford Alloy Wheel", price: "AED 1500" },
    { id: 9, partName: "Chevrolet Fender", price: "AED 950" },
  ];

  return (
    <div>
      {/* Header Section */}
      <div className={styles.headerControls}>
        <div className={styles.toggleContainer}>
          <button 
            className={`${styles.toggleButton} ${activeToggle === 'cars' ? styles.active : ''}`}
            onClick={() => setActiveToggle('cars')}
          >
            Cars
          </button>
          <button 
            className={`${styles.toggleButton} ${activeToggle === 'bikes' ? styles.active : ''}`}
            onClick={() => setActiveToggle('bikes')}
          >
            Bikes
          </button>
        </div>

        <div className={styles.sortByWrapper}>
          <button 
            className={styles.sortByButton}
            onClick={() => setIsSortByOpen(!isSortByOpen)}
          >
            Sort By
            <RiArrowDropDownLine style={{ fontSize: '24px' }} />
          </button>
          {isSortByOpen && (
            <div className={styles.sortByDropdown}>
              {sortOptions.map(option => (
                <div 
                  key={option}
                  className={styles.sortByOption}
                  onClick={() => {
                    setSortOption(option);
                    setIsSortByOpen(false);
                  }}
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        <div className={styles.sideFilterBox}>
          <SidebarFilter />
        </div>
        
        <div className={styles.carCards}>
          {cardsData.map(card => (
            <SparePartsCard 
              key={card.id}
              partName={card.partName}
              price={card.price}
              onViewDetails={() => router.push(`/SpareParts/ProductDetail/${card.id}`)}
            />
          ))}
        </div>
      </div>

      {/* Info Banner */}
      <div className={styles.infoBanner}>
        <p className={styles.infoText}>
          Whether you need to replace a broken part or upgrade your car, 
          <span className={styles.pitstopText}> Pitstop</span>
          <span> helps you find the right spare parts at the best prices. Use our easy-to-navigate search tool to filter parts based on make, </span>
          <span className={styles.pitstopText}>model, condition,</span>
          <span> and </span>
          <span className={styles.pitstopText}>price range.</span>
        </p>
      </div>
    </div>
  );
};

export default SparePartsMain;
