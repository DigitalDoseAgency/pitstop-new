import React from "react";
import styles from "./OurServices.module.css";
import OurServicesMobile from "./OurServicesMobile";
const serviceData = [
  {
    img: "/ServicesAssets/Profile/cardBasic.png",
    title: "Basic Services",
  },
  {
    img: "/ServicesAssets/Profile/cardMaintenance.png",
    title: "Maintenance & Repairs",
  },
  {
    img: "/ServicesAssets/Profile/cardElectrical.png",
    title: "Electrical & Advanced Services",
  },
  {
    img: "/ServicesAssets/Profile/cardBodyPaint.png",
    title: "Body & Paint Services",
  },
];
const OurServices = () => {
  return (
    <>
    <div className={styles.Desktop}>

    <div className={styles.container}>
      <h2 className={styles.heading}>
        Our <span className={styles.highlight}>Services</span>
      </h2>
      <p className={styles.description}>
        Carzilla Auto Service is a professional car service center dedicated to
        delivering top-quality automotive care. We specialize in a wide range
        of services, including maintenance, repairs, diagnostics, detailing,
        and doorstep car servicing. With expert technicians and modern
        equipment, we ensure that every vehicle receives premium treatment. Our
        commitment is to provide reliable, efficient, and customer-centric
        solutions, making car care hassle-free and seamless. At Carzilla Auto
        Service, your car gets the best—because we do 100% car!
      </p>
      {/* Service Cards */}
      <div className={styles.cardContainer}>
        {serviceData.map((service, index) => (
          <div key={index} className={styles.card}>
            <img
              src={service.img}
              alt={service.title}
              className={styles.image}
              />
            <p className={styles.title}>{service.title}</p>
          </div>
        ))}
      </div>
    </div>
        </div>
        <div className={styles.Mobile}>
          <OurServicesMobile/>
        </div>
              </>
  );
};

export default OurServices;
