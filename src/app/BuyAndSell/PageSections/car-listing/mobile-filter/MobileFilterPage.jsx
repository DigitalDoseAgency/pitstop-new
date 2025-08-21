'use client'
import React, { useState } from 'react'
import styles from './MobileFilterPage.module.css'

const MobileFilterPage = ({ isOpen, onClose, onApplyFilters }) => {
    const [selectedFilters, setSelectedFilters] = useState({
        bodyType: '',
        year: '',
        kmsDriven: '',
        fuel: '',
        transmission: '',
        features: '',
        colour: '',
        serviceHistory: '',
        owners: '',
        badge: '',
        brands: []
    });

    const [activeFilterSection, setActiveFilterSection] = useState('Model / Body Type');

    // Search Icon SVG Component
    const SearchIcon = () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );

    // Back Arrow SVG Component
    const BackArrow = () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5M12 19L5 12L12 5" stroke="#2D3748" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );

    const bodyTypes = [
        { id: 'hatchback', name: 'Hatchback', icon: '🚗' },
        { id: 'suv', name: 'Suv/Muv', icon: '🚙' },
        { id: 'sedan', name: 'Sedan', icon: '🚘' },
        { id: 'van', name: 'Van/Mini', icon: '🚐' },
        { id: 'truck', name: 'Truck', icon: '🚚' },
        { id: 'convertible', name: 'Convertible', icon: '🏎️' },
        { id: 'coupe', name: 'Coupe/Sports', icon: '🏁' },
        { id: 'ev', name: 'EV', icon: '⚡' }
    ];

    const brands = [
        { id: 'toyota', name: 'Toyota', logo: '🔴' },
        { id: 'porsche', name: 'Porsche', logo: '🖤' },
        { id: 'hyundai', name: 'Hyundai', logo: '🔵' },
        { id: 'volkswagen', name: 'Volkswagen', logo: '🔵' },
        { id: 'nissan', name: 'Nissan', logo: '🔴' },
        { id: 'ford', name: 'Ford', logo: '🔵' },
        { id: 'mercedes', name: 'Mercedes Benz', logo: '⭐' },
        { id: 'aston', name: 'Aston Martin', logo: '🟢' },
        { id: 'bmw', name: 'BMW', logo: '🔵' },
        { id: 'ferrari', name: 'Ferrari', logo: '🟡' },
        { id: 'audi', name: 'Audi', logo: '🔴' },
        { id: 'lamborghini', name: 'Lamborghini', logo: '🖤' },
        { id: 'jaguar', name: 'Jaguar', logo: '🟢' },
        { id: 'tesla', name: 'Tesla', logo: '🔴' }
    ];

    const filterSections = [
        'Model / Body Type',
        'Year',
        'Kms Driven',
        'Fuel',
        'Transmission',
        'Features',
        'Colour',
        'Service History',
        'Owners',
        'Badge'
    ];

    const handleBodyTypeSelect = (bodyType) => {
        setSelectedFilters(prev => ({
            ...prev,
            bodyType: prev.bodyType === bodyType ? '' : bodyType
        }));
    };

    const handleBrandSelect = (brandId) => {
        setSelectedFilters(prev => ({
            ...prev,
            brands: prev.brands.includes(brandId) 
                ? prev.brands.filter(id => id !== brandId)
                : [...prev.brands, brandId]
        }));
    };

    const handleApplyFilters = () => {
        onApplyFilters(selectedFilters);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className={styles.mobileFilterOverlay}>
            <div className={styles.mobileFilterPage}>
                {/* Back Arrow - Top Row */}
                <div className={styles.backArrowRow}>
                    <button className={styles.backButton} onClick={onClose}>
                        <BackArrow />
                    </button>
                </div>

                {/* Header with Title and Search - Second Row */}
                <div className={styles.filterHeader}>
                    <h1 className={styles.filterTitle}>Filters</h1>
                    <div className={styles.searchContainer}>
                        <SearchIcon />
                        <input 
                            type="text" 
                            placeholder="Search" 
                            className={styles.searchInput}
                        />
                    </div>
                </div>

                <div className={styles.filterContent}>
                    {/* Left Sidebar */}
                    <div className={styles.filterSidebar}>
                        {filterSections.map((section) => (
                            <div 
                                key={section}
                                className={`${styles.filterSidebarItem} ${
                                    activeFilterSection === section ? styles.activeSidebarItem : ''
                                }`}
                                onClick={() => setActiveFilterSection(section)}
                            >
                                {section}
                            </div>
                        ))}
                    </div>

                    {/* Right Content Area */}
                    <div className={styles.filterMainContent}>
                        {activeFilterSection === 'Model / Body Type' && (
                            <>
                                <h2 className={styles.sectionTitle}>Body type</h2>
                                <div className={styles.bodyTypeGrid}>
                                    {bodyTypes.map((type) => (
                                        <div 
                                            key={type.id}
                                            className={`${styles.bodyTypeCard} ${
                                                selectedFilters.bodyType === type.id ? styles.selectedBodyType : ''
                                            }`}
                                            onClick={() => handleBodyTypeSelect(type.id)}
                                        >
                                            <div className={styles.bodyTypeIcon}>
                                                <div className={styles.carIcon}></div>
                                            </div>
                                            <span className={styles.bodyTypeName}>{type.name}</span>
                                        </div>
                                    ))}
                                </div>

                                <h2 className={styles.sectionTitle}>All Brands</h2>
                                <div className={styles.brandsGrid}>
                                    {brands.map((brand) => (
                                        <div 
                                            key={brand.id}
                                            className={`${styles.brandItem} ${
                                                selectedFilters.brands.includes(brand.id) ? styles.selectedBrand : ''
                                            }`}
                                            onClick={() => handleBrandSelect(brand.id)}
                                        >
                                            <div className={styles.brandCheckbox}></div>
                                            <div className={styles.brandLogoContainer}>
                                                <div className={styles.brandLogo}>{brand.logo}</div>
                                            </div>
                                            <span className={styles.brandName}>{brand.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {activeFilterSection === 'Year' && (
                            <div className={styles.filterSection}>
                                <h2 className={styles.sectionTitle}>Select Year Range</h2>
                                <div className={styles.yearOptions}>
                                    {['2024', '2023', '2022', '2021', '2020', 'Older'].map(year => (
                                        <div key={year} className={styles.yearOption}>
                                            <input type="checkbox" id={year} />
                                            <label htmlFor={year}>{year}</label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeFilterSection === 'Fuel' && (
                            <div className={styles.filterSection}>
                                <h2 className={styles.sectionTitle}>Fuel Type</h2>
                                <div className={styles.fuelOptions}>
                                    {['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'].map(fuel => (
                                        <div key={fuel} className={styles.fuelOption}>
                                            <input type="checkbox" id={fuel} />
                                            <label htmlFor={fuel}>{fuel}</label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Apply Button - Bottom Right */}
                <div className={styles.filterFooter}>
                    <button className={styles.applyButton} onClick={handleApplyFilters}>
                        Apply
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MobileFilterPage;