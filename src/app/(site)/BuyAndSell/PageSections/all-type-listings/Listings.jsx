'use client'
import React from 'react'
import styles from './listings.module.css'
import Image from 'next/image'
import whiteCar from '../../../../../../public/BuyAndSellAssets/listings/white-car-top-view.svg'
import warningSign from '../../../../../../public/BuyAndSellAssets/listings/warning-sign.svg'
import guarantee from '../../../../../../public/BuyAndSellAssets/listings/guarantee.svg'
import Screwdriver from '../../../../../../public/BuyAndSellAssets/listings/Screwdriver.svg'
import HappyWomen from '../../../../../../public/BuyAndSellAssets/listings/HappyWomen.svg'
import Financial from '../../../../../../public/BuyAndSellAssets/listings/Financial.svg'
import Selecting from '../../../../../../public/BuyAndSellAssets/listings/Selecting.svg'

const Listings = () => {
     const GrayArrow = () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.5 5L15.5 12L8.5 19" stroke="#696969" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );
    return (
        <>
            <div className={styles['background-color']}>
                <div className={styles['listing-heading']}>

                    <span id={styles['main-text']}>Damaged & Salvage Listings</span>
                    <span id={styles['listingArrow']}>
                        <p>List my vehicle </p> 
                        <GrayArrow />
                    </span>

                </div>

                <div className={styles['listing-cards']} id={styles['damage-cards']}>
                    <div className={styles['damage-listing']}>
                        <Image src={whiteCar} alt="whiteCar" id={styles['whiteCar']} width={80} height={60} />
                        <Image src={warningSign} alt="warningSign" id={styles['warningSign']} width={30} height={30} />
                        <h1>Non-Functional Vehicles</h1>
                        <h2>Sell non-functional or damaged </h2>
                        <h2>vehicles for spare parts or</h2>
                        <h2>restoration</h2>
                    </div>
                    <div className={styles['damage-listing']}>
                        <Image src={guarantee} alt="guarantee" width={60} height={60} />
                        <h1>Verified Buyers</h1>
                        <h2>Receive quick offers from </h2>
                        <h2>verified buyers</h2>
                    </div>
                    <div className={styles['damage-listing']}>
                        <Image src={Screwdriver} alt="guarantee" width={60} height={60} />
                        <h1>Resale Options</h1>
                        <h2>Access scrap or repair-based</h2>
                        <h2>resale options</h2>
                    </div>

                </div>
                <span id={styles['listingArrow-mobile']}>
                    <p>List my vehicle </p> 
                    <GrayArrow />
                </span>

                <div className={styles['listing-heading']} id={styles['certified-heading']}>
                    <span id={styles['main-text']}>Certified Listings</span>
                    <span id={styles['listingArrow']}>
                        <p>List my vehicle </p> 
                        <GrayArrow />
                    </span>
                </div>

                <div className={styles['listing-cards']} id={styles['certified-cards']}>
                    <div className={styles['certified-listing']}>
                        <Image src={HappyWomen} alt="HappyWomen" width={60} height={60} />
                        <h1>Connect</h1>
                        <h2>Connect with verified </h2>
                        <h2>buyers</h2>
                    </div>
                    <div className={styles['certified-listing']}>
                        <Image src={Financial} alt="Financial" width={60} height={60} />
                        <h1>Market Trends</h1>
                        <h2>Get competitive pricing based </h2>
                        <h2>on market trends</h2>
                    </div>
                    <div className={styles['certified-listing']}>
                        <Image src={Selecting} alt="Selecting" width={60} height={60} />
                        <h1>Feature Visibility</h1>
                        <h2>Feature-rich listing for maximum</h2>
                        <h2>visibility  </h2>
                    </div>

                </div>
                <span id={styles['listingArrow-mobile']}>
                    <p>List my vehicle </p> 
                    <GrayArrow />
                </span>
            </div>
        </>
    )
}

export default Listings