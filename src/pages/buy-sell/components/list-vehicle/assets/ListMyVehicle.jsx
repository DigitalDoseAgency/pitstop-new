import React from 'react'
import './listMyVehicle.css'
import backgroundSvg from './assets/backgroundSvg.svg'

const ListMyVehicle = () => {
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
                    <div className="form-container">
      <div className="toggle-buttons">
        <button className="btn active">Normal</button>
        <button className="btn">Accidental</button>
      </div>

      <div className="input-group">
        <label>Enter Your Details</label>
        <div className="input-wrapper">
          <span className="country-code">U A E</span>
          <input type="text" placeholder="XX XXX XXXX" />
        </div>
      </div>

      <div className="input-group">
        <label>Enter Your Car/Bike Details</label>
        <div className="input-wrapper">
          <span className="country-code">U A E</span>
          <input type="text" placeholder="XX XXX XXXX" />
        </div>
      </div>

      <button className="list-btn">List My Vehicle</button>

      <div className="divider">
        <span>OR</span>
      </div>

      <p className="select-text">Select your Car/ Bike Brand</p>

      <div className="logo-grid">
        <div className="logo-box"><img src={LogoImg} alt="Brand Logo" /></div>
        <div className="logo-box"><img src={LogoImg} alt="Brand Logo" /></div>
        <div className="logo-box"><img src={LogoImg} alt="Brand Logo" /></div>
        <div className="logo-box"><img src={LogoImg} alt="Brand Logo" /></div>
        <div className="logo-box"><img src={LogoImg} alt="Brand Logo" /></div>
        <div className="logo-box"><img src={LogoImg} alt="Brand Logo" /></div>
        <div className="logo-box"><img src={LogoImg} alt="Brand Logo" /></div>
        <div className="view-all-box">
          <button>View All</button>
        </div>
      </div>
    </div>

                </div>
            </div>
        </>
    )
}

export default ListMyVehicle
