'use client'
import React, { useState } from 'react'
import Image from 'next/image';
import styles from './carListing.module.css'
import ArrowRight from '../../../../../public/BuyAndSellAssets/landing-banner/ArrowRight.svg'
import searchIcon from '../../../../../public/BuyAndSellAssets/Car-listings/DownArrow.svg'
import DownArrow from '../../../../../public/BuyAndSellAssets/Car-listings/DownArrow.svg'
import filterLogo from '../../../../../public/BuyAndSellAssets/Car-listings/filterLogo.svg'
import GoldenDownArrow from '../../../../../public/BuyAndSellAssets/Car-listings/GoldenDownArrow.svg'
import SidebarFilter from '@/components/SidebarFilter/SidebarFilter';
import SortByComponent from '@/components/sortBy/SortByComponent';
import VehiclesListing from '../bike-car-cards/VehiclesListing';
const CarListing = () => {
    const [activeTab, setActiveTab] = useState("Cars");
    const [selectedFilter, setSelectedFilter] = useState("");
    const [toggleSortBy , setToggleSortBy] = useState(false)

    const handleSortBy = () => {
        setToggleSortBy(!toggleSortBy)
    }

    return (
        <>
            <main className={styles.carListingSection}>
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
                                    <Image className={styles.searchIcon2} src={searchIcon} alt="searchIcon" />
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

                {/* mobile search bar */}
                <div className={styles.searchContainer}>
                    <div className={styles.searchBox}>
                        <input type="text" placeholder="Find Your Dream car" />
                        <button className={styles.searchBtn}>
                            <img src={searchIcon} alt="Search" />
                        </button>
                    </div>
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
                            <h6>Bikes</h6>
                        </button>
                    </div>
                </div>

                <div className={styles.mobileVehicleFilterPanel}>
                    <div className={selectedFilter === 'filter' ? styles.selected : ''}
                        onClick={() => setSelectedFilter('filter')} >
                        <span><img src={filterLogo} alt="filterLogo" /></span>
                        <h5>Filters</h5>
                    </div>
                    <div className={selectedFilter === 'condition' ? styles.selected : ''}
                        onClick={() => setSelectedFilter('condition')}>
                        <h5>Condition</h5>
                    </div>
                    <div className={selectedFilter === 'VehicleType' ? styles.selected : ''}
                        onClick={() => setSelectedFilter('VehicleType')}><h5>Vehicle Type</h5></div>
                    <div className={selectedFilter === 'brandModel' ? styles.selected : ''}
                        onClick={() => setSelectedFilter('brandModel')} ><h5>Brand Model</h5></div>
                    <div className={selectedFilter === 'Location' ? styles.selected : ''}
                        onClick={() => setSelectedFilter('Location')} ><h5>Location</h5></div>
                    <div className={selectedFilter === 'priceRange' ? styles.selected : ''}
                        onClick={() => setSelectedFilter('priceRange')}><h5>Price Range</h5></div>
                </div>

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
                        <img src={GoldenDownArrow} alt="DownArrow" />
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
        </>
    )
}

export default CarListing