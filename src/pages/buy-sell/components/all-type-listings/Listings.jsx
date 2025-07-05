import React from 'react'
import './listings.css'
import rightArrow from './assets/rightArrow.svg'
import whiteCar from './assets/white-car-top-view.svg'
import warningSign from './assets/warning-sign.svg'
import guarantee from './assets/guarantee.svg'
import Screwdriver from './assets/Screwdriver.svg'
import HappyWomen from './assets/HappyWomen.svg'
import Financial from './assets/Financial.svg'
import Selecting from './assets/Selecting.svg'

const Listings = () => {
    return (
        <>
            <div className="background-color">
                <div className='listing-heading'>

                    <span id='main-text'>Damaged & Salvage Listings</span>
                    <span id='listingArrow'><p>List my vehicle </p> <img src={rightArrow} alt="rightArrow" /></span>

                </div>

                <div className='listing-cards' id='damage-cards'>
                    <div className='damage-listing'>
                        <img src={whiteCar} alt="whiteCar" id='whiteCar'/>
                        <img src={warningSign} alt="warningSign" id='warningSign'/>
                        <h1>Non-Functional Vehicles</h1>
                        <h2>Sell non-functional or damaged </h2>
                        <h2>vehicles for spare parts or</h2>
                        <h2>restoration</h2>
                    </div>
                    <div className='damage-listing'>
                        <img src={guarantee} alt="guarantee" />
                        <h1>Verified Buyers</h1>
                        <h2>Receive quick offers from </h2>
                        <h2>verified buyers</h2>
                    </div>
                    <div className='damage-listing'>
                        <img src={Screwdriver} alt="guarantee" />
                        <h1>Resale Options</h1>
                        <h2>Access scrap or repair-based</h2>
                        <h2>resale options</h2>
                    </div>

                </div>
                    <span id='listingArrow-mobile'><p>List my vehicle </p> <img src={rightArrow} alt="rightArrow" /></span>

                <div className='listing-heading' id='certified-heading'>
                    <span id='main-text'>Certified Listings</span>
                    <span id='listingArrow'><p>List my vehicle </p> <img src={rightArrow} alt="rightArrow" /></span>
                </div>


                <div className='listing-cards' id='certified-cards'>
                    <div className='certified-listing'>
                        <img src={HappyWomen} alt="HappyWomen" />
                        <h1>Connect</h1>
                        <h2>Connect with verified </h2>
                        <h2>buyers</h2>
                    </div>
                    <div className='certified-listing'>
                        <img src={Financial} alt="Financial" />
                        <h1>Market Trends</h1>
                        <h2>Get competitive pricing based </h2>
                        <h2>on market trends</h2>
                    </div>
                    <div className='certified-listing'>
                        <img src={Selecting} alt="Selecting" />
                        <h1>Feature Visibility</h1>
                        <h2>Feature-rich listing for maximum</h2>
                        <h2>visibility  </h2>
                    </div>

                </div>
                    <span id='listingArrow-mobile'><p>List my vehicle </p> <img src={rightArrow} alt="rightArrow" /></span>
            </div>
        </>
    )
}

export default Listings
