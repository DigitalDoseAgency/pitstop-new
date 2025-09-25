'use client'
import React, { useState } from 'react'
import styles from './whyUs.module.css'
import Image from 'next/image'
import Circle from '../../../../../../public/BuyAndSellAssets/whyUs/CIRCLE.svg'
import Circle2 from '../../../../../../public/BuyAndSellAssets/whyUs/CIRCLE.svg'
import SportsCar from '../../../../../../public/BuyAndSellAssets/whyUs/sports-car.svg'

const WhyUs = () => {

    const [isRotate, setIsRotate] = useState("");

    return (
        <>
            <div className={styles["whyUs-section"]}>
                <h1 className={styles['main-heading-why']}>Why Choose <span style={{ color: "#F4B520" }}>Pitstop</span></h1>

                <div className={styles["car-animation"]}>
                    <div className={styles["circle"]}>
                        <Image src={Circle} alt="Circle" className={styles['circle-svg']} width={400} height={400} />
                        <Image src={Circle2} alt="Circle" className={styles['inner-circle-svg']} width={300} height={300} />
                        <Image 
                            src={SportsCar} 
                            alt="Sports Car" 
                            onClick={() => setIsRotate("")} 
                            className={`${styles['iSportsCar']} ${styles[isRotate]}`}
                            width={80} 
                            height={40}
                        />
                        <span className={styles["four-reasons"]}>
                            <div onClick={() => setIsRotate("left-top")} className={`${styles["reason"]} ${isRotate === "left-top" ? styles["selected"] : ""}`}>
                                <h1>Verified Buyers & Sellers</h1>
                                <p>Secure transactions with trusted users</p>
                            </div>
                            <div onClick={() => setIsRotate("right-top")} className={`${styles["reason"]} ${isRotate === "right-top" ? styles["selected"] : ""}`}>
                                <h1>Smart Pricing Suggestion</h1>
                                <p>Get competitive rates based on real-time markettrends</p>
                            </div>
                            <div onClick={() => setIsRotate("left-bottom")} className={`${styles["reason"]} ${isRotate === "left-bottom" ? styles["selected"] : ""}`}>
                                <h1>Exclusive Salvage Listings</h1>
                                <p>The only platform in the UAE offering a resale solution damaged vehicles</p>
                            </div>
                            <div onClick={() => setIsRotate("right-bottom")} className={`${styles["reason"]} ${isRotate === "right-bottom" ? styles["selected"] : ""}`}>
                                <h1>Easy Listings</h1>
                                <p>Post Your Car Or Bike In Minutes</p>
                            </div>
                        </span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default WhyUs