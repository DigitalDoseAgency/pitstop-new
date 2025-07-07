import React from 'react'
import { FaArrowLeftLong } from "react-icons/fa6";

import style from './heroSection.module.css'

const HeroSection = () => {
  return (
    <>
      <main className={style.heroSection}>
        <div className={style.textContent}>
          <h1><span style={{color: "white"}}> Car Stopped?</span> <br />
           Request a Tow in Seconds</h1>
          <p>
            Whether you're stuck on the highway or at home, request a tow anytime, anywhere. Track your driver’s location in real-time and get help when you need it.
          </p>
          <button>Request Tow Now <FaArrowLeftLong size={18} className={style.arrow}/></button>
        </div>
      </main>
    </>
  )
}

export default HeroSection
