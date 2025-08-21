import React from 'react';
import styles from './GuideHero.module.css';

const GuideHero = () => {
  return (
    <div className={styles.heroContainer}>
      <div className={styles.heroContent}>
        <h1 className={styles.title}>Car Stopped?</h1>
        <h2 className={styles.subtitle}>Request a Tow in Seconds</h2>
        <p className={styles.description}>
          Whether you're stuck on the highway or at home, request a tow anytime, anywhere. 
          Track your driver's location in real-time and get help when you need it.
        </p>
        <button className={styles.ctaButton}>
          Request Tow Now
          <span className={styles.arrow}>→</span>
        </button>
      </div>
    </div>
  );
};

export default GuideHero;
