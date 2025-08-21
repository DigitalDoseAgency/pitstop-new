import React from "react";
import styles from "./hero.module.css";
import { FaStar, FaRegStar } from "react-icons/fa";
import HeroMobile from "./heroMobile";
const CarServiceCard = () => {
  return (
    <>
      <div className={styles.desktopHero}>
        <div className={styles.container}>
          {/* Left side - Image */}
          <div className={styles.imageSection}>
            <img
              src="/ServicesAssets/Profile/heroImage.png" // Replace with your actual image path
              alt="Car Service Center"
              className={styles.image}
            />
          </div>

          {/* Right side - Content */}
          <div className={styles.contentSection}>
            <h1 className={styles.title}>
              <span className={styles.highlight}>Carzilla</span> Auto Service
            </h1>

            {/* Stars */}
            <div className={styles.stars}>
              <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar />
            </div>

            {/* About Us */}
            <h3 className={styles.aboutTitle}>About Us</h3>
            <p className={styles.description}>
              Serving customers since January 2000, Carzilla Auto Service has
              built a trusted reputation for delivering top-notch car
              maintenance and repair services. With over two decades of hands-on
              experience, we specialize in servicing all car brands and models,
              ensuring your vehicle receives the attention it deserves. Whether
              it’s routine maintenance, engine diagnostics, brake repair,
              suspension work, or .
            </p>

            {/* Button */}
            <button className={styles.contactBtn}>Contact Us</button>
          </div>
        </div>
      </div>
      <div className={styles.mobileHero}>
        <HeroMobile />
      </div>
    </>
  );
};

export default CarServiceCard;
