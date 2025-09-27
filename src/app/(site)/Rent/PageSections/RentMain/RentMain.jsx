'use client'
import React, { useState } from 'react';
import styles from './rentMain.module.css'; // Import App-specific styles
import RentCard from '@/components/ResuableCards/RentCard/RentCard';

// Main App component
const App = () => {
  const [activeTab, setActiveTab] = useState('Self'); // State for "Self" vs "Driver" tab

  // Create a mock array of 6 items to loop through for the cards
  const cars = [1, 2, 3, 4, 5, 6];

  return (
    <div className={styles.appContainer}>
      {/* Filter Section - now without the Self/Driver toggle */}

      {/* Content Area with Title and Tab Section */}
      <div className={styles.contentArea}>
        <div className={styles.titleAndTabsWrapper}>
          {/* Self/Driver Toggle Section */}
          <div className={styles.toggleGroup}>
            <button
              className={`${styles.toggleButton} ${activeTab === 'Self' ? styles.activeToggle : ''}`}
              onClick={() => setActiveTab('Self')}
              data-tab="self" // Added data-tab attribute
            >
              Self
            </button>
            <button
              className={`${styles.toggleButton} ${activeTab === 'Driver' ? styles.activeToggle : ''}`}
              onClick={() => setActiveTab('Driver')}
              data-tab="driver" // Added data-tab attribute
            >
              Driver
            </button>
          </div>
          <h2 className={styles.heading}>
            <span className={styles.highlightText}>Book</span> your car or bike instantly with ease.
          </h2>
        </div>

        {/* Tab Content Area */}
        <div className={styles.tabContent}>
          {activeTab === 'Self' && (
            <div className={styles.tabPane}>
              {/* Use a loop to render 6 cards with 3 in each row */}
              <div className={styles.cardsGrid}>
                {cars.map((car, index) => (
                  <RentCard key={index} />
                ))}
              </div>
            </div>
          )}
          {activeTab === 'Driver' && (
            <div className={styles.tabPane}>
              <p>This is the content for Driver-Assisted options. Here you would list vehicles with a driver service.</p>
              {/* Add your driver-assisted specific cards/content here */}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
