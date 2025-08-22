"use client";
import React from "react";
import styles from "./ServicesHero.module.css";
import { FaSearch } from "react-icons/fa";
import { useRouter } from "next/navigation"; // ✅ navigation hook
import ServiceCard from "../../ServiceCard/ServiceCard.jsx";

const ServicesHero = () => {
  const router = useRouter();

  // Dummy data (you might fetch this later)
  const services = [
    {
      id: 1,
      image: "/ServicesAssets/car.png",
      name: "Carzilla Auto Service",
      address: "Al Wahda Road, Sharjah",
      timing: "8 AM – 11 PM",
      rating: 5,
      features: [
        "Engine & Transmission Services",
        "Body & Paint Services",
        "Routine Maintenance Services",
        "AC & Heating System Services",
      ],
    },
    {
      id: 2,
      image: "/ServicesAssets/car.png",
      name: "Speedy Motors",
      address: "Dubai Marina, Dubai",
      timing: "9 AM – 10 PM",
      rating: 4,
      features: [
        "Oil Change",
        "Brake Services",
        "Tire Services",
        "Battery Replacement",
      ],
    },
    {
      id: 3,
      image: "/ServicesAssets/car.png",
      name: "QuickFix Garage",
      address: "Deira, Dubai",
      timing: "7 AM – 9 PM",
      rating: 5,
      features: [
        "Diagnostics",
        "Electrical System Services",
        "Suspension Services",
      ],
    },
  ];

  // ✅ Handlers
  const handleViewProfile = (id) => {
    router.push(`/services/garagedetails/${id}`);
  };

  const handleViewMap = (address) => {
    window.open(`https://maps.google.com?q=${encodeURIComponent(address)}`, "_blank");
  };

  return (
    <div className={styles.main}>
      {/* ===== Desktop View ===== */}
      <div className={styles.desktopView}>
        <div
          className={styles.banner}
          style={{
            backgroundImage: `url("/ServicesAssets/bg.png")`,
            height: "488px",
          }}
        >
          <div className={styles.overlay}>
            <div className={styles.heading}>
              Book an <span className={styles.highlight}>Inspection</span> or{" "}
              <span className={styles.highlight}>Service</span>
              <br />
              <span className={styles.subtext}>at Trusted Garages</span>
            </div>
            <div className={styles.description}>
              Choose the garage that best meets your needs, and book a service
              in just a few clicks.
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className={styles.filterWrapper}>
          <select className={styles.filterSelect}>
            <option className={styles.filtertext}>Location</option>
            <option className={styles.filtertext}>New York</option>
            <option className={styles.filtertext}>Los Angeles</option>
            <option className={styles.filtertext}>Mumbai</option>
          </select>

          <select className={styles.filterSelect}>
            <option className={styles.filtertext}>Service Type</option>
            <option className={styles.filtertext}>Inspection</option>
            <option className={styles.filtertext}>Repair</option>
            <option className={styles.filtertext}>Oil Change</option>
          </select>

          <input
            type="text"
            placeholder="Search"
            className={styles.filterInput}
          />

          <button className={styles.filterButton}>
            VIEW ALL <span className={styles.filterArrow}>→</span>
          </button>
        </div>
      </div>

      {/* ===== Mobile View ===== */}
      <div className={styles.mobileView}>
        <div className={styles.bannerContainer}>
          <div className={styles.textOverlay}>
            <h1 className={styles.headingMobile}>
              Book an <span className={styles.highlightMobile}>Inspection</span>{" "}
              or <span className={styles.highlightMobile}>Service</span> at Trusted Garages!
            </h1>
            <p className={styles.subtextMobile}>
              Choose the garage that best meets your needs, and book a service
              in just a few clicks.
            </p>
          </div>
        </div>

        <h2 className={styles.mobileHeading}>Find The Best Garage</h2>

        {/* Search Bar */}
        <div className={styles.mobileSearchBar}>
          <input
            type="text"
            placeholder="Search"
            className={styles.mobileSearchInput}
          />
          <FaSearch className={styles.mobileSearchIcon} />
        </div>

        {/* Filter Buttons */}
        <div className={styles.mobileFilterContainer}>
          <button className={styles.mobileFilterButton}>
            Location <span className={styles.mobileArrow}>▼</span>
          </button>
          <button className={styles.mobileFilterButton}>
            Service Type <span className={styles.mobileArrow}>▼</span>
          </button>
        </div>
      </div>

      {/* ===== Cards Section (Shared) ===== */}
      <div className={styles.cardsSection}>
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            id={service.id}
            image={service.image}
            name={service.name}
            address={service.address}
            timing={service.timing}
            rating={service.rating}
            features={service.features}
            // ✅ passing handlers down
            onViewProfile={() => handleViewProfile(service.id)}
            onViewMap={() => handleViewMap(service.address)}
          />
        ))}
      </div>
    </div>
  );
};

export default ServicesHero;
