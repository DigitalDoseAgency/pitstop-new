import React, { useState } from 'react'
import './listMyVehicle.css'
import backgroundSvg from './assets/backgroundSvg.svg'
import LogoImg1 from './assets/image-2.svg'
import LogoImg2 from './assets/image-3.svg'
import LogoImg3 from './assets/image-4.svg'
import LogoImg4 from './assets/image-5.svg'
import LogoImg5 from './assets/image-10.svg'
import LogoImg6 from './assets/image-7.svg'
import LogoImg7 from './assets/image-8.svg'


const ListMyVehicle = () => {
    const [selected, setSelected] = useState("normal");

    return (
        <>
            <div className="list-my-vehicle-section">
                <img src={backgroundSvg} alt="backgroundSvg" className='backgroundSvg' />
                <div className='heading-and-from'>

                    <div className='heading-section'>
                        <h2>Sell Your Car or Bike </h2>
                        <h1>Get the Best Deal</h1>
                        <h1>Instantly</h1>
                    </div>


                    <div id='form-container'>

                        <div className="form-card">
                            <div className='heading-section-mobile'>
                                <h2>Sell Your Car or Bike </h2>
                                <h2 style={{ color: "#f4b520" }}>Get the Best Deal Instantly</h2>
                            </div>
                            <div className="toggle-container">
                                <button
                                    className={`toggle-btn ${selected === "normal" ? "active" : ""}`}
                                    onClick={() => setSelected("normal")}
                                >
                                    <span>Normal</span>
                                </button>
                                <button
                                    className={`toggle-btn ${selected === "accidental" ? "active" : ""}`}
                                    onClick={() => setSelected("accidental")}
                                >
                                    <span>Accidental</span>
                                </button>
                            </div>

                            <div className="input-group">
                                <h1>Enter Your Details</h1>
                                <div className="input-wrapper">
                                    <span className="country-code">U A E</span>
                                    <input type="text" placeholder="XX XXX XXXX" />
                                </div>
                            </div>
                            <div className="input-group">
                                <h1>Enter Your  Car/Bike Details</h1>
                                <div className="input-wrapper">
                                    <span className="country-code">U A E</span>
                                    <input type="text" placeholder="XX XXX XXXX" />
                                </div>
                            </div>

                            <button className="list-btn">List My Vehicle</button>

                            <div className="divider">
                                <div></div>
                                <span>OR</span>
                            </div>

                            <p className="select-text">Select your Car/ Bike Brand</p>

                            <div className="logo-grid">
                                <div className="logo-box"><img src={LogoImg1} alt="Brand Logo" /></div>
                                <div className="logo-box"><img src={LogoImg2} alt="Brand Logo" /></div>
                                <div className="logo-box"><img src={LogoImg3} alt="Brand Logo" /></div>
                                <div className="logo-box"><img src={LogoImg4} alt="Brand Logo" /></div>
                                <div className="logo-box"><img src={LogoImg5} alt="Brand Logo" /></div>
                                <div className="logo-box"><img src={LogoImg6} alt="Brand Logo" /></div>
                                <div className="logo-box"><img src={LogoImg7} alt="Brand Logo" /></div>
                                <div className="view-all-box">
                                    <button>View All</button>
                                </div>
                            </div>



                        </div>
                    </div>


                </div>
            </div>
        </>
    )
}

export default ListMyVehicle
