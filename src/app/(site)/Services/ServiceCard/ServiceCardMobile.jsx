import React from "react";
import styles from "./ServiceCardMobile.module.css";
import { FaMapMarkerAlt, FaClock } from "react-icons/fa";

function CarServiceMobile({
  id,
  image,
  name,
  address,
  timing,
  price,
  features,
  onViewProfile, // ✅ prop
  onViewMap,     // ✅ prop
  onBook,        // optional (if needed)
}) {
  return (
    <div className={styles.mobilecard}>
      {/* Top Section */}
      <div className={styles.mobiletopSection}>
        {/* Image */}
        <img src={image} alt={name} className={styles.mobileimage} />

        {/* Right Content */}
        <div className={styles.mobilecontent}>
          <h2 className={styles.mobiletitle}>{name}</h2>

          {/* Address */}
          <div className={styles.mobileinfo}>
            <span className={styles.mobileiconCircle}>
              <FaMapMarkerAlt className={styles.mobileicon} />
            </span>
            <span className={styles.mobiletext}>{address}</span>
          </div>

          {/* Timing */}
          <div className={styles.mobileinfo}>
            <span className={styles.mobileiconCircle}>
              <FaClock className={styles.mobileicon} />
            </span>
            <span className={styles.mobiletext}>{timing}</span>
          </div>

          {/* Price */}
          {price && <div className={styles.mobileprice}>{price}</div>}
        </div>
      </div>

      {/* Services Section */}
      <div className={styles.mobileservicesBox}>
        <span className={styles.mobileservicesLabel}>Services</span>
        <p className={styles.mobileservicesText}>
          {features && features.join(" | ")}
        </p>
      </div>

      {/* Buttons */}
      <div className={styles.mobilebuttonsContainer}>
        <button
          className={styles.mobileoutlinedButton}
          onClick={() => onViewMap?.(id)}   // ✅ callback
        >
          View on Maps
        </button>

        <button
          className={styles.mobilefilledButton}
          onClick={() => onViewProfile?.(id)} // ✅ callback
        >
          View Profile
        </button>
      </div>
    </div>
  );
}

export default CarServiceMobile;
