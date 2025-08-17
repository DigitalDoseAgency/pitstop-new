"use client";
import React, { useState } from 'react';
import styles from './Rentdetails.module.css';
import RentCard from '@/components/ResuableCards/RentCard/RentCard';
import { IoLocationSharp } from "react-icons/io5";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { TbAutomaticGearboxFilled } from "react-icons/tb";
import { RiStarSFill } from "react-icons/ri";
import { FaRegCircleCheck } from "react-icons/fa6";
import { IoHourglassOutline } from "react-icons/io5";

const Rentdetails = ({ onGoBack }) => {
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  return (
    <div className={styles.container}>
      <button onClick={onGoBack} className={styles.backButton}>&lt; Back to Listings</button>

      <div className={styles.filterContainer}>
        <div className={styles.filterInputGroup}>
          <IoLocationSharp color="#ffc107" className={styles.filterIcon} />
          <input
            type="text"
            placeholder="Location"
            className={styles.filterInput}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <div className={styles.dateFilterGroup}>
          <input
            type="text"
            onFocus={(e) => e.target.type = 'date'}
            onBlur={(e) => e.target.type = 'text'}
            placeholder="Start Date"
            className={styles.dateInput}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div className={styles.dateFilterGroup}>
          <input
            type="text"
            onFocus={(e) => e.target.type = 'date'}
            onBlur={(e) => e.target.type = 'text'}
            placeholder="End Date"
            className={styles.dateInput}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
      </div>

      {/* Back button at the top */}

      {/* Image Gallery Section */}
      <div className={styles.imageGallery}>
        <div className={styles.mainImage}>
          {/* Main image - removed hardcoded width and height for responsiveness */}
          <img src="/RentAssets/car1.png" alt="Rolls Royce Ghost Main" />
        </div>
        <div className={styles.thumbnailImages}>
          {/* Thumbnail images, now stacked on the right and responsive */}
          <img src="/RentAssets/car2.png" alt="Thumbnail 1" />
          <img src="/RentAssets/car3.png" alt="Thumbnail 2" />
        </div>
      </div>

      {/* Details Header Section */}
      <div className={styles.detailsHeader}>
        <div className={styles.hostInfo}>
          <p className={styles.hostName}>Host Name - Aadarsh Maurya</p>
          <h1 className={styles.carName}>Rolls Royce Ghost</h1>
        </div>
        <div className={styles.carTags}>
          <span className={styles.tag}> <IoLocationSharp color="#ffc107"/> UAE Dubai</span>
          <span className={styles.tag}> <BsFillFuelPumpFill color="#ffc107"/> Petrol</span>
          <span className={styles.tag}> <TbAutomaticGearboxFilled color="#ffc107"/> Automatic</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={styles.mainContent}>
        {/* Left Column */}
        <div className={styles.leftColumn}>
          {/* Ratings & Reviews Section */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Ratings & Reviews</h2>
            <div className={styles.ratingSummary}>
              <span className={styles.ratingValue}>5.0</span>
              <div className={styles.stars}>
<span style={{ display: 'flex', gap: '4px' }}>
  <RiStarSFill />
  <RiStarSFill />
  <RiStarSFill />
  <RiStarSFill />
  <RiStarSFill />
</span>
              </div>
              <p className={styles.basedOn}>Based On 2 Trips</p>
            </div>
            <div className={styles.userReview}>
              <div className={styles.userAvatar}>
                <img src="https://placehold.co/40x40/cccccc/000000?text=U" alt="User Avatar" />
              </div>
              <div className={styles.reviewText}>
                <p className={styles.userName}>Trusted User</p>
                <p className={styles.reviewComment}>Over 14.5k happy users all over the world</p>
              </div>
            </div>
            <div className={styles.userReview}>
              <div className={styles.userAvatar}>
                <img src="https://placehold.co/40x40/cccccc/000000?text=U" alt="User Avatar" />
              </div>
              <div className={styles.reviewText}>
                <p className={styles.userName}>Trusted User</p>
                <p className={styles.reviewComment}>Over 14.5k happy users all over the world</p>
              </div>
            </div>
          </div>

          {/* Features & Specs Section */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Features & Specs</h2>
            <div className={styles.featuresGrid}>
              <div className={styles.featureItem}><FaRegCircleCheck color="#ffc107"/> Spare Tyre</div>
              <div className={styles.featureItem}><FaRegCircleCheck color="#ffc107"/> Anti-Lock Braking Systems</div>
              <div className={styles.featureItem}><FaRegCircleCheck color="#ffc107"/> ADAS</div>
              <div className={styles.featureItem}><FaRegCircleCheck color="#ffc107"/> 2 Side Airbags</div>
              <div className={styles.featureItem}><FaRegCircleCheck color="#ffc107"/> 2 Front Airbags</div>
              <div className={styles.featureItem}><FaRegCircleCheck color="#ffc107"/> Reverse Camera</div>
              <div className={styles.featureItem}><FaRegCircleCheck color="#ffc107"/> Toolkits</div>
              <div className={styles.featureItem}><FaRegCircleCheck color="#ffc107"/> Traction Control</div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.rightColumn}>
          {/* Trip Price Section */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Trip Price</h2>
            <div className={styles.priceDetail}>
              <span>Trip Time</span>
              <span>4 Days</span>
            </div>
            <div className={styles.priceDetail}>
              <span>Trip Protection <span className={styles.changeFee}>Change Fee</span></span>
              <span>₹ 409</span>
            </div>
            <div className={styles.totalPrice}>
              <span>Total Price</span>
              <span>₹ 2,399</span>
              <a href="#" className={styles.viewDetailsLink}>View Details</a>
            </div>
            <button className={styles.proceedButton}>Proceed To Pay</button>
          </div>

          {/* Car Location Section */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>CAR LOCATION</h2>
            <p className={styles.locationAddress}>
              GRIX Auto Infrastructure No D1, Bandiappa colony, new
              Bangalore road, Old Madras Rd, Krishnarajapuram, Old
              India 421002
            </p>
            <p className={styles.distance}>1.7 KM Away</p>
            <button className={styles.directionButton}>Get Direction</button>
          </div>
        </div>
      </div>
      
      {/* Travel Insurance Section - Now a full-width block */}
      <div className={styles.travelInsuranceSection}>
        <h2 className={styles.sectionTitle}>TRAVEL INSURANCE</h2>
        <button className={styles.proceedBookButton}>Proceed To Book</button>
      </div>

      {/* Cancellation and Policies - Side-by-side */}
      <div className={styles.cancellationAndPolicies}>
        {/* Cancellation process section */}
        <div className={styles.cancellationSection}>
          <h2 className={styles.sectionTitle}>Cancellation process<IoHourglassOutline color="#ffc107"/></h2>
          <p className={styles.cancellationText}>
            <span className={styles.highlight}>Cancellation Fee:</span> 50% of the trip amount or INR 4000 (whichever is lower)<br />
            <span className={styles.highlight}>Valid Until:</span> 22 Mar 2025, 02:00 AM<br />
            <span className={styles.highlight}>Post Deadline:</span> Full booking amount will be charged for cancellations
          </p>
          <p className={styles.cancellationNote}>
            Important: Cancellations must be made before the cutoff to qualify for a partial refund
          </p>
        </div>

        {/* Policies & Agreement Section */}
        <div className={styles.policiesAgreementSection}>
          <h2 className={styles.sectionTitle}>Policies & Agreement</h2>
          <label className={styles.checkboxContainer}>
            <input type="checkbox" />
            <span className={styles.checkmark}></span>
            I hereby agree to the terms and conditions of the Lease Agreement with host
          </label>
          <a href="#" className={styles.viewDetailsLink}>View Details</a>
        </div>
      </div>

      {/* Similar Listings Section with RentCard */}
      <div className={styles.similarListings}>
        <h2 className={styles.similarTitle}>Similar Listings</h2>
        <div className={styles.similarCardsContainer}>
          <RentCard />
          <RentCard />
          <RentCard />
        </div>
      </div>
    </div>
  );
};

export default Rentdetails;