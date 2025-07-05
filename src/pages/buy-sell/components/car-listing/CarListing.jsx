import React, { useState } from 'react'
import './carListing.css'
import ArrowRight from '../landing-banner/assets/ArrowRight.svg'
import searchIcon from '../../../spare-parts/assets/searchIcon.svg'
import DownArrow from './assets/DownArrow.svg'
import filterLogo from './assets/filterLogo.svg'
import GoldenDownArrow from './assets/GoldenDownArrow.svg'
import VehiclesListing from '../bike-car-cards/VehiclesListing'
import SidebarFilter from '../reuseable-components/SidebarFilter/SidebarFilter'
import SortByComponent from '../reuseable-components/sortBy/SortByComponent'


const CarListing = () => {

    const [activeTab, setActiveTab] = useState("Cars");
    const [selectedFilter, setSelectedFilter] = useState("");
    const [toggleSortBy , setToggleSortBy] = useState(false)

    const handleSortBy = () => {
        setToggleSortBy(!toggleSortBy)
    }

    return (
        <>
            <main className='carListing-section'>
                <h1 id='main-heading'>
                    Find Your Next Car or Bike in <span style={{ color: "#F4B520" }}>Just a Few Clicks</span>
                </h1>

                <div className="dream-car-search-input">
                    <section className='input-field2' >
                        <div className="custom-select-wrapper">
                            <select name="condition" id="condition" defaultValue="">
                                <option value="" disabled id='Condition'>
                                    Condition
                                </option>
                                <option value="new">New</option>
                                <option value="second_hand">Pre-owned</option>
                                <option value="refurbished">Refurbished</option>
                            </select>
                            <span className="custom-arrow">
                                <img src={DownArrow} alt="DownArrow" />
                            </span>
                        </div>

                        <div className='input-container2'>

                            <span className="searchIcon-box">
                                <img id='search-icon2' src={searchIcon} alt="searchIcon" />
                            </span>
                            <input
                                id='input2'
                                type="text"
                                placeholder='Find Your Dream Car'
                            // value={partInput1}
                            // onChange={(e) => setPartInput1(e.target.value)}
                            />
                        </div>
                        <button className="custom-btn2">
                            <span>VIEW ALL CARS</span>
                            <img src={ArrowRight} alt="Arrow Icon" className="arrow-icon" />
                        </button>
                    </section>
                </div>

                <div className="vehicle-filter-panel">
                    <div className={selectedFilter === 'vehicleType' ? 'selected' : ''}
                        onClick={() => setSelectedFilter('vehicleType')}><h5>Vehicle Type</h5></div>
                    <div className={selectedFilter === 'brandModel' ? 'selected' : ''}
                        onClick={() => setSelectedFilter('brandModel')}><h5>Brand Model</h5></div>
                    <div className={selectedFilter === 'Location' ? 'selected' : ''}
                        onClick={() => setSelectedFilter('Location')} ><h5>Location</h5></div>
                    <div className={selectedFilter === 'PriceRange' ? 'selected' : ''}
                        onClick={() => setSelectedFilter('PriceRange')} ><h5>Price Range</h5></div>
                </div>

                {/* mobile search bar */}
                <div className="search-container">
                    <div className="search-box">
                        <input type="text" placeholder="Find Your Dream car" />
                           <button className="search-btn">
                            <img src={searchIcon} alt="Search" />
                        </button>
                    </div>
                    <div className="tab-toggle">
                        <button
                            className={`tab ${activeTab === "Cars" ? "active" : ""}`}
                            onClick={() => setActiveTab("Cars")}
                        >
                            <h6> Cars</h6>
                        </button>
                        <button
                            className={`tab ${activeTab === "Bikes" ? "active" : ""}`}
                            onClick={() => setActiveTab("Bikes")}
                        >
                            <h6>Bikes</h6>
                        </button>
                    </div>
                </div>

                <div className="mobile-vehicle-filter-panel">

                    <div className={selectedFilter === 'filter' ? 'selected' : ''}
                        onClick={() => setSelectedFilter('filter')}             >
                        <span><img src={filterLogo} alt="filterLogo" /></span>
                        <h5>Filters</h5>
                    </div>

                    <div className={selectedFilter === 'condition' ? 'selected' : ''}
                        onClick={() => setSelectedFilter('condition')}>
                        <h5>Condition</h5>
                    </div>
                    <div className={selectedFilter === 'VehicleType' ? 'selected' : ''}
                        onClick={() => setSelectedFilter('VehicleType')}><h5>Vehicle Type</h5></div>

                    <div className={selectedFilter === 'brandModel' ? 'selected' : ''}
                        onClick={() => setSelectedFilter('brandModel')} ><h5>Brand Model</h5></div>

                    <div className={selectedFilter === 'Location' ? 'selected' : ''}
                        onClick={() => setSelectedFilter('Location')} ><h5>Location</h5></div>

                    <div className={selectedFilter === 'priceRange' ? 'selected' : ''}
                        onClick={() => setSelectedFilter('priceRange')}><h5>Price Range</h5></div>
                </div>



                <div className="toggleBtn-sortBy">
                    <div className="tab-toggle">
                        <button
                            className={`tab ${activeTab === "Cars" ? "active" : ""}`}
                            onClick={() => setActiveTab("Cars")}
                        >
                            <h6> Cars</h6>
                        </button>
                        <button
                            className={`tab ${activeTab === "Bikes" ? "active" : ""}`}
                            onClick={() => setActiveTab("Bikes")}
                        >
                            <h6 className='bike-btn'>Bikes</h6>
                        </button>
                    </div>

                    <button className={`sortBy ${toggleSortBy ? " SortByBtnAnimation" : ""}`} onClick={handleSortBy}>
                        <h4>Sort By</h4>
                        <img src={GoldenDownArrow} alt="DownArrow" />
                    </button>
                </div>
                
                <div className={`sortByCompo ${toggleSortBy ? " toggleVisible" : ""} `}>
                        <SortByComponent />


                </div>
                <div className="filter-cards">

                    <div id='filter-hidden'>
                    <SidebarFilter/>

                    </div>
                    <VehiclesListing  activeTab = {activeTab}   />  
                </div>
            </main>
        </>
    )
}

export default CarListing
