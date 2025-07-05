import React from 'react'
import './landingBanner.css'
import landingBannerImg from './assets/landingBannerImg.svg'
import ArrowRight from './assets/ArrowRight.svg'
import OrangeArrowRight from './assets/OrangeArrowRight.svg'


const LandingBanner = () => {
  return (
    <>
      <div className="landing-banner-section">
        <img src={landingBannerImg} alt="landingBannerImg" />

        <div className="landing-banner-content">
          <h1 id='BuyAndSell-text'>Buy & Sell Cars & Bikes </h1>
          <h1 id='FatAndSecure-text'>Fast, Secure & Hassle-Free</h1>
          <h1 id='Whether-text'>"Whether you're searching for your dream car or selling your old one,</h1>
          <h1 id='Pitstop-text'>Pitstop makes transactions simple and seamless."</h1>
          <div className="findAndSell-btns">
            <button className="find-vehicle-btn">
              <span>Find a vehicle</span>
              <img src={ArrowRight} alt="Arrow Icon" className="arrow-icon" />
            </button>
            <button className="find-vehicle-btn" id='sell-vehicle-btn'>
              <span>Sell a vehicle</span>
              <img src={OrangeArrowRight} alt="Arrow Icon" className="arrow-icon" />
            </button>
          
          </div>
        </div>
      </div>
    </>
  )
}

export default LandingBanner
