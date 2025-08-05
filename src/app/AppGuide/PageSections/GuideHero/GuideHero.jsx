"use client";
import React from "react";
import Image from "next/image";
import bgImage from "./assets/Group542.png";
import styles from "./guideHero.module.css";

const GuideHero = () => {
  return (
    <div className={styles.container}>
      <Image
        src={bgImage}
        alt="Tow Truck Background"
        fill
        style={{ objectFit: "cover" }}
        className={styles.backgroundImage}
        priority
      />
      <div className={styles.content}>
        <h1 className={styles.titleSmall}>Car Stopped?</h1>
        <h1 className={styles.titleLarge}>Request a Tow in Seconds</h1>
        <p className={styles.description}>
          Whether you're stuck on the highway or at home, request
          <br />a tow anytime, anywhere. Track your driver’s location in <br />
          real-time and get help when you need it.
        </p>
        <button className={styles.button}>
          Request Tow Now
          <span className={styles.arrow}>&#8594;</span>
        </button>
      </div>
    </div>
  );
};

export default GuideHero;
