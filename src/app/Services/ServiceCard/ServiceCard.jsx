"use client";
import React from "react";
import styles from "./ServiceCard.module.css";
import CarServiceMobile from "./ServiceCardMobile";

const ServiceCard = ({
  id,
  image,
  name,
  address,
  timing,
  rating,
  features,
  onViewProfile,   // ✅ function prop
  onBook,          // ✅ function prop
}) => {
  return (
    <>
      <div className={styles.desktopView}>
        <div className={styles.card}>
          <div className={styles.left}>
            <img src={image} alt={name} className={styles.image} />
          </div>

          <div className={styles.right}>
            <div className={styles.header}>
              <h2 className={styles.name}>{name}</h2>
              <div className={styles.rating}>
                {[...Array(rating)].map((_, i) => (
                  <span key={i} className={styles.icon}>
                    {/* Star SVG */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                    >
                      <path
                        d="M10.8992 1.36525C11.4963 0.319761 13.0037 0.319759 13.6008 1.36525L16.3788 6.22949C16.5999 6.61674 16.9766 6.89045 17.4133 6.98112L22.8979 8.11998C24.0767 8.36477 24.5425 9.79841 23.7327 10.6893L19.965 14.8345C19.665 15.1645 19.5211 15.6073 19.5698 16.0506L20.1815 21.6187C20.313 22.8155 19.0935 23.7016 17.9959 23.2067L12.8894 20.9043C12.4828 20.721 12.0172 20.721 11.6106 20.9043L6.50408 23.2067C5.40651 23.7015 4.18698 22.8155 4.31845 21.6187L4.93016 16.0506C4.97886 15.6073 4.83496 15.1645 4.53501 14.8345L0.767278 10.6893C-0.0425371 9.79841 0.423284 8.36477 1.60211 8.11998L7.08672 6.98112C7.52336 6.89045 7.90009 6.61674 8.12125 6.22949L10.8992 1.36525Z"
                        fill="#FFD029"
                      />
                    </svg>
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.detailsRow}>
              <div className={styles.detail}>
                {/* Location Icon */}
                <span className={styles.icon}>📍</span>
                <span>{address}</span>
              </div>
              <div className={styles.detail}>
                {/* Clock Icon */}
                <span className={styles.icon}>⏰</span>
                <span>Timings – {timing}</span>
              </div>
            </div>

            <div className={styles.features}>
              {features.map((feature, index) => (
                <span key={index} className={styles.feature}>
                  {feature}
                </span>
              ))}
            </div>

            <div className={styles.buttons}>
              {/* ✅ Button actions come from props */}
              <button
                className={styles.viewBtn}
                onClick={() => onViewProfile?.(id)}
              >
                View Profile
              </button>

              <button
                className={styles.bookBtn}
                onClick={() => onBook?.(id)}
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <div className={styles.mobileView}>
        <CarServiceMobile
          id={id}
          image={image}
          name={name}
          address={address}
          timing={timing}
          rating={rating}
          features={features}
          onViewProfile={onViewProfile} // ✅ pass handlers down
          onBook={onBook}
        />
      </div>
    </>
  );
};

export default ServiceCard;
