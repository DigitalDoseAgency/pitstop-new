import React, { useState } from 'react'
import './whyUs.css'
import Circle from './assets/CIRCLE.svg'
import Circle2 from './assets/CIRCLE.svg'
import SportsCar from './assets/sports-car.svg'

const WhyUs = () => {

    const [isRotate, setIsRotate] = useState("");



   
    return (
        <>
            <div className="whyUs-section">
                <h1 className='main-heading-why'>Why Choose <span style={{ color: "#F4B520" }}>Pitstop</span></h1>

                <div className="car-animation">
                    <div className="circle">
                        <img src={Circle} alt="Circle" className='circle-svg' />
                        <img src={Circle2} alt="Circle" className='inner-circle-svg' />
                        <img src={SportsCar} alt="Circle" onClick={() => setIsRotate("")}    className={`iSportsCar ${isRotate}`  }
                        />
                        <span className="four-reasons">
                            <div  onClick={() => setIsRotate("left-top")}  className={`reason ${isRotate === "left-top" ? "selected" : ""}`}>
                                <h1>Verified Buyers & Sellers</h1>
                                <p>Secure transactions with trusted users</p>
                            </div>
                            <div onClick={() => setIsRotate("right-top")}  className={`reason ${isRotate === "right-top" ? "selected" : ""}`}>
                                <h1>Smart Pricing Suggestion</h1>
                                <p>Get competitive rates based on real-time markettrends</p>
                            </div>
                            <div onClick={() => setIsRotate("left-bottom")} className={`reason ${isRotate === "left-bottom" ? "selected" : ""}`}>
                                <h1>Exclusive Salvage Listings</h1>
                                <p>The only platform in the UAE offering a resale solution damaged vehicles</p>
                            </div>
                            <div onClick={() => setIsRotate("right-bottom")} className={`reason ${isRotate === "right-bottom" ? "selected" : ""}`}>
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
