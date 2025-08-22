"use client";
import React, { useState } from 'react';
import styles from './spareMain.module.css';
import Image from "next/image";
import SidebarFilter from '../../../../components/SidebarFilter/SidebarFilter';
import { RiArrowDropDownLine } from "react-icons/ri";

import SparePartsCard from '../../../../components/ResuableCards/SparePartsCard/SparePartsCard'; 

const SparePartsMain = () => {
  const [activeToggle, setActiveToggle] = useState('cars');
  const [isSortByOpen, setIsSortByOpen] = useState(false);
  const [sortOption, setSortOption] = useState('Relevance');

  const sortOptions = ['Relevance', 'Price (low to high)', 'Price (high to low)', 'Newest first', 'Oldest first'];
  
  const cardsData = [
    { id: 1 },
    { id: 2 },
    { id: 3 },
    { id: 4 },
    { id: 5 },
    { id: 6 },
    { id: 7 },
    { id: 8 },
    { id: 9 }
  ];

  return (
    <div>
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

      <div className={styles.mainContent}>
        <div className={styles.sideFilterBox}>
          <SidebarFilter />
        </div>
        
        <div className={styles.carCards}>
          {cardsData.map(card => (
            <SparePartsCard 
              key={card.id}
              image={card.image}
              title={card.title}
              price={card.price}
              condition={card.condition}
              compatible={card.compatible}
              location={card.location}
              dealer={card.dealer}
              tags={card.tags}
            />
          ))}
        </div>
      </div>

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
