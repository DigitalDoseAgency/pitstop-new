import React from "react";
import styles from "./ServiceCard.module.css";
import CarServiceMobile from "./ServiceCardMobile";
const ServiceCard = ({ image, name, address, timing, rating, features }) => {
  return (
    <>
      <div className={styles.desktopView }>
        <div className={styles.card}>
          <div className={styles.left}>
            <img src={image} alt={name} className={styles.image} />
          </div>

          <div className={styles.right}>
            <div className={styles.header}>
              <h2 className={styles.name}>{name}</h2>
              <div className={styles.rating}>
                {/* PLACE BADGE ICON SVG HERE */}
                <span className={styles.icon}>{/* BadgeIcon */}</span>
                {[...Array(rating)].map((_, i) => (
                  <span key={i} className={styles.icon}>
                    {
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
                    }
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.detailsRow}>
              <div className={styles.detail}>
                {/* PLACE LOCATION ICON SVG HERE */}
                <span className={styles.icon}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="25"
                    viewBox="0 0 19 25"
                    fill="none"
                  >
                    <path
                      d="M9.5 0C4.25541 0 0 3.59989 0 8.03571C0 15.1786 9.5 25 9.5 25C9.5 25 19 15.1786 19 8.03571C19 3.59989 14.7446 0 9.5 0ZM9.5 12.5C8.74843 12.5 8.01374 12.2905 7.38883 11.8981C6.76393 11.5057 6.27687 10.9479 5.98926 10.2953C5.70164 9.6427 5.62639 8.92461 5.77302 8.23182C5.91964 7.53903 6.28155 6.90266 6.81299 6.40319C7.34443 5.90372 8.02153 5.56357 8.75866 5.42577C9.49578 5.28796 10.2598 5.35869 10.9542 5.629C11.6486 5.89931 12.242 6.35707 12.6596 6.94439C13.0771 7.53171 13.3 8.22221 13.3 8.92857C13.2989 9.87546 12.8982 10.7833 12.1858 11.4528C11.4734 12.1224 10.5075 12.499 9.5 12.5Z"
                      fill="#F4B520"
                    />
                  </svg>
                </span>
                <span>{address}</span>
              </div>
              <div className={styles.detail}>
                {/* PLACE CLOCK ICON SVG HERE */}
                <span className={styles.icon}>
                  {
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="19"
                      height="25"
                      viewBox="0 0 19 25"
                      fill="none"
                    >
                      <path
                        d="M9.5 0C4.25541 0 0 3.59989 0 8.03571C0 15.1786 9.5 25 9.5 25C9.5 25 19 15.1786 19 8.03571C19 3.59989 14.7446 0 9.5 0ZM9.5 12.5C8.74843 12.5 8.01374 12.2905 7.38883 11.8981C6.76393 11.5057 6.27687 10.9479 5.98926 10.2953C5.70164 9.6427 5.62639 8.92461 5.77302 8.23182C5.91964 7.53903 6.28155 6.90266 6.81299 6.40319C7.34443 5.90372 8.02153 5.56357 8.75866 5.42577C9.49578 5.28796 10.2598 5.35869 10.9542 5.629C11.6486 5.89931 12.242 6.35707 12.6596 6.94439C13.0771 7.53171 13.3 8.22221 13.3 8.92857C13.2989 9.87546 12.8982 10.7833 12.1858 11.4528C11.4734 12.1224 10.5075 12.499 9.5 12.5Z"
                        fill="#F4B520"
                      />
                    </svg>
                  }
                </span>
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
              <button className={styles.viewBtn}>View Profile</button>
              <button className={styles.bookBtn}>Book Appointment</button>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.mobileView}>
        <CarServiceMobile
          image={image}
          name={name}
          address={address}
          timing={timing}
          rating={rating}
          features={features}
        />
      </div>
    </>
  );
};

export default ServiceCard;
