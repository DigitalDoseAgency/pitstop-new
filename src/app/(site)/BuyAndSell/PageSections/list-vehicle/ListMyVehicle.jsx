'use client'
import React, { useState } from 'react'
import styles from './listMyVehicle.module.css'
import Image from 'next/image'
import backgroundSvg from '../../../../../public/BuyAndSellAssets/listVehicle/backgroundSvg.svg'
import LogoImg1 from '../../../../../public/BuyAndSellAssets/listVehicle/image-2.svg'
import LogoImg2 from '../../../../../public/BuyAndSellAssets/listVehicle/image-3.svg'
import LogoImg3 from '../../../../../public/BuyAndSellAssets/listVehicle/image-4.svg'
import LogoImg4 from '../../../../../public/BuyAndSellAssets/listVehicle/image-5.svg'
import LogoImg5 from '../../../../../public/BuyAndSellAssets/listVehicle/image-10.svg'
import LogoImg6 from '../../../../../public/BuyAndSellAssets/listVehicle/image-7.svg'
import LogoImg7 from '../../../../../public/BuyAndSellAssets/listVehicle/image-8.svg'


const ListMyVehicle = () => {
    const [selected, setSelected] = useState("normal");

    return (
        <>
            <div className={styles['list-my-vehicle-section']}>
                <Image src={backgroundSvg} alt="backgroundSvg" className={styles['backgroundSvg']} />
                
                {/* Mobile heading - outside form container */}
                <div className={styles['heading-section-mobile']}>
                    <h2>Sell Your Car or Bike</h2>
                    <h2 style={{ color: "#f4b520" }}>Get the Best Deal Instantly</h2>
                </div>

                <div className={styles['heading-and-from']}>
                    {/* Desktop heading */}
                    <div className={styles['heading-section']}>
                        <h2>Sell Your Car or Bike </h2>
                        <h1>Get the Best Deal</h1>
                        <h1>Instantly</h1>
                    </div>

                    <div id={styles['form-container']}>
                        <div className={styles['form-card']}>
                            <div className={styles['toggle-container']}>
                                <button
                                    className={`${styles['toggle-btn']} ${selected === "normal" ? styles['active'] : ""}`}
                                    onClick={() => setSelected("normal")}
                                >
                                    <span>Normal</span>
                                </button>
                                <button
                                    className={`${styles['toggle-btn']} ${selected === "accidental" ? styles['active'] : ""}`}
                                    onClick={() => setSelected("accidental")}
                                >
                                    <span>Accidental</span>
                                </button>
                            </div>

                            <div className={styles['input-group']}>
                                <h1>Enter Your Details</h1>
                                <div className={styles['input-wrapper']}>
                                    <span className={styles['country-code']}>U A E</span>
                                    <input type="text" placeholder="XX XXX XXXX" />
                                </div>
                            </div>
                            <div className={styles['input-group']}>
                                <h1>Enter Your  Car/Bike Details</h1>
                                <div className={styles['input-wrapper']}>
                                    <span className={styles['country-code']}>U A E</span>
                                    <input type="text" placeholder="XX XXX XXXX" />
                                </div>
                            </div>

                            <button className={styles['list-btn']}>List My Vehicle</button>

                            <div className={styles['divider']}>
                                <div></div>
                                <span>OR</span>
                            </div>

                            <p className={styles['select-text']}>Select your Car/ Bike Brand</p>

                            <div className={styles['logo-grid']}>
                                <div className={styles['logo-box']}><Image src={LogoImg1} alt="Brand Logo" /></div>
                                <div className={styles['logo-box']}><Image src={LogoImg2} alt="Brand Logo" /></div>
                                <div className={styles['logo-box']}><Image src={LogoImg3} alt="Brand Logo" /></div>
                                <div className={styles['logo-box']}><Image src={LogoImg4} alt="Brand Logo" /></div>
                                <div className={styles['logo-box']}><Image src={LogoImg5} alt="Brand Logo" /></div>
                                <div className={styles['logo-box']}><Image src={LogoImg6} alt="Brand Logo" /></div>
                                <div className={styles['logo-box']}><Image src={LogoImg7} alt="Brand Logo" /></div>
                                <div className={styles['view-all-box']}>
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