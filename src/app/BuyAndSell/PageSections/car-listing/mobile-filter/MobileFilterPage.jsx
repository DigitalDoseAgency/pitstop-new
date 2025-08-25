"use client";
import React, { useState } from "react";
import styles from "./MobileFilterPage.module.css";
import FuelFilter from "./fuel/fuel.jsx";
import TransmissionFilter from "./transmission/transmission.jsx";
import FeaturesFilter from "./features/features.jsx";
import ColorFilter from "./color/color.jsx";
import BadgeFilter from "./badge/badge.jsx";

const FILTER_CATEGORIES = [
  "Model / Body Type",
  "Year",
  "Kms Driven",
  "Fuel",
  "Transmission",
  "Features",
  "Colour",
  "Service History",
  "Owners",
  "Badge",
];

const BODY_TYPES = [
  { id: "hatchback", label: "Hatchback" },
  { id: "suv", label: "Suv/Muv" },
  { id: "sedan", label: "Sedan" },
  { id: "van", label: "Van/Minivan" },
  { id: "truck", label: "Truck" },
  { id: "convertible", label: "Convertible" },
  { id: "coupe", label: "Coupe/Sports" },
  { id: "ev", label: "EV" },
];

const BRANDS_LEFT = [
  "Toyota",
  "Hyundai",
  "Nissan",
  "Mercedes Benz",
  "BMW",
  "Audi",
  "Jaguar",
];
const BRANDS_RIGHT = [
  "Porsche",
  "Volkswagen",
  "Ford",
  "Aston Martin",
  "Ferrari",
  "Lamborghini",
  "Tesla",
];

const MobileFilterPage = ({ isOpen, onClose, onApplyFilters }) => {
  const [activeFilterSection, setActiveFilterSection] =
    useState("Model / Body Type");
  const [selectedBodyType, setSelectedBodyType] = useState(null);
  const [selectedBrands, setSelectedBrands] = useState(new Set());
  const [yearRange, setYearRange] = useState([2009, 2024]);
  const [kmRange, setKmRange] = useState([0, 200000]);
  const [selectedFuels, setSelectedFuels] = useState([]);
  const [selectedTransmission, setSelectedTransmission] = useState("");
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedBadges, setSelectedBadges] = useState([]);

  // Search Icon SVG Component
  const SearchIcon = () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z"
        stroke="#9CA3AF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  // Back Arrow SVG Component
  const BackArrow = () => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15 18L9 12L15 6"
        stroke="#111827"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  const toggleBrand = (brand) => {
    const newSelectedBrands = new Set(selectedBrands);
    if (newSelectedBrands.has(brand)) {
      newSelectedBrands.delete(brand);
    } else {
      newSelectedBrands.add(brand);
    }
    setSelectedBrands(newSelectedBrands);
  };

  // Fixed Vertical Dual Range Slider Component
  const VerticalDualRangeSlider = ({
    min,
    max,
    value,
    onChange,
    formatValue,
    unit = "",
    bulletPoints = [],
  }) => {
    const getPercentage = (val) => ((val - min) / (max - min)) * 100;

    // Generate bullet points if not provided
    const bullets =
      bulletPoints.length > 0
        ? bulletPoints
        : Array.from({ length: 10 }, (_, i) => {
            const val = min + (max - min) * (i / 9);
            return Math.round(val);
          });

    // For vertical sliders, we need to invert the values
    // because range inputs go from left to right (or bottom to top when rotated)
    const handleLowerChange = (e) => {
      const newValue = parseInt(e.target.value);
      const actualValue = max + min - newValue; // Invert the value
      if (actualValue <= value[1]) {
        onChange([actualValue, value[1]]);
      }
    };

    const handleUpperChange = (e) => {
      const newValue = parseInt(e.target.value);
      const actualValue = max + min - newValue; // Invert the value
      if (actualValue >= value[0]) {
        onChange([value[0], actualValue]);
      }
    };

    return (
      <div className={styles.sliderContentWrapper}>
        <div className={styles.sliderValues}>
          <span className={styles.sliderValue}>
            {formatValue ? formatValue(value[1]) : value[1]}
            {unit}
          </span>
          <span className={styles.sliderValue}>
            {formatValue ? formatValue(value[0]) : value[0]}
            {unit}
          </span>
        </div>

        <div className={styles.sliderWrapper}>
          <div className={styles.sliderTrack}>
            <div
              className={styles.sliderRange}
              style={{
                bottom: `${getPercentage(value[0])}%`,
                height: `${getPercentage(value[1]) - getPercentage(value[0])}%`,
              }}
            />
          </div>

          {/* Bullet Points */}
          <div className={styles.sliderBullets}>
            {bullets.map((bulletValue, index) => {
              const percentage = getPercentage(bulletValue);
              const isInRange =
                bulletValue >= value[0] && bulletValue <= value[1];
              return (
                <div
                  key={index}
                  className={`${styles.sliderBullet} ${
                    isInRange ? styles.sliderBulletActive : ""
                  }`}
                  style={{
                    position: "absolute",
                    bottom: `${percentage}%`,
                    transform: "translateY(50%)",
                  }}
                  data-value={
                    formatValue ? formatValue(bulletValue) : bulletValue
                  }
                />
              );
            })}
          </div>

          {/* Lower value slider (controls the bottom/minimum value) */}
          <input
            type="range"
            min={min}
            max={max}
            value={max + min - value[1]} // Inverted value for vertical orientation
            onChange={handleLowerChange}
            className={styles.sliderInput}
            style={{ zIndex: 12 }}
          />

          {/* Upper value slider (controls the top/maximum value) */}
          <input
            type="range"
            min={min}
            max={max}
            value={max + min - value[0]} // Inverted value for vertical orientation
            onChange={handleUpperChange}
            className={styles.sliderInput}
            style={{ zIndex: 11 }}
          />
        </div>
      </div>
    );
  };

  const formatKms = (value) => {
    if (value >= 100000) {
      return `${(value / 1000).toFixed(0)}K`;
    }
    return value.toLocaleString();
  };

  const renderFilterContent = () => {
    switch (activeFilterSection) {
      case "Model / Body Type":
        return (
          <>
            <h2 className={styles.sectionTitle}>Body type</h2>

            {/* Body Type Grid */}
            <div className={styles.bodyTypeGrid}>
              {BODY_TYPES.map((bodyType) => (
                <button
                  key={bodyType.id}
                  className={`${styles.bodyTypeCard} ${
                    selectedBodyType === bodyType.id
                      ? styles.bodyTypeCardActive
                      : ""
                  }`}
                  onClick={() => setSelectedBodyType(bodyType.id)}
                >
                  <div className={styles.carImage}></div>
                  <span className={styles.bodyTypeLabel}>{bodyType.label}</span>
                </button>
              ))}
            </div>

            <h3 className={styles.brandsTitle}>All Brands</h3>

            {/* Brands Grid */}
            <div className={styles.brandsGrid}>
              <div className={styles.brandsColumn}>
                {BRANDS_LEFT.map((brand) => (
                  <label key={brand} className={styles.brandOption}>
                    <input
                      type="checkbox"
                      checked={selectedBrands.has(brand)}
                      onChange={() => toggleBrand(brand)}
                      className={styles.brandCheckbox}
                    />
                    <span className={styles.brandLabel}>{brand}</span>
                  </label>
                ))}
              </div>
              <div className={styles.brandsColumn}>
                {BRANDS_RIGHT.map((brand) => (
                  <label key={brand} className={styles.brandOption}>
                    <input
                      type="checkbox"
                      checked={selectedBrands.has(brand)}
                      onChange={() => toggleBrand(brand)}
                      className={styles.brandCheckbox}
                    />
                    <span className={styles.brandLabel}>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Apply Button */}
            <div className={styles.applyContainer}>
              <button
                className={styles.applyButton}
                onClick={() =>
                  onApplyFilters({
                    bodyType: selectedBodyType,
                    brands: Array.from(selectedBrands),
                  })
                }
              >
                Apply
              </button>
            </div>
          </>
        );

      case "Year":
        const yearBullets = [
          2009, 2011, 2013, 2015, 2017, 2019, 2021, 2022, 2023, 2024,
        ];
        return (
          <div className={styles.filterSection}>
            <h2 className={styles.sectionTitle}>Select Year</h2>
            <VerticalDualRangeSlider
              min={2009}
              max={2024}
              value={yearRange}
              onChange={setYearRange}
              bulletPoints={yearBullets}
            />
            <div className={styles.applyContainer}>
              <button className={styles.applyButton}>Apply</button>
            </div>
          </div>
        );

      case "Kms Driven":
        const kmBullets = [
          0, 20000, 40000, 60000, 80000, 100000, 120000, 140000, 160000, 180000,
          200000,
        ];
        return (
          <div className={styles.filterSection}>
            <h2 className={styles.sectionTitle}>Select KMs</h2>
            <VerticalDualRangeSlider
              min={0}
              max={200000}
              value={kmRange}
              onChange={setKmRange}
              formatValue={formatKms}
              unit="KMs"
              bulletPoints={kmBullets}
            />
            <div className={styles.applyContainer}>
              <button className={styles.applyButton}>Apply</button>
            </div>
          </div>
        );

      case "Fuel":
        return (
          <div className={styles.filterSection}>
            <h2 className={styles.sectionTitle}>Fuel</h2>
            <FuelFilter
              selectedFuels={selectedFuels}
              onFuelChange={setSelectedFuels}
              onApply={(fuels) => {
                console.log("Selected fuels:", fuels);
                // Handle apply logic here
              }}
            />
          </div>
        );

      case "Transmission":
        return (
          <div className={styles.filterSection}>
            <h2 className={styles.sectionTitle}>Transmission</h2>
            <TransmissionFilter
              selectedTransmission={selectedTransmission}
              onTransmissionChange={setSelectedTransmission}
              onApply={(transmission) => {
                console.log("Selected transmission:", transmission);
                // Handle apply logic here
              }}
            />
          </div>
        );

      case "Features":
        return (
          <div className={styles.filterSection}>
            <h2 className={styles.sectionTitle}>Select Feature</h2>
            <FeaturesFilter
              selectedFeatures={selectedFeatures}
              onFeaturesChange={setSelectedFeatures}
              onApply={(features) => {
                console.log("Selected features:", features);
                // Handle apply logic here
              }}
            />
          </div>
        );

      case "Colour":
        return (
          <div className={styles.filterSection}>
            <h2 className={styles.sectionTitle}>Select Colour</h2>
            <ColorFilter
              selectedColors={selectedColors}
              onColorsChange={setSelectedColors}
              onApply={(colors) => {
                console.log("Selected colors:", colors);
                // Handle apply logic here
              }}
            />
          </div>
        );

      case "Service History":
        return (
          <div className={styles.filterSection}>
            <h2 className={styles.sectionTitle}>Service History</h2>
            <p className={styles.placeholderText}>
              Service History filter options will be implemented here.
            </p>
          </div>
        );

      case "Owners":
        return (
          <div className={styles.filterSection}>
            <h2 className={styles.sectionTitle}>Owners</h2>
            <p className={styles.placeholderText}>
              Owners filter options will be implemented here.
            </p>
          </div>
        );

      case "Badge":
        return (
          <div className={styles.filterSection}>
            <h2 className={styles.sectionTitle}>Select Badge</h2>
            <BadgeFilter
              selectedBadges={selectedBadges}
              onBadgesChange={setSelectedBadges}
              onApply={(badges) => {
                console.log("Selected badges:", badges);
                // Handle apply logic here
              }}
            />
          </div>
        );

      default:
        return (
          <div className={styles.filterSection}>
            <h2 className={styles.sectionTitle}>{activeFilterSection}</h2>
            <p className={styles.placeholderText}>
              Filter options will be implemented here.
            </p>
          </div>
        );
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <button
            className={styles.backButton}
            onClick={onClose}
            aria-label="Back"
          >
            <BackArrow />
          </button>
          <h1 className={styles.title}>Filters</h1>
          <div className={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search"
              className={styles.searchInput}
            />
            <div className={styles.searchIcon}>
              <SearchIcon />
            </div>
          </div>
        </header>

        {/* Main Layout Container */}
        <div className={styles.layoutContainer}>
          {/* Left Navigation Sidebar */}
          <nav className={styles.leftNavbar}>
            {FILTER_CATEGORIES.map((category) => (
              <button
                key={category}
                className={`${styles.navItem} ${
                  activeFilterSection === category ? styles.navItemActive : ""
                }`}
                onClick={() => setActiveFilterSection(category)}
              >
                {category}
              </button>
            ))}
          </nav>

          {/* Right Main Content Area */}
          <div className={styles.mainContent}>
            {/* Dynamic Filter Content */}
            <div className={styles.contentArea}>{renderFilterContent()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileFilterPage;
