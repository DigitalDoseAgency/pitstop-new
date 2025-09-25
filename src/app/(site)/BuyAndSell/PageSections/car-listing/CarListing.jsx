'use client'
import React, { useState } from 'react'
import Image from 'next/image';
import styles from './carListing.module.css'
import ArrowRight from '../../../../../../public/BuyAndSellAssets/landing-banner/ArrowRight.svg'
import DownArrow from '../../../../../../public/BuyAndSellAssets/Car-listings/DownArrow.svg'
import filterLogo from '../../../../../../public/BuyAndSellAssets/Car-listings/filterLogo.svg'
import SidebarFilter from '@/components/SidebarFilter/SidebarFilter';
import SortByComponent from '@/components/sortBy/SortByComponent';
import VehiclesListing from '../bike-car-cards/VehiclesListing';
import MobileFilterPage from './mobile-filter/MobileFilterPage';

const CarListing = () => {
    const [activeTab, setActiveTab] = useState("Cars");
    const [selectedFilter, setSelectedFilter] = useState("");
    const [toggleSortBy, setToggleSortBy] = useState(false);
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    const handleSortBy = () => {
        setToggleSortBy(!toggleSortBy)
    }

    const handleMobileFilterOpen = () => {
        setIsMobileFilterOpen(true);
    }

    const handleMobileFilterClose = () => {
        setIsMobileFilterOpen(false);
    }

    const handleApplyFilters = (filters) => {
        console.log('Applied filters:', filters);
        // Handle the applied filters here
    }

    // Search Icon SVG Component
    const SearchIcon = () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );

    // Filter/Sort Icon SVG Component
    const FilterIcon = () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 12H18M3 6H21M9 18H15" stroke="#F4B520" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );

    // Filter Icon for mobile filters
    const MobileFilterIcon = () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 12H18M3 6H21M9 18H15" stroke="#F4B520" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );

    return (
        <>
            <main className={styles.carListingSection}>
                {/* Desktop Search and Filter Section */}
                <div className={styles.searchAndFilterWrapper}>
                    <div className={styles.dreamCarSearchInput}>
                        <section className={styles.inputField2} >
                            <div className={styles.customSelectWrapper}>
                                <select name="condition" id="condition" defaultValue="">
                                    <option value="" disabled>
                                        Condition
                                    </option>
                                    <option value="new">New</option>
                                    <option value="second_hand">Pre-owned</option>
                                    <option value="refurbished">Refurbished</option>
                                </select>
                                <span className={styles.customArrow}>
                                    <Image src={DownArrow} alt="DownArrow" />
                                </span>
                            </div>

                            <div className={styles.inputContainer2}>
                                <span className={styles.searchIconBox}>
                                    <SearchIcon />
                                </span>
                                <input
                                    className={styles.input2}
                                    type="text"
                                    placeholder='Find Your Dream Car'
                                />
                            </div>
                            <button className={styles.customBtn2}>
                                <span>VIEW ALL CARS</span>
                                <Image src={ArrowRight} alt="Arrow Icon" className={styles.arrowIcon} />
                            </button>
                        </section>
                    </div>

                    <div className={styles.vehicleFilterPanel}>
                        <div className={selectedFilter === 'vehicleType' ? styles.selected : ''}
                            onClick={() => setSelectedFilter('vehicleType')}><h5>Vehicle Type</h5></div>
                        <div className={selectedFilter === 'brandModel' ? styles.selected : ''}
                            onClick={() => setSelectedFilter('brandModel')}><h5>Brand Model</h5></div>
                        <div className={selectedFilter === 'Location' ? styles.selected : ''}
                            onClick={() => setSelectedFilter('Location')} ><h5>Location</h5></div>
                        <div className={selectedFilter === 'PriceRange' ? styles.selected : ''}
                            onClick={() => setSelectedFilter('PriceRange')} ><h5>Price Range</h5></div>
                    </div>
                </div>

                {/* Mobile Header Section */}
                <div className={styles.mobileHeader}>
                    <h1 className={styles.mobileMainHeading}>Find Your Next Car or Bike in Just a Few Clicks</h1>
                </div>

                {/* Mobile Search Section */}
                <div className={styles.mobileSearchSection}>
                    <div className={styles.mobileSearchContainer}>
                        <input 
                            type="text" 
                            placeholder="Find Your Dream car" 
                            className={styles.mobileSearchInput}
                        />
                        <button className={styles.mobileSearchBtn}>
                            <SearchIcon />
                        </button>
                    </div>
                    
                    {/* Mobile Tab Toggle */}
                    <div className={styles.mobileTabToggle}>
                        <button
                            className={`${styles.mobileTab} ${activeTab === "Cars" ? styles.mobileTabActive : ""}`}
                            onClick={() => setActiveTab("Cars")}
                        >
                            Cars
                        </button>
                        <button
                            className={`${styles.mobileTab} ${activeTab === "Bikes" ? styles.mobileTabActive : ""}`}
                            onClick={() => setActiveTab("Bikes")}
                        >
                            Bikes
                        </button>
                    </div>
                </div>

                {/* Mobile Horizontal Scrollable Filters */}
                <div className={styles.mobileFilterScrollContainer}>
                    <div className={styles.mobileFilterPanel}>
                        <div className={`${styles.mobileFilterItem} ${selectedFilter === 'filters' ? styles.mobileFilterSelected : ''}`}
                            onClick={handleMobileFilterOpen}>
                            <MobileFilterIcon />
                            <span>Filters</span>
                        </div>
                        <div className={`${styles.mobileFilterItem} ${selectedFilter === 'condition' ? styles.mobileFilterSelected : ''}`}
                            onClick={() => setSelectedFilter('condition')}>
                            <span>Condition</span>
                        </div>
                        <div className={`${styles.mobileFilterItem} ${selectedFilter === 'vehicleType' ? styles.mobileFilterSelected : ''}`}
                            onClick={() => setSelectedFilter('vehicleType')}>
                            <span>Vehicle Type</span>
                        </div>
                        <div className={`${styles.mobileFilterItem} ${selectedFilter === 'brandModel' ? styles.mobileFilterSelected : ''}`}
                            onClick={() => setSelectedFilter('brandModel')}>
                            <span>Brand model</span>
                        </div>
                    </div>
                </div>

                {/* Desktop Toggle and Sort Section */}
                <div className={styles.toggleBtnSortBy}>
                    <div className={styles.tabToggle}>
                        <button
                            className={`${styles.tab} ${activeTab === "Cars" ? styles.active : ""}`}
                            onClick={() => setActiveTab("Cars")}
                        >
                            <h6> Cars</h6>
                        </button>
                        <button
                            className={`${styles.tab} ${activeTab === "Bikes" ? styles.active : ""}`}
                            onClick={() => setActiveTab("Bikes")}
                        >
                            <h6 className={styles.bikeBtn}>Bikes</h6>
                        </button>
                    </div>
                    <button className={`${styles.sortBy} ${toggleSortBy ? styles.SortByBtnAnimation : ""}`} onClick={handleSortBy}>
                        <h4>Sort By</h4>
                        <FilterIcon />
                    </button>
                </div>
                
                <div className={`${styles.sortByCompo} ${toggleSortBy ? styles.toggleVisible : ""}`}>
                    <SortByComponent />
                </div>
                <div className={styles.filterCards}>
                    <div className={styles.filterHidden}>
                        <SidebarFilter/>
                    </div>
                    <VehiclesListing activeTab={activeTab} />  
                </div>
            </main>

            {/* Mobile Filter Page */}
            <MobileFilterPage 
                isOpen={isMobileFilterOpen}
                onClose={handleMobileFilterClose}
                onApplyFilters={handleApplyFilters}
            />
        </>
    )
}

export default CarListing