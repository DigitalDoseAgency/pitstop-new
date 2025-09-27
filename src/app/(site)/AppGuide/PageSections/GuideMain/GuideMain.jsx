import React from 'react';
import styles from './guideMain.module.css';
import { FaClock, FaTruckTow, FaPhone } from 'react-icons/fa';
import { GiTowTruck } from "react-icons/gi";

const GuideMain = () => {
  return (
    <div className={styles.mainContainer}>
      {/* =======================
          Section 1: How It Works
          ======================== */}
      <section className={styles.howItWorksSection}>
        <div className={styles.guideContainer}>
          {/* Column for steps 1 and 3 */}
          <div className={styles.leftColumn}>
            {/* Step 1 */}
            <div className={styles.stepBox}>
              <div className={styles.stepNumber}>1</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>Download Pitstop App</h3>
                <p className={styles.stepText}>
                  Enter your vehicle's location and issue.
                </p>
              </div>
            </div>
            {/* Step 3 */}
            <div className={styles.stepBox}>
              <div className={styles.stepNumber}>3</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>Track Your Tow</h3>
                <p className={styles.stepText}>
                  See the driver's ETA in real-time.
                </p>
              </div>
            </div>
          </div>

          {/* The main mobile phone image in the center */}
          <div className={styles.mobileImageContainer}>
            <img
              src="GuideAssets/mobile.png"
              alt="Mobile app screen showing a tow car service interface."
              className={styles.mobileAppImage}
            />
          </div>

          {/* Column for steps 2 and 4 */}
          <div className={styles.rightColumn}>
            {/* Step 2 */}
            <div className={styles.stepBox}>
              <div className={styles.stepNumber}>2</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>Request a Tow</h3>
                <p className={styles.stepText}>
                  Enter your vehicle’s location and issue.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className={styles.stepBox}>
              <div className={styles.stepNumber}>4</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>Get Help</h3>
                <p className={styles.stepText}>
                  Driver arrives and takes your car to the desired location.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================
          Section 2: Towing Made Easy
          ======================== */}
      <section className={styles.towingEasySection}>
        <div className={styles.towingContent}>
          <div className={styles.towingTextContent}>
            <h2 className={styles.towingTitle}>Towing Made Easy -<br />Any Vehicle, Anytime</h2>
            <p className={styles.towingDescription}>
              We provide trusted towing and special care for everything from two-wheelers to heavy vehicles, making sure every ride keeps moving without hassle.
            </p>
            {/* The buttons are now inside the main content section */}
            <div className={styles.towingButtons}>
              <button className={styles.towingButton}>
                <span className={styles.buttonIcon}><FaClock /></span>
                Less than 30 MIN to reach at your place
              </button>
              <button className={styles.towingButton}>
                <span className={styles.buttonIcon}><GiTowTruck />
                </span>
                24x7 EMERGENCY Towing Service
              </button>
              <button className={styles.towingButton}>
                <span className={styles.buttonIcon}><FaPhone /></span>
                EMERGENCY CALL
              </button>
            </div>
          </div>
          <div className={styles.towingImageContainer}>
            <img
              src="GuideAssets/truck.png"
              alt="A towing truck with a car on its platform."
              className={styles.truckImage}
            />
          </div>
        </div>
      </section>

      {/* =======================
          Section 3: Download Now
          ======================== */}
      <section className={styles.downloadNowSection}>
        <div className={styles.downloadContent}>
          <div className={styles.downloadTextContent}>
            <h2 className={styles.downloadTitle}>Download Now!!</h2>
            <div className={styles.appStoreLinks}>
              <a href="#">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="Download on the App Store"
                  className={styles.appStoreButton}
                />
              </a>
              <a href="#">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  className={styles.appStoreButton}
                />
              </a>
            </div>
          </div>
          <div className={styles.downloadImageContainer}>
            <img
              src="GuideAssets/mobile.png"
              alt="Mobile phone with app screenshots."
              className={styles.downloadMobileImage}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default GuideMain;
