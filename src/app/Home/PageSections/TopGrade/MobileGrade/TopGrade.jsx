'use client'
import React, { useState } from 'react'
import Part from '../image.png'
import { MdLocationPin } from "react-icons/md";
import style from './topGrade.module.css'

const TopGrade = () => {
    const [showAll, setShowAll] = useState(false)

    const spareParts = {
        image: Part,
        partName: "Coolant Red 1.5L",
        location: "Sharjah",
        price: "1,127.18 AED"
    }

    // Dummy data: 8 parts
    const partsArray = Array(8).fill(spareParts)

    return (
        <div className={style.topGradeSection}>
            <div className={style.gradeBg}>
                
                {/* Heading */}
                <section className={style.topHeading}>
                    <span><h1 data-text="Top Grade">Top Grade</h1></span>
                    <span><h1 data-text="Verified">Verified</h1></span>
                    <span><h1 data-text="Reliable">Reliable</h1></span>
                </section>

                {/* Most Demanded text */}
                <section className={style.centerText}>
                    <h1>Most Demanded</h1>
                    <h2>Spare-Parts</h2>
                </section>

                {/* Cards */}
                <section className={style.TopCards}>
                    <div className={style.PartsSection1}>
                        {partsArray.map((part, index) => {
                            // On mobile: hide cards > 4 unless showAll = true
                            const isHiddenOnMobile = index >= 4 && !showAll
                            return (
                                <div 
                                  key={index} 
                                  className={`${style.oilCard} ${isHiddenOnMobile ? style.mobileHidden : ""}`}
                                >
                                    <span className={style.productImg}>
                                        <img src={part.image.src} alt="part"/>
                                    </span>
                                    <span className={style.oilCardContent}>
                                        <h1>{part.partName}</h1>
                                        <div className={style.oilCardLocation}>
                                            <span><MdLocationPin /><h3>Location :</h3></span>
                                            <h4>{part.location}</h4>
                                        </div>
                                        <h5>{part.price}</h5>
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </section>

                {/* View All button (mobile only) */}
                <button 
                    className={style.viewAllButton} 
                    onClick={() => setShowAll(!showAll)}
                >
                    {showAll ? "Show Less" : "View All"}
                </button>
            </div>
        </div>
    )
}

export default TopGrade
