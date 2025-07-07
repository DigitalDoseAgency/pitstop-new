import React from 'react'
import downloadImg from './assets/downloadImg.svg'
import Gplay from './assets/Gplay.svg'
import mobileVector from './assets/mobileVector.svg'
import style from './TowApp.module.css'

const TowApp = () => {
  return (
    <>
      <div className={style.TowAppSection}>
        <div className={style.downloadableSection}>
          <section className={style.downloadBtns}>
            <h1>Download Now!!</h1>
            <h3>Pitstop, Towing Services with a touch of a button.</h3>
            <span>
              <img src={downloadImg} alt="img" loading='lazy' decoding='async' />
              <img src={Gplay} alt="img" loading='lazy' decoding='async' />
            </span>
          </section>
          <section>
            <img src={mobileVector} alt="img" loading='lazy' decoding='async' />
          </section>
        </div>
      </div>
    </>
  )
}

export default TowApp
