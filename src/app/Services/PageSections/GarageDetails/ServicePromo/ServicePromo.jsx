import React from "react";
import styles from "./ServicePromo.module.css";

const ServicePromo = () => {
  return (
    <div className={styles.container}>
      {/* Left Text Section */}
      <div className={styles.textSection}>
        <h3 className={styles.subTitle}>Mechanic at Your Door</h3>
        <h1 className={styles.mainTitle}>Fast, Professional, and 24/7</h1>
        <button className={styles.callBtn}>Call now</button>
      </div>

      {/* Right Image Card */}
     

      <div className={styles.imageCard}>
      <h3 className={styles.cardTitle}>Your Car,<br />Our Care</h3>
      <img
        src="/ServicesAssets/Profile/servicePromo.png"
        alt="Car"
        className={styles.carImage}
      />
    </div>
    </div>
  );
};

export default ServicePromo;
