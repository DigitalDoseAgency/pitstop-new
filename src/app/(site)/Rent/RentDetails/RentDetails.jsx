"use client";
import React, { useState, useMemo } from "react";
import styles from "./Rentdetails.module.css";
import RentCard from "@/components/ResuableCards/RentCard/RentCard";
import { IoLocationSharp } from "react-icons/io5";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { TbAutomaticGearboxFilled } from "react-icons/tb";
import { RiStarSFill } from "react-icons/ri";
import { FaRegCircleCheck } from "react-icons/fa6";
import { IoHourglassOutline } from "react-icons/io5";

const Rentdetails = ({ onGoBack }) => {
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  

  // ✅ Calculate total days dynamically from user input
  const totalDays = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end - start;
    return diffTime > 0 ? Math.ceil(diffTime / (1000 * 60 * 60 * 24)) : 0;
  }, [startDate, endDate]);

  const detailsData = [
    {
      hostName: "Aadarsh Maurya",
      carName: "Rolls Royce Ghost",
      location: "UAE, Dubai",
      fuel: "Petrol",
      mode: "Automatic",
      ratingsAndReviews: [
        {
          rating: 2,
          reviews: [
            {
              username: "Trusted User",
              review: "Over 14.5k happy users all over the world",
              profilePhoto: "/RentAssets/car1.png",
            },
            {
              username: "Trusted User",
              review: "Over 14.5k happy users all over the world",
              profilePhoto: "/RentAssets/car1.png",
            },
          ],
        },
      ],
      tripPrice: {
        tripProtection: 409,
        perDay: 1000,
      },
      features: [
        "Spare Tyre",
        "Anti-Lock Braking System",
        "ADAS",
        "2 Side Airbags",
        "2 Front Airbags",
        "Reverse Camera",
        "Toolkits",
        "Traction Control",
      ],
      cancellationPolicy: {
        cancellationFee:
          "50% of the trip amount or INR 4000 (whichever is lower)",
        validUntil: "22 Mar 2025, 02:00 AM",
        postDeadline:
          "Full booking amount will be charged for cancellations",
      },
      images: [
        "/RentAssets/car1.png",
        "/RentAssets/car2.png",
        "/RentAssets/car3.png",
      ],
      address:
        "GRIX Auto Infrastructure No D1, Bandiappa colony, new Bangalore road, Old Madras Rd, Krishnarajapuram, Old India 421002",
      distance: "1.7 KM Away",
    },
  ];

  const car = detailsData[0]; // ✅ single car for now

  return (
    <div className={styles.container}>
      <button onClick={onGoBack} className={styles.backButton}>
        &lt; Back to Listings
      </button>

      {/* Filters */}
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
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => (e.target.type = "text")}
            placeholder="Start Date"
            className={styles.dateInput}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div className={styles.dateFilterGroup}>
          <input
            type="text"
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => (e.target.type = "text")}
            placeholder="End Date"
            className={styles.dateInput}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
      </div>

      {/* Image Gallery */}
      <div className={styles.imageGallery}>
        <div className={styles.mainImage}>
          <img src={car.images[0]} alt={car.carName} />
        </div>
        <div className={styles.thumbnailImages}>
          {car.images.slice(1).map((img, index) => (
            <img key={index} src={img} alt={`Thumbnail ${index + 1}`} />
          ))}
        </div>
      </div>

      {/* Header */}
      <div className={styles.detailsHeader}>
        <div className={styles.hostInfo}>
          <p className={styles.hostName}>Host Name - {car.hostName}</p>
          <h1 className={styles.carName}>{car.carName}</h1>
        </div>
        <div className={styles.carTags}>
          <span className={styles.tag}>
            <IoLocationSharp color="#ffc107" /> {car.location}
          </span>
          <span className={styles.tag}>
            <BsFillFuelPumpFill color="#ffc107" /> {car.fuel}
          </span>
          <span className={styles.tag}>
            <TbAutomaticGearboxFilled color="#ffc107" /> {car.mode}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Left */}
        <div className={styles.leftColumn}>
          {/* Ratings */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Ratings & Reviews</h2>
            {car.ratingsAndReviews.map((r, i) => (
              <div key={i} className={styles.ratingSummary}>
                <span className={styles.ratingValue}>{r.rating}.0</span>
                <div className={styles.stars}>
                  <span style={{ display: "flex", gap: "4px" }}>
                    {[...Array(r.rating)].map((_, idx) => (
                      <RiStarSFill key={idx} />
                    ))}
                  </span>
                </div>
                <p className={styles.basedOn}>
                  Based on {r.reviews.length} Reviews
                </p>

                {r.reviews.map((rev, idx) => (
                  <div key={idx} className={styles.userReview}>
                    <div className={styles.userAvatar}>
                      <img src={rev.profilePhoto} alt={rev.username} />
                    </div>
                    <div className={styles.reviewText}>
                      <p className={styles.userName}>{rev.username}</p>
                      <p className={styles.reviewComment}>{rev.review}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Features */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Features & Specs</h2>
            <div className={styles.featuresGrid}>
              {car.features.map((feature, idx) => (
                <div key={idx} className={styles.featureItem}>
                  <FaRegCircleCheck color="#ffc107" /> {feature}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right */}
        <div className={styles.rightColumn}>
          {/* Price */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Trip Price</h2>
            <div className={styles.priceDetail}>
              <span>Trip Time</span>
              <span>
                {totalDays > 0 ? `${totalDays} Days` : "Select Dates"}
              </span>
            </div>
            <div className={styles.priceDetail}>
              <span>
                Trip Protection{" "}
                <span className={styles.changeFee}>Change Fee</span>
              </span>
              <span>₹ {car.tripPrice.tripProtection}</span>
            </div>
            <div className={styles.totalPrice}>
              <span>Total Price</span>
              <span>
                ₹{" "}
                {totalDays > 0
                  ? car.tripPrice.perDay * totalDays
                  : car.tripPrice.perDay}
              </span>
              <a href="#" className={styles.viewDetailsLink}>
                View Details
              </a>
            </div>
            <button className={styles.proceedButton}>Proceed To Pay</button>
          </div>

          {/* Location */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>CAR LOCATION</h2>
            <p className={styles.locationAddress}>{car.address}</p>
            <p className={styles.distance}>{car.distance}</p>
            <button className={styles.directionButton}>Get Direction</button>
          </div>
        </div>
      </div>

      {/* Travel Insurance */}
      <div className={styles.travelInsuranceSection}>
        <h2 className={styles.sectionTitle}>TRAVEL INSURANCE</h2>
        <button className={styles.proceedBookButton}>Proceed To Book</button>
      </div>

      {/* Cancellation */}
      <div className={styles.cancellationAndPolicies}>
        <div className={styles.cancellationSection}>
          <h2 className={styles.sectionTitle}>
            Cancellation process <IoHourglassOutline color="#ffc107" />
          </h2>
          <p className={styles.cancellationText}>
            <span className={styles.highlight}>Cancellation Fee:</span>{" "}
            {car.cancellationPolicy.cancellationFee} <br />
            <span className={styles.highlight}>Valid Until:</span>{" "}
            {car.cancellationPolicy.validUntil} <br />
            <span className={styles.highlight}>Post Deadline:</span>{" "}
            {car.cancellationPolicy.postDeadline}
          </p>
          <p className={styles.cancellationNote}>
            Important: Cancellations must be made before the cutoff to qualify
            for a partial refund
          </p>
        </div>

        {/* Policies */}
        <div className={styles.policiesAgreementSection}>
          <h2 className={styles.sectionTitle}>Policies & Agreement</h2>
          <label className={styles.checkboxContainer}>
            <input type="checkbox" />
            <span className={styles.checkmark}></span>
            I hereby agree to the terms and conditions of the Lease Agreement
            with host
          </label>
          <a href="#" className={styles.viewDetailsLink}>
            View Details
          </a>
        </div>
      </div>

      {/* Similar Listings */}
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
