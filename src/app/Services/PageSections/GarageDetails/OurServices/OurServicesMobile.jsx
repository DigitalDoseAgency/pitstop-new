import React from "react";
import styles from "./OurServicesMobile.module.css";

const services = [
  {
    id: 1,
    title: "Basic Services",
    image: "/ServicesAssets/Profile/cardBasic.png",
  },
  {
    id: 2,
    title: "Maintenance",
    image: "/ServicesAssets/Profile/cardMaintenance.png",
  },
  {
    id: 3,
    title: "Engine Repair",
    image: "/ServicesAssets/Profile/cardElectrical.png",
  },
  {
    id: 4,
    title: "Car Wash",
    image: "/ServicesAssets/Profile/cardBodyPaint.png",
  },
];

const OurServicesMobile = () => {
  return (
    <div className={styles.servicesSection}>
      <h2 className={styles.heading}>
        Our <span>Services</span>
      </h2>

      <div className={styles.cardContainer}>
        {services.map((service) => (
          <div key={service.id} className={styles.card}>
            <img
              src={service.image}
              alt={service.title}
              className={styles.cardImage}
            />
            <h3 className={styles.cardTitle}>{service.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurServicesMobile;
