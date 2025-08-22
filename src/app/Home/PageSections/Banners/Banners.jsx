"use client";
import React, { useState } from "react";
import styles from "./banners.module.css";

const Banners = () => {
  const [images] = useState([
    { src: "/HomeAssets/Banners/Image1.png", btnText: "BUY NOW" },
    { src: "/HomeAssets/Banners/image2.png", btnText: "BUY NOW" },
  ]);

  return (
    <div className={styles.bannerContainer}>
      {images.map((img, index) => (
        <div key={index} className={styles.bannerCard}>
          <img src={img.src} alt={`banner-${index}`} className={styles.bannerImage} />
          <div className={styles.bannerContent}>
            <button className={styles.bannerButton}>{img.btnText}</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Banners;
