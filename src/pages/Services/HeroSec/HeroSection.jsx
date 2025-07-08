// HeroSection.jsx
import React from 'react';
import styles from './HeroSection.module.css'; // Import the CSS module

const HeroSection = () => {
  return (
    <div className={styles.heroSection}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Book an <span className={styles.highlight}>Inspection</span> or <span className={styles.highlight}>Service</span><br />
          at Trusted Garages
        </h1>
        <p className={styles.description}>
          Choose the garage that best meets your needs, and book a service in
          just a few clicks.
        </p>
      </div>
    </div>
  );
};

export default HeroSection;