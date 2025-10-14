"use client";

<<<<<<< HEAD:src/app/Dashboard/rentDashboard/MyListings/RentalListingsTable/ListingDetails/ListingDetails.js
import { useState } from 'react';
import styles from './ListingDetails.module.css';
import GaugeChart from '../GaugeChart/GaugeChart';
import { X, Share2, Edit, Pause, RefreshCw, Trash2, Zap, Award, Gauge, Fuel, Users, Settings, BatteryCharging, CheckCircle } from 'lucide-react';

const ListingDetails = ({ details, onClose }) => {
    
    // Dropdown state logic
    const [isDropdownOpen, setIsDropdownOpen] = useState(false); 
    
    // Check if details is valid and has required data
    const isValidListing = details && details.id && details.title;

    // Logic for image URL: Use the URL from props if available, otherwise use a placeholder.
    const carImageUrl = (isValidListing && details.imageUrl)
        || "https://placehold.co/400x250/0000FF/FFFFFF/png?text=Image+Loading...";

    // Mock trend percentages for display
    const mockTrend = {
        views: "+11.01%",
        inquiries: "+6.08%",
        engagement: "+2.67%",
        bookings: "+6.08%",
    };

    /**
     * Helper to get the appropriate Lucide React icon for a given specification key.
     */
    const getSpecIcon = (key) => {
        const iconSize = 16;
        const iconColor = '#1a237e';

        switch (key.toLowerCase()) {
            case 'mileage': 
            case 'range':
                return <Gauge size={iconSize} color={iconColor} />;
            case 'fuel': 
            case 'engine':
                return <Fuel size={iconSize} color={iconColor} />;
            case 'owner': 
            case 'owners':
                return <Users size={iconSize} color={iconColor} />;
            case 'transmission':
                return <Settings size={iconSize} color={iconColor} />;
            case 'seats':
                return <BatteryCharging size={iconSize} color={iconColor} />; 
            default: return <CheckCircle size={iconSize} color={iconColor} />;
        }
    };

    // If no valid details are provided, show error
    if (!isValidListing) {
        return (
            <div className={styles.detailsContainer}>
                <div className={styles.errorContainer}>
                    <h2>Listing Not Found</h2>
                    <p>The listing you're looking for doesn't exist or has been removed.</p>
                    <button className={styles.backButton} onClick={onClose}>
                        Back to Listings
                    </button>
                </div>
            </div>
        );
=======
import { useState } from "react";
import Image from "next/image";
import styles from "./ListingDetails.module.css";
// Assuming GaugeChart is a custom component that accepts 'percentage' and 'label'
import GaugeChart from "./GaugeChart";
// Lucide icons
import {
  X,
  Share2,
  Edit,
  Pause,
  RefreshCw,
  Trash2,
  Zap,
  Award,
  Gauge,
  Fuel,
  Users,
  Settings,
  BatteryCharging,
  CheckCircle,
} from "lucide-react";

/**
 * ListingDetails component
 * props:
 *  - details: object (listing)
 *  - onClose: function
 */
const ListingDetails = ({ details, onClose }) => {
  // Dropdown state logic
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Manage image src so we can swap to a fallback on error
  const defaultPlaceholder =
    "https://placehold.co/400x250/0000FF/FFFFFF/png?text=Image+Loading...";
  const fallbackPlaceholder =
    "https://placehold.co/400x250/EFEFEF/AAAAAA/png?text=Image+Unavailable";

  const initialImage =
    (details && details.imageUrl) ||
    defaultPlaceholder;

  const [imgSrc, setImgSrc] = useState(initialImage);

  // Mock trend (kept as-is)
  const mockTrend = {
    views: "+11.01%",
    inquiries: "+6.08%",
    engagement: "+2.67%",
    bookings: "+6.08%",
  };

  const getSpecIcon = (key) => {
    const iconSize = 16;
    const iconColor = "#1a237e";

    switch (key.toLowerCase()) {
      case "mileage":
      case "range":
        return <Gauge size={iconSize} color={iconColor} />;
      case "fuel":
      case "engine":
        return <Fuel size={iconSize} color={iconColor} />;
      case "owner":
      case "owners":
        return <Users size={iconSize} color={iconColor} />;
      case "transmission":
        return <Settings size={iconSize} color={iconColor} />;
      case "seats":
        return <BatteryCharging size={iconSize} color={iconColor} />;
      default:
        return <CheckCircle size={iconSize} color={iconColor} />;
>>>>>>> e560428408c09318d5caea0e42066f56c1c74f90:src/app/Dashboard/rentDashboard/MyListings/components/ListingDetails.js
    }
  };

  if (!details) {
    return (
      <div className={styles.loadingContainer}>Loading listing details...</div>
    );
  }

  return (
    <div className={styles.detailsContainer}>
      <button className={styles.closeButton} onClick={onClose}>
        <X size={20} />
      </button>

      {/* --- 5 STAT CARDS (TOP ROW) --- */}
      <div className={styles.statCardsGrid}>
        <div className={`${styles.statCard} ${styles.statusCard}`}>
          <div className={styles.statusText}>{details.status || "N/A"}</div>
          <div className={styles.statusDate}>{details.statusDate || "No Date"}</div>
          <div className={styles.daysActive}>{details.daysActive || 0} Days</div>
        </div>

        <div className={`${styles.statCard} ${styles.blueCard}`}>
          <div className={styles.value}>{details.views?.toLocaleString() || 0}</div>
          <div className={styles.label}>Views</div>
          <div className={styles.trend}>{mockTrend.views}</div>
        </div>

        <div className={`${styles.statCard} ${styles.greenCard}`}>
          <div className={styles.value}>{details.inquiries?.toLocaleString() || 0}</div>
          <div className={styles.label}>Total Inquiries</div>
          <div className={styles.trend}>{mockTrend.inquiries}</div>
        </div>

        <div className={`${styles.statCard} ${styles.orangeCard}`}>
          <div className={styles.value}>{details.engagement?.toLocaleString() || 0}</div>
          <div className={styles.label}>Engagement save/shared</div>
          <div className={styles.trend}>{mockTrend.engagement}</div>
        </div>

        <div className={`${styles.statCard} ${styles.darkBlueCard}`}>
          <div className={styles.value}>{details.bookings?.toLocaleString() || 0}</div>
          <div className={styles.label}>Confirmed Bookings</div>
          <div className={styles.trend}>{mockTrend.bookings}</div>
        </div>
      </div>

      {/* --- CONTENT GRID (MIDDLE & BOTTOM) --- */}
      <div className={styles.contentGrid}>
        {/* LEFT COLUMN: Car Image, Specs, and Action */}
        <div className={styles.carSection}>
          <h2 className={styles.carTitle}>{details.title || "Untitled Listing"}</h2>

          <div className={styles.carImageWrapper} style={{ position: "relative" }}>
            {/* Next/Image with fallback handler */}
            <Image
              src={imgSrc}
              alt={details.title || "Car Image"}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
              priority={true}
              onError={() => {
                // set fallback if primary fails
                if (imgSrc !== fallbackPlaceholder) setImgSrc(fallbackPlaceholder);
              }}
            />

            {/* Action Buttons Overlay */}
            <div className={styles.imageActions}>
              <Share2 size={18} className={styles.iconButton} />
              <div className={styles.dropdownMenuContainer}>
                <Edit
                  size={18}
                  className={styles.iconButton}
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                />
                {isDropdownOpen && (
                  <div className={styles.dropdownMenu} onClick={() => setIsDropdownOpen(false)}>
                    <div className={styles.dropdownItem}>
                      <Edit size={16} /> Edit
                    </div>
                    <div className={styles.dropdownItem}>
                      <Pause size={16} /> Pause/Deactivate
                    </div>
                    <div className={styles.dropdownItem}>
                      <RefreshCw size={16} /> Duplicate
                    </div>
                    <div className={styles.dropdownItem}>
                      <Trash2 size={16} /> Delete
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Specs Tags */}
          <div className={styles.specsContainer}>
            {details.specs &&
              Object.entries(details.specs).map(([key, value]) => (
                <div key={key} className={styles.specItem}>
                  <span className={styles.specIcon}>{getSpecIcon(key)}</span>
                  <span className={styles.specValue}>{value}</span>
                </div>
              ))}
          </div>

          {/* Price and Promotion Buttons */}
          <div className={styles.priceContainer}>
            <div className={styles.priceDetails}>
              <p className={styles.carModel}>{`${details.model || "Unknown Model"} - ${details.year || "N/A"}`}</p>
              <p className={styles.carPrice}>{details.price || "Price Not Set"}</p>
            </div>
            <div className={styles.promoButtons}>
              <span className={styles.promoLabel}>Promote Listing</span>
              <button className={`${styles.promoButton} ${styles.spotlight}`}>
                <Zap size={16} /> Spotlight
              </button>
              <button className={`${styles.promoButton} ${styles.premium}`}>
                <Award size={16} /> Premium
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Features, Inspection, Credits */}
        <div className={styles.infoSection}>
          <div className={styles.featureSection}>
            <h3 className={styles.sectionTitle}>Features</h3>
            <div className={styles.gaugeGrid}>
              {details.gaugeData && details.gaugeData.map((data, index) => <GaugeChart key={index} {...data} />)}
            </div>
          </div>

          <div className={styles.cardLayoutContainer}>
            <div className={styles.inspectionSection}>
              <h2 className={styles.sectionTitle}>Inspection Report</h2>

              {details.isInspected ? (
                <>
                  <p className={styles.inspectionSuccess}>This vehicle is officially inspected by Pitstop.</p>
                  <p className={styles.inspectionText}>View detailed inspection report.</p>
                  <button className={styles.inspectionButton}>View Report</button>
                </>
              ) : (
                <>
                  <p className={styles.inspectionWarning}>This vehicle is not inspected by Pitstop</p>
                  <p className={styles.inspectionText}>Get Inspection Report from Pitstop</p>
                  <button className={styles.inspectionButton}>Request Inspection</button>
                </>
              )}
            </div>

            <div className={styles.creditSection}>
              <h3 className={styles.sectionTitle}>Use Credit</h3>
              <div className={styles.creditItem}>
                <span>Current Credits</span>
                <span className={styles.creditValue}>{details.availableCredits?.toLocaleString() || 0}</span>
              </div>
              <div className={styles.creditItem}>
                <span>Boost</span>
                <button className={styles.creditButton}>Promotion</button>
              </div>
              <div className={styles.creditItem}>
                <span>Promotion</span>
                <button className={styles.creditButton}>Spotlight</button>
              </div>
              <div className={styles.creditItem}>
                <span>Spotlight</span>
                <button className={styles.creditButton}>100 Credits</button>
              </div>
              <div className={styles.creditItem}>
                <button className={styles.addCreditButton}>+ Add Credit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetails;