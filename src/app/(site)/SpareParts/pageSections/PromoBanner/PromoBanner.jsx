"use client";

import React from 'react';
import styles from './PromoBanner.module.css';

const PromoBanner = () => {
    // NOTE: Using a dynamic path for the car image, adjust if needed
const carImageUrl = "SpareAssets/yellow_sports_car.jpg";
    return (
        <div className={styles.bannerContainer}>
            <div className={styles.contentWrapper}>
                
                {/* Text Content Area (Left Side) */}
                <div className={styles.textContent}>
                    {/* H2: Winter ready? (Dark text) */}
                    <h2 className={styles.headingPrimary}>
                        Winter ready?
                    </h2>
                    
                    {/* H1: Get your snowmobile parts now. (Highlighted text) */}
                    <h1 className={styles.headingSecondary}>
                        Get your snowmobile parts now.
                    </h1>
                    
                    {/* Input Form */}
                    <div className={styles.formContainer}>
                        <input
                            type="email"
                            placeholder="Email address"
                            className={styles.emailInput}
                        />
                        <button className={styles.offerButton}>
                            Get a Special Offer
                        </button>
                    </div>
                </div>

                {/* Image Area (Right Side) */}
                <div className={styles.imageWrapper}>
                    {/* Image of the yellow sports car */}
                    <img
                        src={carImageUrl} 
                        alt="Yellow sports car kicking up dust"
                        className={styles.carImage}
                        // Fallback image in case the source fails
                        onError={(e) => {
                            e.target.onerror = null; 
                            e.target.src = "https://placehold.co/600x400/fff/000?text=Car+Image+Unavailable";
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default PromoBanner;