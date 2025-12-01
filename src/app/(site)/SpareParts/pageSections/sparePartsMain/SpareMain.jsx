"use client";
import React, { useState } from 'react';
import { useRouter } from "next/navigation";
import styles from './spareMain.module.css';
// NOTE: Assuming SideFilter component exists and is imported correctly
import SideFilter from '../../../../../components/SidebarFilter/SideFilter'; 
import { RiArrowDropDownLine } from "react-icons/ri";
import SparePartsCard from '../../../../../components/ResuableCards/SparePartsCard/SparePartsCard'; 

const SparePartsMain = () => {
    const router = useRouter();
    const [activeToggle, setActiveToggle] = useState('cars');
    const [isSortByOpen, setIsSortByOpen] = useState(false);
    const [sortOption, setSortOption] = useState('Relevance');

    const sortOptions = [
        'Relevance', 
        'Price (low to high)', 
        'Price (high to low)', 
        'Newest first', 
        'Oldest first'
    ];
    
    // Updated Placeholder data based on the user request
    const cardsData = [
        { 
            id: 1, 
            title: "BMW Bumper", 
            price: "2,500",
            condition: "Used (Excellent)",
            compatible: "BMW 5-Series (2018-2021)",
            location: "Sharjah",
            seller: "Car Zilla Auto Service",
            tags: ['OEM', 'Genuine', 'Fast Delivery',  ],
            imageSrc: '/parts/bumper.webp', // Placeholder
        },
        { 
            id: 2, 
            title: "Audi Headlight", 
            price: "1,800",
            condition: "Used (Excellent)",
            compatible: "BMW 5-Series (2018-2021)",
            location: "Sharjah",
            seller: "Car Zilla Auto Service",
            tags: ['OEM', 'Genuine', 'Fast Delivery'],
            imageSrc: '/parts/headlight.webp', // Placeholder
        },
        { 
            id: 3, 
            title: "Mercedes Mirror", 
            price: "900",
            condition: "Used (Excellent)",
            compatible: "BMW 5-Series (2018-2021)",
            location: "Sharjah",
            seller: "Car Zilla Auto Service",
            tags: ['OEM', 'Genuine', 'Fast Delivery'],
            imageSrc: '/parts/mirror.webp', // Placeholder
        },
        { 
            id: 4, 
            title: "Toyota Grill", 
            price: "600",
            condition: "Used (Excellent)",
            compatible: "BMW 5-Series (2018-2021)",
            location: "Sharjah",
            seller: "Car Zilla Auto Service",
            tags: ['OEM', 'Genuine', 'Fast Delivery' ],
            imageSrc: '/parts/grill.webp', // Placeholder
        },
        { 
            id: 5, 
            title: "Honda Taillight", 
            price: "700",
            condition: "Used (Excellent)",
            compatible: "BMW 5-Series (2018-2021)",
            location: "Sharjah",
            seller: "Car Zilla Auto Service",
            tags: ['OEM', 'Genuine', 'Fast Delivery'  ],
            imageSrc: '/parts/taillight.webp', // Placeholder
        },
        { 
            id: 6, 
            title: "Nissan Bonnet", 
            price: "1,200",
            condition: "Used (Excellent)",
            compatible: "BMW 5-Series (2018-2021)",
            location: "Sharjah",
            seller: "Car Zilla Auto Service",
            tags: ['OEM', 'Genuine', 'Fast Delivery'  ],
            imageSrc: '/parts/bonnet.webp', // Placeholder
        },

    ];

    return (
        <div className={styles.pageContainer}> {/* Added container for full-width control */}
            {/* Header Section */}
            <div className={styles.headerControls}>
                <div className={styles.toggleContainer}>
                    <button 
                        className={`${styles.toggleButton} ${activeToggle === 'cars' ? styles.active : ''}`}
                        onClick={() => setActiveToggle('cars')}
                    >
                        Cars
                    </button>
                    <button 
                        className={`${styles.toggleButton} ${activeToggle === 'bikes' ? styles.active : ''}`}
                        onClick={() => setActiveToggle('bikes')}
                    >
                        Bikes
                    </button>
                </div>

                <div className={styles.sortByWrapper}>
                    <button 
                        className={styles.sortByButton}
                        onClick={() => setIsSortByOpen(!isSortByOpen)}
                    >
                        Sort By: <span className={styles.currentSortOption}>{sortOption}</span>
                        <RiArrowDropDownLine className={`${styles.dropdownIcon} ${isSortByOpen ? styles.rotated : ''}`} />
                    </button>
                    {isSortByOpen && (
                        <div className={styles.sortByDropdown}>
                            {sortOptions.map(option => (
                                <div 
                                    key={option}
                                    className={`${styles.sortByOption} ${sortOption === option ? styles.selected : ''}`}
                                    onClick={() => {
                                        setSortOption(option);
                                        setIsSortByOpen(false);
                                    }}
                                >
                                    {option}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content (Filters + Cards) */}
            <div className={styles.mainContent}>
                {/* Filter Sidebar */}
                <div className={styles.sideFilterBox}>
                    <SideFilter />
                </div>
                
                {/* Card Grid */}
                <div className={styles.carCards}>
                    {cardsData.map(card => (
                        <SparePartsCard 
                            key={card.id}
                            id={card.id}
                            title={card.title}
                            price={card.price}
                            condition={card.condition}
                            compatible={card.compatible}
                            location={card.location}
                            seller={card.seller}
                            tags={card.tags}
                            imageSrc={card.imageSrc}
                            onViewDetails={() => router.push(`/SpareParts/ProductDetail/${card.id}`)}
                        />
                    ))}
                </div>
            </div>

            {/* Info Banner
            <div className={styles.infoBanner}>
                <p className={styles.infoText}>
                    Whether you need to replace a broken part or upgrade your car, 
                    <span className={styles.pitstopText}> Pitstop</span>
                    <span> helps you find the right spare parts at the best prices. Use our easy-to-navigate search tool to filter parts based on make, </span>
                    <span className={styles.pitstopText}>model, condition,</span>
                    <span> and </span>
                    <span className={styles.pitstopText}>price range.</span>
                </p>
            </div> */}
        </div>
    );
};

export default SparePartsMain;