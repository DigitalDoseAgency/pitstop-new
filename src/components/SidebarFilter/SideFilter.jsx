'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

// Assume these SVGs/images are available in your assets directory.
// Using placeholders for icons based on typical meanings or re-using from common sets.
import modelSvg from './assets/modelSvg.svg' // Settings icon
import calender from './assets/calender.svg'
import downArrow from './assets/downArrow.svg'
import partTypeSvg from './assets/partType.svg' // Engine icon
import priceSvg from './assets/price.svg' // Currency icon
import engineSvg from './assets/engineSvg.svg' // Engine icon
import breakPadsSvg from './assets/breakPadsSvg.svg' // Settings icon
import tiresSvg from './assets/tiresSvg.svg' // Tire icon
import LightingAndElectricalSvg from './assets/LightingAndElectricalSvg.svg' // Plus/Electricity icon
import suspensionSvg from './assets/suspensionSvg.svg' // Steering wheel icon

import styles from './SidebarFilter.module.css'

// Helper component for repeatable, non-collapsible list items
const StaticFilterItem = ({ icon, label }) => (
    <div className={styles.modelFilterContainer}>
        <div className={styles.filterHeaderStatic}>
            <div className={styles.modelText}>
                <Image src={icon} alt={label} width={20} height={20} />
                <h1>{label}</h1>
            </div>
            <div className={styles.staticArrowIcon}>
                {/* The red dot seen in the original code's Brake Pads is NOT in this image, 
                    so I'm omitting the red dot logic for an exact match. */}
                <Image src={downArrow} alt="ArrowIcon" width={16} height={16} className={styles.staticArrow} />
            </div>
        </div>
    </div>
)

const SideFilter = () => {
    // Search input state
    const [searchInput, setSearchInput] = useState('')

    // Dropdown open/close states (Model, Part Type)
    const [isOpenModel, setIsOpenModel] = useState(false)
    const [isOpenPartType, setIsOpenPartType] = useState(false)

    // Range state for Year (2000 to 2024 from image)
    const minYearValue = 2000
    const maxYearValue = 2024
    const [minYearVal, setMinYearVal] = useState(minYearValue)
    const [maxYearVal, setMaxYearVal] = useState(maxYearValue)
    const yearRangeRef = useRef(null)

    // Range state for Price (0 to 26300 from image)
    const minPriceValue = 0
    const maxPriceValue = 26300
    const [minPriceVal, setMinPriceVal] = useState(minPriceValue)
    const [maxPriceVal, setMaxPriceVal] = useState(maxPriceValue)
    const priceRangeRef = useRef(null)

    // State for toggling visibility of range filters (Year and Price are open by default in the image)
    const [isYearVisible, setIsYearVisible] = useState(true);
    const [isPriceVisible, setIsPriceVisible] = useState(true);

    // Effect to calculate and set the width/position of the highlighted range track for Year
    useEffect(() => {
        const rangeWidth = maxYearValue - minYearValue
        const left = ((minYearVal - minYearValue) / rangeWidth) * 100
        const right = ((maxYearVal - minYearValue) / rangeWidth) * 100
        if (yearRangeRef.current) {
            yearRangeRef.current.style.left = `${left}%`
            yearRangeRef.current.style.width = `${right - left}%`
        }
    }, [minYearVal, maxYearVal])

    // Effect to calculate and set the width/position of the highlighted range track for Price
    useEffect(() => {
        const rangeWidth = maxPriceValue - minPriceValue
        const left = ((minPriceVal - minPriceValue) / rangeWidth) * 100
        const right = ((maxPriceVal - minPriceValue) / rangeWidth) * 100
        if (priceRangeRef.current) {
            priceRangeRef.current.style.left = `${left}%`
            priceRangeRef.current.style.width = `${right - left}%`
        }
    }, [minPriceVal, maxPriceVal])


    // Handler to keep the thumbs from crossing over
    const handleMinYearChange = (e) => {
        const value = Number(e.target.value);
        setMinYearVal(Math.min(value, maxYearVal - 1));
    };

    const handleMaxYearChange = (e) => {
        const value = Number(e.target.value);
        setMaxYearVal(Math.max(value, minYearVal + 1));
    };

    const handleMinPriceChange = (e) => {
        const value = Number(e.target.value);
        setMinPriceVal(Math.min(value, maxPriceVal - 100)); // Using 100 as step
    };

    const handleMaxPriceChange = (e) => {
        const value = Number(e.target.value);
        setMaxPriceVal(Math.max(value, minPriceVal + 100)); // Using 100 as step
    };


    return (
        <section className={styles.filterFunctionCards}>
            <h1 className={styles.filterFunctionHeading}>Filters</h1>
            <input 
                type="text" 
                className={styles.filterFunctionInput}
                placeholder="" 
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)} 
            />

            {/* 1. Model Filter (Collapsible/Dropdown) */}
            <div className={styles.modelFilterContainer}>
                <div className={styles.filterHeader} onClick={() => setIsOpenModel(!isOpenModel)}>
                    <div className={styles.modelText}>
                        <Image src={modelSvg} alt="model icon" width={20} height={20} />
                        <h1>Model</h1>
                    </div>
                    <div className={`${styles.downArrow} ${isOpenModel ? styles.rotateDown : styles.rotateNone}`}>
                        <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
                    </div>
                </div>
                {/* Placeholder content for the dropdown */}
                {isOpenModel && (
                    <div className={styles.filterContent}>
                        <p className={styles.placeholderText}>Model options here</p>
                    </div>
                )}
            </div>

            {/* 2. Year Filter (Range Slider) - This filter appears open in the image, 
                but we use a toggle function to allow it to be collapsed for UI completeness */}
            <div className={styles.modelFilterContainer}>
                <div className={styles.filterHeaderRange} onClick={() => setIsYearVisible(!isYearVisible)}>
                    <div className={styles.modelText}>
                        <Image src={calender} alt="calendar icon" width={20} height={20} />
                        <h1>Year</h1>
                    </div>
                    {/* Note: The Year header does not have a dropdown icon in the image, 
                        so we omit the arrow element in the JSX here to match the layout exactly. */}
                </div>
                
                <div className={`${styles.filterContentRange} ${isYearVisible ? styles.open : ''}`}>
                    <div className={styles.rangeValues}>
                        <span>{minYearVal}</span>
                        <span>{maxYearVal}</span>
                    </div>

                    <div className={styles.sliderWrapper}>
                        <div className={styles.sliderContainer}>
                            <div className={styles.sliderTrack} />
                            <div className={styles.sliderRange} ref={yearRangeRef} />
                            <input
                                className={styles.rangeInput}
                                type="range"
                                min={minYearValue}
                                max={maxYearValue}
                                value={minYearVal}
                                onChange={handleMinYearChange}
                            />
                            <input
                                type="range"
                                min={minYearValue}
                                max={maxYearValue}
                                value={maxYearVal}
                                onChange={handleMaxYearChange}
                                className={`${styles.rangeInput} ${styles.rangeInputRight}`}
                            />
                        </div>
                    </div>

                    <div className={styles.minimumMaximum}>
                        <span>Minimum</span>
                        <span>Maximum</span>
                    </div>
                </div>
            </div>

            {/* 3. Part Type Filter (Collapsible/Dropdown) */}
            <div className={styles.modelFilterContainer}>
                <div className={styles.filterHeader} onClick={() => setIsOpenPartType(!isOpenPartType)}>
                    <div className={styles.modelText}>
                        <Image src={partTypeSvg} alt="part type icon" width={20} height={20} />
                        <h1>Part Type</h1>
                    </div>
                    <div className={`${styles.downArrow} ${isOpenPartType ? styles.rotateDown : styles.rotateNone}`}>
                        <Image src={downArrow} alt="DownArrowIcon" width={16} height={16} />
                    </div>
                </div>
                {isOpenPartType && (
                    <div className={styles.filterContent}>
                         <p className={styles.placeholderText}>Part Type options here</p>
                    </div>
                )}
            </div>

            {/* 4. Price Filter (Range Slider) */}
            <div className={styles.modelFilterContainer}>
                <div className={styles.filterHeaderRange} onClick={() => setIsPriceVisible(!isPriceVisible)}>
                    <div className={styles.modelText}>
                        <Image src={priceSvg} alt="price icon" width={20} height={20} />
                        <h1>Price</h1>
                    </div>
                    {/* Note: The Price header does not have a dropdown icon in the image, 
                        so we omit the arrow element in the JSX here to match the layout exactly. */}
                </div>
                
                <div className={`${styles.filterContentRange} ${isPriceVisible ? styles.open : ''}`}>
                    <div className={styles.rangeValues}>
                        <span>{minPriceVal}</span>
                        <span>{maxPriceVal}</span>
                    </div>

                    <div className={styles.sliderWrapper}>
                        <div className={styles.sliderContainer}>
                            <div className={styles.sliderTrack} />
                            <div className={styles.sliderRange} ref={priceRangeRef} />
                            <input
                                className={styles.rangeInput}
                                type="range"
                                min={minPriceValue}
                                max={maxPriceValue}
                                step={100}
                                value={minPriceVal}
                                onChange={handleMinPriceChange}
                            />
                            <input
                                type="range"
                                min={minPriceValue}
                                max={maxPriceValue}
                                step={100}
                                value={maxPriceVal}
                                onChange={handleMaxPriceChange}
                                className={`${styles.rangeInput} ${styles.rangeInputRight}`}
                            />
                        </div>
                    </div>

                    <div className={styles.minimumMaximum}>
                        <span>Minimum</span>
                        <span>Maximum</span>
                    </div>
                </div>
            </div>

            {/* Static Filters (Accordions without dropdown content, uses right-pointing arrow) */}
            <StaticFilterItem icon={engineSvg} label="Engines" />
            <StaticFilterItem icon={breakPadsSvg} label="Brake Pads" />
            <StaticFilterItem icon={tiresSvg} label="Tires" />
            <StaticFilterItem icon={LightingAndElectricalSvg} label="Lighting & Electrical" />
            <StaticFilterItem icon={suspensionSvg} label="Suspension & Steering" />

        </section>
    )
}

export default SideFilter