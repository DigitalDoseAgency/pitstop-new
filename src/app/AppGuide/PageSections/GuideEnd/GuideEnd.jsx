"use client";
import React from "react";
import styles from "./guideEnd.module.css";

const GuideEnd = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2>Download Now!!</h2>
        <p>Send a link via SMS to install the app</p>
        <div className={styles.inputGroup}>
          <input type="text" placeholder="+91" />
          <button>GET APP LINK</button>
        </div>
        <div className={styles.storeButtons}>
          {/* App Store and Google Play buttons will go here */}
        </div>
      </div>
      <div className={styles.imageContainer}>
        {/* Phone image will go here */}
      </div>
    </div>
  );
};

export default GuideEnd;
