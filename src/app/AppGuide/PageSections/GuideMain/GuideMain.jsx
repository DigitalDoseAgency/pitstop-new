'use client'
import Image from 'next/image'
import styles from './guideMain.module.css'
import phoneImage from './assets/image.png'
import backgroundImage from './assets/image202.png'

const GuideMain = () => {
  return (
    <div className={styles.container} style={{ backgroundImage: `url(${backgroundImage.src})` }}>
      <div className={styles.step} style={{ gridArea: 'step1' }}>
        <div className={styles.number}>1</div>
        <h2 style={{ textAlign: "center" }}>Download Pitstop App</h2>
        <p style={{ textAlign: "center" }}>Enter your vehicle's <br/>location and issue.</p>
      </div>
      <div className={styles.step} style={{ gridArea: 'step2' }}>
        <div className={styles.number}>2</div>
        <h2 style={{ textAlign: "center" }}>Request a Tow</h2>
        <p style={{ textAlign: "center" }}>Enter your vehicle's<br/> location and issue.</p>
      </div>
      <div className={styles.phoneMockup} style={{ gridArea: 'phone' }}>
        <Image src={phoneImage} alt="Phone Mockup" width={260} height={520} className={styles.phoneImage} unoptimized />
      </div>
      <div className={styles.step} style={{ gridArea: 'step3' }}>
        <div className={styles.number}>3</div>
        <h2 style={{ textAlign: "center" }}>Track Your Tow</h2>
        <p style={{ textAlign: "center" }}>See the driver's ETA in<br/> real-time.</p>
      </div>
      <div className={styles.step} style={{ gridArea: 'step4' }}>
        <div className={styles.number}>4</div>
        <h2 style={{ textAlign: "center" }}>Get Help</h2>
        <p style={{ textAlign: "center" }}>Driver arrives and takes <br/>your car to the desired <br/>location.</p>
      </div>
    </div>
  )
}

export default GuideMain
