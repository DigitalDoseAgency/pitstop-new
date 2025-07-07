import React from 'react'
import Device from './assets/Device.svg'
import Num1 from './assets/Group 1410086089.svg'
import Num2 from './assets/Group 1410086090.svg'
import Num3 from './assets/Group 1410086093.svg'
import mobileVector from './assets/mobileVector.svg'


import style from './TowGraphics.module.css'

const TowGraphics = () => {
  return (
    <>
      <div className={style.TowGraphicsSection}>
        <section><img src={Device} alt="mobile" loading='lazy' decoding='async' /></section>
        <div className={style.towCards}>
          <span>
            <div className={style.imgContainerTow}>  <img src={Num1} alt="img" loading='lazy' decoding='async' /></div>
            <h1>Request a Tow</h1>
            <h3>Enter your vehicle’s location and issue.</h3>
          </span>
          <span>
            <div className={style.imgContainerTow}>  <img src={Num2} alt="img" loading='lazy' decoding='async' /></div>
            <h1>Request a Tow</h1>
            <h3>Enter your vehicle’s location and issue.</h3>
          </span>
          <span>
            <div className={style.imgContainerTow}>  <img src={Num3} alt="img" loading='lazy' decoding='async' /></div>
            <h1>Request a Tow</h1>
            <h3>Enter your vehicle’s location and issue.</h3>
          </span>
        </div>
      </div>
    </>
  )
}

export default TowGraphics
