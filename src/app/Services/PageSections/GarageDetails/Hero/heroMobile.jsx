import React from "react";
import styles from "./heroMobile.module.css";

const heroMobile = () => {
  return (
    <div className={styles.card}>
      {/* Header Image */}
      <div className={styles.header}>
        <img
          src="/ServicesAssets/Profile/heroImage.png"
          alt="Carzilla Auto Service"
          className={styles.headerImage}
        />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h2 className={styles.title}>
          <span className={styles.brand}>Carzilla</span> Auto Service
          <span className={styles.stars}>⭐⭐⭐⭐⭐</span>
        </h2>

        <h3 className={styles.sectionHeading}>About Us</h3>
        <p className={styles.about}>
          Carzilla Auto Service, serving since January 2000, offers expert
          maintenance and repairs for all car brands with 100% quality service.
        </p>

        {/* Info Section */}
        <div className={styles.infoGrid}>
          <div className={styles.infoBox}>
            <h4>Location</h4>
            <p>
              36 20C St - Al Quoz - Al Quoz Industrial Area 2 - <br />
              Dubai - United Arab Emirates
            </p>
          </div>
          <div className={styles.infoBox}>
            <h4>Time</h4>
            <p>
              Monday to Saturday <br />
              8 AM to 4 PM <br />
              ( Sunday Closed )
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className={styles.buttons}>
          <button className={styles.contactBtn}>Contact Us</button>
          <button className={styles.mapBtn}>View on Maps</button>
        </div>
      </div>
    </div>
  );
};

export default heroMobile;
