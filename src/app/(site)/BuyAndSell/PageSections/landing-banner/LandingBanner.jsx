'use client'
import React from 'react'
import styles from './landingBanner.module.css'
import landingBannerImg from '../../../../../../public/BuyAndSellAssets/landing-banner/landingBannerImg.svg'
import ArrowRight from '../../../../../../public/BuyAndSellAssets/landing-banner/ArrowRight.svg'
import OrangeArrowRight from '../../../../../../public/BuyAndSellAssets/landing-banner/OrangeArrowRight.svg'
import Image from 'next/image';

const LandingBanner = () => {
  return (
    <>
      <div className={styles.landingBannerSection}>
        <Image src={landingBannerImg} alt="landingBannerImg" layout="fill" objectFit="cover" />

        <div className={styles.landingBannerContent}>
          <h1 className={styles.buyAndSellText}>Buy & Sell Cars & Bikes </h1>
          <h1 className={styles.fatAndSecureText}>Fast, Secure & Hassle-Free</h1>
          <h1 className={styles.whetherText}>"Whether you're searching for your dream car or selling your old one,</h1>
          <h1 className={styles.pitstopText}>Pitstop makes transactions simple and seamless."</h1>
          <div className={styles.findAndSellBtns}>
            <button className={styles.findVehicleBtn}>
              <span>Find a vehicle</span>
              <Image src={ArrowRight} alt="Arrow Icon" className={styles.arrowIcon} />
            </button>
            <button className={`${styles.findVehicleBtn} ${styles.sellVehicleBtn}`}>
              <span>Sell a vehicle</span>
              <Image src={OrangeArrowRight} alt="Arrow Icon" className={styles.arrowIcon} />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default LandingBanner