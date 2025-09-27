import React from 'react'
import style from './EstimatePrice.module.css'
import EntryPoint from './Form/EntryPoint'
const EstimatePrice = () => {
  return (
    <main className={style.EstimatePrice}>
      <div  className={style.EstimatePriceContainer}>
        <div className={style.TextSection}>
          Sell Your Car or Bike <br />
          <h1>Get the Best Deal <br />Instantly.</h1>
        </div>
        <div className={style.FormSection}><EntryPoint/></div>
      </div>
    </main>
  )
}

export default EstimatePrice
