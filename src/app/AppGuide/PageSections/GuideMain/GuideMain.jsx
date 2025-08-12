'use client'
import Image from 'next/image'
import styles from './guideMain.module.css'
import phoneImage from './assets/mobile.png'
import backgroundImage from './assets/image202.png'

const GuideMain = () => {
  return (
    <>
      <div
        className={styles.container}
        style={{
          backgroundImage: `url(${backgroundImage.src})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center center",
          backgroundSize: "cover"
        }}
      >
        <h2 className={styles.heading}>Steps to Request a Tow</h2>
        <div className={styles.phoneMockup} style={{ gridArea: 'phone' }}>
          <Image src={phoneImage} alt="Phone Mockup" width={260} height={520} className={styles.phoneImage} unoptimized />
        </div>


        <section className={styles.cardContainer}>
          <div className={`${styles.step} ${styles.firstCard}`} style={{ gridArea: 'step1' }}>
            <div className={styles.number}>1</div>
            <div className={styles.stepText}>
              <h2>Download Pitstop App</h2>
              <p>Enter your vehicle's location and issue.</p>
            </div>
          </div>



          <div className={`${styles.step} ${styles.secondCard}`} style={{ gridArea: 'step2' }}>
            <div className={styles.number}>2</div>
            <div className={styles.stepText}>
              <h2>Request a Tow</h2>
              <p>Enter your vehicle's location and issue.</p>
            </div>
          </div>



          <div className={`${styles.step} ${styles.thirdCard}`} style={{ gridArea: 'step3' }}>
            <div className={styles.number}>3</div>
            <div className={styles.stepText}>
              <h2>Track Your Tow</h2>
              <p>See the driver's ETA in real-time.</p>
            </div>
          </div>



          <div className={`${styles.step} ${styles.fourthCard}`} style={{ gridArea: 'step4' }}>
            <div className={styles.number}>4</div>
            <div className={styles.stepText}>
              <h2>Get Help</h2>
              <p>Driver arrives and takes your car to the desired location.</p>
            </div>
          </div>
        </section>



      </div>
    </>
  )
}

export default GuideMain
