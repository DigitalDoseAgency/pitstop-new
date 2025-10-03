"use client";

import { useState } from 'react';
import styles from './ListingDetails.module.css';
// Assuming GaugeChart is a custom component that accepts 'percentage' and 'label'
import GaugeChart from './GaugeChart'; 
// Import necessary Lucide Icons, including the new ones for specs
import { X, Share2, Edit, Pause, RefreshCw, Trash2, Zap, Award, Gauge, Fuel, Users, Settings, BatteryCharging, CheckCircle } from 'lucide-react';

// Define expected structure for clarity, even if not strictly enforced in JS
/**
 * @typedef {object} ListingDetailsProps
 * @property {object} details - The listing data fetched from the backend.
 * @property {string} details.status - Listing status (e.g., 'ACTIVE', 'PAUSED').
 * @property {string} details.statusDate - Date the listing was created/updated.
 * @property {number} details.daysActive - Number of days the listing has been active.
 * @property {number} details.views - Total views.
 * @property {number} details.inquiries - Total inquiries.
 * @property {number} details.engagement - Total saves/shares.
 * @property {number} details.bookings - Confirmed bookings.
 * @property {string} details.title - Full listing title (e.g., 'Mercedes Benz G63 AMG 2022').
 * @property {string} details.model - Car model name (e.g., 'Rolls Royce Ghost').
 * @property {number|string} details.year - Car model year (e.g., 2016).
 * @property {string} details.price - Formatted price (e.g., 'AED 2,399,000').
 * @property {string} [details.imageUrl] - URL for the main car image.
 * @property {object} details.specs - Key-value pair of car specifications.
 * @property {Array<{percentage: number, label: string}>} details.gaugeData - Data for feature gauges.
 * @property {boolean} [details.isInspected=false] - Whether the vehicle has been inspected.
 * @property {number} [details.availableCredits=0] - Available credits for promotions.
 * @property {() => void} onClose - Function to close the details view.
 */


const ListingDetails = ({ details, onClose }) => {
    
    // Dropdown state logic
    const [isDropdownOpen, setIsDropdownOpen] = useState(false); 
    
    // Logic for image URL: Use the URL from props if available, otherwise use a placeholder.
    // Ensure details and details.imageUrl exist before accessing
    const carImageUrl = (details && details.imageUrl)
        || "https://placehold.co/400x250/0000FF/FFFFFF/png?text=Image+Loading...";

    // Mock trend percentages for display (assuming these would come from backend analytics data)
    const mockTrend = {
        views: "+11.01%",
        inquiries: "+6.08%",
        engagement: "+2.67%",
        bookings: "+6.08%",
    };

    /**
     * Helper to get the appropriate Lucide React icon for a given specification key.
     * @param {string} key - The specification key (e.g., 'mileage', 'fuel').
     * @returns {React.Component} The Lucide React icon component.
     */
    const getSpecIcon = (key) => {
        const iconSize = 16;
        const iconColor = '#1a237e'; // Matching the spec tag color scheme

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
                // Note: Using BatteryCharging as a placeholder for seating/capacity
                return <BatteryCharging size={iconSize} color={iconColor} />; 
            default: return <CheckCircle size={iconSize} color={iconColor} />;
        }
    };

    if (!details) {
        return <div className={styles.loadingContainer}>Loading listing details...</div>;
    }

    return (
        <div className={styles.detailsContainer}>
            <button className={styles.closeButton} onClick={onClose}>
                <X size={20} />
            </button>
            
            {/* --- 5 STAT CARDS (TOP ROW) --- */}
            <div className={styles.statCardsGrid}>
                {/* 1. Status Card (Unique Yellow/Gold Style) */}
                <div className={`${styles.statCard} ${styles.statusCard}`}>
                    <div className={styles.statusText}>{details.status || 'N/A'}</div>
                    <div className={styles.statusDate}>{details.statusDate || 'No Date'}</div>
                    <div className={styles.daysActive}>{details.daysActive || 0} Days</div>
                </div>

                {/* 2. Views Card (Blue) */}
                <div className={`${styles.statCard} ${styles.blueCard}`}>
                    <div className={styles.value}>{details.views?.toLocaleString() || 0}</div>
                    <div className={styles.label}>Views</div>
                    <div className={styles.trend}>{mockTrend.views}</div>
                </div>

                {/* 3. Inquiries Card (Green) */}
                <div className={`${styles.statCard} ${styles.greenCard}`}>
                    <div className={styles.value}>{details.inquiries?.toLocaleString() || 0}</div>
                    <div className={styles.label}>Total Inquiries</div>
                    <div className={styles.trend}>{mockTrend.inquiries}</div>
                </div>

                {/* 4. Engagement Card (Orange/Red) */}
                <div className={`${styles.statCard} ${styles.orangeCard}`}>
                    <div className={styles.value}>{details.engagement?.toLocaleString() || 0}</div>
                    <div className={styles.label}>Engagement save/shared</div>
                    <div className={styles.trend}>{mockTrend.engagement}</div>
                </div>
                
                {/* 5. Bookings Card (Dark Blue) */}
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
                    <h2 className={styles.carTitle}>{details.title || 'Untitled Listing'}</h2>
                    
                    <div className={styles.carImageWrapper}>
                        <img 
                            src={carImageUrl} 
                            alt={details.title || 'Car Image'} 
                            className={styles.carImage} 
                            onError={(e) => { 
                                e.target.onerror = null; 
                                e.target.src = "https://placehold.co/400x250/EFEFEF/AAAAAA/png?text=Image+Unavailable"; 
                            }}
                        />
                        
                        {/* Action Buttons Overlay */}
                        <div className={styles.imageActions}>
                            <Share2 size={18} className={styles.iconButton} />
                            <div className={styles.dropdownMenuContainer}>
                                <Edit size={18} className={styles.iconButton} onClick={() => setIsDropdownOpen(!isDropdownOpen)} />
                                {isDropdownOpen && (
                                    <div className={styles.dropdownMenu} onClick={() => setIsDropdownOpen(false)}>
                                        <div className={styles.dropdownItem}><Edit size={16} /> Edit</div>
                                        <div className={styles.dropdownItem}><Pause size={16} /> Pause/Deactivate</div>
                                        <div className={styles.dropdownItem}><RefreshCw size={16} /> Duplicate</div>
                                        <div className={styles.dropdownItem}><Trash2 size={16} /> Delete</div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Specs Tags: Ensure details.specs exists before mapping */}
                    <div className={styles.specsContainer}>
                        {details.specs && Object.entries(details.specs).map(([key, value]) => (
                            <div key={key} className={styles.specItem}>
                                <span className={styles.specIcon}>
                                    {getSpecIcon(key)}
                                </span>
                                <span className={styles.specValue}>{value}</span>
                            </div>
                        ))}
                    </div>

                    {/* Price and Promotion Buttons (Dynamically Populated) */}
                    <div className={styles.priceContainer}>
                        <div className={styles.priceDetails}>
                            {/* Dynamically construct model and price */}
                            <p className={styles.carModel}>{`${details.model || 'Unknown Model'} - ${details.year || 'N/A'}`}</p>
                            <p className={styles.carPrice}>{details.price || 'Price Not Set'}</p>
                        </div>
                        <div className={styles.promoButtons}>
                            <span className={styles.promoLabel}>Promote Listing</span>
                            <button className={`${styles.promoButton} ${styles.spotlight}`}><Zap size={16} /> Spotlight</button>
                            <button className={`${styles.promoButton} ${styles.premium}`}><Award size={16} /> Premium</button>
                        </div>
                    </div>
                </div>
                
                {/* RIGHT COLUMN: Features, Inspection, Credits */}
                <div className={styles.infoSection}>
                    
                    {/* Features (Gauges): Ensure details.gaugeData exists before mapping */}
                    <div className={styles.featureSection}>
                        <h3 className={styles.sectionTitle}>Features</h3>
                        <div className={styles.gaugeGrid}>
                            {details.gaugeData && details.gaugeData.map((data, index) => (
                                <GaugeChart key={index} {...data} />
                            ))}
                        </div>
                    </div>

                    <div className={styles.cardLayoutContainer}>
                        {/* Left Card: Inspection Report (Conditional Text based on isInspected) */}
                        <div className={styles.inspectionSection}>
                            <h2 className={styles.sectionTitle}>Inspection Report</h2>
                            
                            {details.isInspected ? (
                                <>
                                    <p className={styles.inspectionSuccess}>
                                        This vehicle is officially inspected by Pitstop.
                                    </p>
                                    <p className={styles.inspectionText}>
                                        View detailed inspection report.
                                    </p>
                                    <button className={styles.inspectionButton}>
                                        View Report
                                    </button>
                                </>
                            ) : (
                                <>
                                    <p className={styles.inspectionWarning}>
                                        This vehicle is not inspected by Pitstop
                                    </p>
                                    <p className={styles.inspectionText}>
                                        Get Inspection Report from Pitstop
                                    </p>
                                    <button className={styles.inspectionButton}>
                                        Request Inspection
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Use Credit - Right Column (Assuming availableCredits from props) */}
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
