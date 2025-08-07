"use client";
import Image from "next/image";
import styles from './hero.module.css';

const HeroSection = () => {
  return (
    <div className={styles.wrapperRectangle479Parent}>
      {/* Next.js Image component for the background */}
      <Image
        src="/HomeAssets/SpareParts/HeroBg.png"
        alt="Background image for hero section"
        layout="fill"
        objectFit="cover"
        quality={100}
        priority
        className={styles.backgroundImage}
      />
      {/* Semi-transparent overlay for better text readability */}
      <div className={styles.overlay} />
      
      <div className={styles.findSparePartsContainer}>
        <span>Find Spare Parts for Your</span>
        <span className={styles.carOrBike}>
          <span className={styles.span}>{` `}</span>
          <span>Car or Bike</span>
        </span>
      </div>
      <div className={styles.fromEnginesToContainer}>
        <p className={styles.fromEnginesTo}>From Engines to Lights, We’ve Got Everything You Need!</p>
      </div>
    </div>
  );
};

export default HeroSection;
