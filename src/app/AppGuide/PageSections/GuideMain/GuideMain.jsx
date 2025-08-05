'use client'
import Image from 'next/image'
import styles from './guideMain.module.css'
import phoneImage from './assets/image202.png'

const GuideMain = () => {
  return (
    <div className={styles.container}>
      <div className={styles.step} style={{ gridArea: 'step1' }}>
        <div className={styles.number}>1</div>
        <h3>Download Pitstop App</h3>
        <p>Enter your vehicle's location and issue.</p>
      </div>
      <div className={styles.step} style={{ gridArea: 'step2' }}>
        <div className={styles.number}>2</div>
        <h3>Request a Tow</h3>
        <p>Enter your vehicle's location and issue.</p>
      </div>
      <div className={styles.phoneMockup} style={{ gridArea: 'phone' }}>
        <Image src={phoneImage} alt="Phone Mockup" width={260} height={520} className={styles.phoneImage} unoptimized />
      </div>
      <div className={styles.step} style={{ gridArea: 'step3' }}>
        <div className={styles.number}>3</div>
        <h3>Track Your Tow</h3>
        <p>See the driver's ETA in real-time.</p>
      </div>
      <div className={styles.step} style={{ gridArea: 'step4' }}>
        <div className={styles.number}>4</div>
        <h3>Get Help</h3>
        <p>Driver arrives and takes your car to the desired location.</p>
      </div>
    </div>
  )
}

export default GuideMain
