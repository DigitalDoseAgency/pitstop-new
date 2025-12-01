"use client";

import React from 'react';
import styles from './HeroBanner.module.css';

const HeroBanner = () => {
    // Using the same pattern as PromoBanner
const carImageUrl = "./SpareAssets/redcar.jpg";

    return (
        <div className={styles.heroContainer}>
            {/* Left Side: Image */}
            <img 
                src={carImageUrl} 
                alt="Upgrade Every Drive" 
                className={styles.heroImage} 
                onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "https://placehold.co/700x400/f94d00/ffffff?text=High+Performance+Gear+Image";
                }}
            />

            {/* Right Side: Content */}
            <div className={styles.heroContent}>
                <h1 className={styles.headline}>
                    Upgrade Every Drive
                    <br />
                    <span className={styles.highlight}>with High-Performance Gear</span>
                </h1>
                
                <button className={styles.ctaButton}>
                    Read more
                </button>
            </div>
        </div>
    );
};

export default HeroBanner;