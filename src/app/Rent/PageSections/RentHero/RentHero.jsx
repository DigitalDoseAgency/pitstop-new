'use client'
import React from 'react';
import styles from './rentHero.module.css'; // Import the CSS module

const RentHero = () => {
  return (
    <div className={styles.heroContainer}>
      {/* Background Image Overlay */}
      <div className={styles.backgroundImageOverlay}></div>
    
      {/* Content */}
      <div className={styles.contentWrapper}>
        <h1 className={styles.title}>
          <span className={styles.highlightText}>Rent </span>a Vehicle That Fits{' '}
          Your<span className={styles.highlightText}> Needs</span>
        </h1>
        <p className={styles.description}>
          Whether you're looking for a short-term ride or something more
          long-term, we've got you covered. Search for the best rental prices,
          compare vehicle types, and book your ride with ease.
        </p>
      </div>
    </div>
  );
};

export default RentHero;

