"use client";
import React from "react";
import styles from "./guideEnd.module.css";

import Image from "next/image";
import appStore from "./assets/Group.png";
import playStore from "./assets/button.svg";
import phoneImage from "./assets/image.png";
import EndView from "./assets/EndView.png";
import { useState, useEffect } from "react";

const GuideEnd = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (isMobile) {
    return (
      <div className={styles.container}>
        <Image src={EndView} alt="End View" layout="responsive" />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.innerBox}>
        <div className={styles.content}>
          <h2>Download Now!!</h2>
          
          <div className={styles.storeButtons}>
            <a href="https://apps.apple.com/app/apple-store/id375380948" target="_blank" rel="noopener noreferrer">
              <Image src={appStore} alt="App Store" width={120} height={40} />
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.example.app" target="_blank" rel="noopener noreferrer">
              <Image src={playStore} alt="Google Play" width={140} height={40} />
            </a>
          </div>
        </div>
        <div className={styles.imageContainer}>
          <div className={styles.phoneBackground}></div>
          <Image src={phoneImage} alt="Phone" width={200} height={400} />
        </div>
      </div>
    </div>
  );
};

export default GuideEnd;
