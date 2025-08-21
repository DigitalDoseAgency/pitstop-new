import React from 'react';
import styles from './BottomBanner.module.css'; // Import BottomBanner-specific styles

// BottomBanner Component
const BottomBanner = () => {
  return (
    <div className={styles.bannerContainer}>
      {/* Background image placeholder 
      <img
        src="https://placehold.co/1920x400/333333/FFFFFF?text=Luxury+Car+Background"
        alt="Luxury Car Background"
        className={styles.backgroundImage}
        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x400/333333/FFFFFF?text=Luxury+Car+Background'; }}
      />
      */}

      {/* Red chevron overlay */}
      <div className={styles.chevronOverlay}>
        <div className={styles.chevronWrapper}>
          {/* Large red chevron shapes */}
          <div className={`${styles.chevron} ${styles.chevron1}`}></div>
          <div className={`${styles.chevron} ${styles.chevron2}`}></div>
          <div className={`${styles.chevron} ${styles.chevron3}`}></div>

          {/* Content overlaying the chevrons */}
          <div className={styles.contentOverlay}>
            <h1 className={styles.mainHeading}>
              RENT
            </h1>
            <h1 className={styles.mainHeading}>
              LUXURY CAR
            </h1>
            <p className={styles.subText}>
              DRIVE YOUR WAY TO FREEDOM, RENT A CAR TODAY!
            </p>
            <button className={styles.bookNowButton}>
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomBanner;
