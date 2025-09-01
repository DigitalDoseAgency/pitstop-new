'use client'
import styles from './howItWorks.module.css'
import Image from 'next/image'
import car1 from '../../../../../public/BuyAndSellAssets/how-it-works/car1.jpg'
import car2 from '../../../../../public/BuyAndSellAssets/how-it-works/car2.jpg'

// React icons for yellow step icons
import { FaSearch, FaBalanceScale, FaPhoneAlt, FaCalendarAlt, FaHandshake, FaListAlt, FaEnvelopeOpenText, FaComments, FaCheckCircle } from "react-icons/fa";

const iconStyle = {
  color: "#FFf", // yellow
  background: "transparent",
  width: "30px",
  height: "30px",
  display: "block"
};

const HowItWorks = () => {
  return (
    <div className={styles['how-it-works-section']}>
      <h1 className={styles['how-it-works-heading']}>
        How It <span className={styles.highlight}>Works</span>
      </h1>

      {/* For Buyers Section */}
      <div className={styles['buyers-section']}>
        <div className={styles['buyers-content']}>
          <div className={styles['buyers-image']}>
            <Image
              src={car1}
              alt="Luxury car for buyers"
              width={600}
              height={400}
              className={styles['section-image']}
            />
          </div>
          <div className={styles['buyers-steps']}>
            <h2>For Buyers</h2>
            <div className={styles['steps-container']}>
              <div className={styles.step}>
                <div className={styles['step-icon']}>
                  <FaSearch style={iconStyle} />
                </div>
                <div className={styles['step-content']}>
                  <h3>Search & Filter</h3>
                  <p>Narrow down your options with advanced search tools</p>
                </div>
              </div>

              <div className={styles.step}>
                <div className={styles['step-icon']}>
                  <FaBalanceScale style={iconStyle} />
                </div>
                <div className={styles['step-content']}>
                  <h3>View & Compare</h3>
                  <p>Compare multiple listings to make an informed decision</p>
                </div>
              </div>

              <div className={styles.step}>
                <div className={styles['step-icon']}>
                  <FaPhoneAlt style={iconStyle} />
                </div>
                <div className={styles['step-content']}>
                  <h3>Contact Seller</h3>
                  <p>Get in touch with seller instantly</p>
                </div>
              </div>

              <div className={styles.step}>
                <div className={styles['step-icon']}>
                  <FaCalendarAlt style={iconStyle} />
                </div>
                <div className={styles['step-content']}>
                  <h3>Schedule Viewing</h3>
                  <p>Pick a date and time to see the car in person</p>
                </div>
              </div>

              <div className={styles.step}>
                <div className={styles['step-icon']}>
                  <FaHandshake style={iconStyle} />
                </div>
                <div className={styles['step-content']}>
                  <h3>Complete the deal</h3>
                  <p>Seal the deal with smooth transaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* For Sellers Section */}
      <div className={styles['sellers-section']}>
        <div className={styles['sellers-content']}>
          <div className={styles['sellers-steps']}>
            <h2>For Sellers</h2>
            <div className={styles['steps-container']}>
              <div className={styles.step}>
                <div className={styles['step-icon']}>
                  <FaListAlt style={iconStyle} />
                </div>
                <div className={styles['step-content']}>
                  <h3>List Your Vehicle</h3>
                  <p>Create a listing and reach potential buyers</p>
                </div>
              </div>

              <div className={styles.step}>
                <div className={styles['step-icon']}>
                  <FaEnvelopeOpenText style={iconStyle} />
                </div>
                <div className={styles['step-content']}>
                  <h3>Receive Enquiries</h3>
                  <p>Get instant buyer interest and offers</p>
                </div>
              </div>

              <div className={styles.step}>
                <div className={styles['step-icon']}>
                  <FaComments style={iconStyle} />
                </div>
                <div className={styles['step-content']}>
                  <h3>Chat & Negotiate</h3>
                  <p>Communicate directly to close the best deal</p>
                </div>
              </div>

              <div className={styles.step}>
                <div className={styles['step-icon']}>
                  <FaCheckCircle style={iconStyle} />
                </div>
                <div className={styles['step-content']}>
                  <h3>Finalize the Sale</h3>
                  <p>Complete the transaction with ease</p>
                </div>
              </div>
            </div>
          </div>
          <div className={styles['sellers-image']}>
            <Image 
              src={car2}
              alt="Luxury car for sellers"
              width={600}
              height={400}
              className={styles['section-image']}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HowItWorks;