'use client'

import React from 'react'
import { FiSearch } from 'react-icons/fi'
import style from './homeHero.module.css'

const Hero = () => {
  return (
    <header className={style.heroSection}>
      <video autoPlay loop muted className={style.backgroundVideo}>
        <source src="/HomeAssets/Hero/PitStopBg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className={style.heroContent}>
        <h1>Auto Care, Simplified</h1>
        <h2>Find<span>. </span>Fix<span>. </span>Drive<span>. </span></h2>

        <div className={style.searchSection}>
          <div className={style.inputWrapper}>
            <input type="text" placeholder="Search Cars / Bikes / Spare Parts" />
            <FiSearch className={style.searchIcon} />
          </div>
         <button>Explore</button>



        </div>
      </div>
    </header>
  )
}

export default Hero
