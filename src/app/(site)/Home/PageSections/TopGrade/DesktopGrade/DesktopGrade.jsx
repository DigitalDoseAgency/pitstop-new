'use client'
import React from 'react'
import Part from '../image.png'
import { MdLocationPin } from "react-icons/md";
import style from './DesktopGrade.module.css'

const DesktopGrade = () => {

    const spareParts =
    {
        image: Part,
        partName: "Coolant Red 1.5L",
        location: "Sharjah",
        price: "1,127.18 AED"
    }

    return (
        <>
            <div className={style.topGradeSection}>
                <div className={style.gradeBg}>
                    <section className={style.topHeading} >
                        <span>
                            <h1 data-text="Top Grade" >Top Grade</h1>
                        </span>
                        <span>
                            <h1 data-text="Verified" >Verified</h1>
                        </span>
                        <span>
                            <h1 data-text="Reliable" >Reliable</h1>
                        </span>
                    </section>
                    <section className={style.TopCards} style={{marginBottom: "20px"}}>
                        <div className={style.PartsSection1}>
                            <section className={style.leftCards}>
                                <div className={style.oilCard}>
                                    <span className={style.productImg}>
                                        <img src={spareParts.image.src} alt="part" />
                                    </span>
                                    <span className={style.oilCardContent}>
                                        <h1>{spareParts.partName}</h1>
                                        <div className={style.oilCardLocation}>
                                            <span><MdLocationPin /><h3>Location :</h3></span>
                                            <h4>{spareParts.location}</h4>
                                        </div>
                                    </span>
                                </div>
                                <div className={style.oilCard}>
                                    <span className={style.productImg}>
                                        <img src={spareParts.image.src} alt="part" />
                                    </span>
                                    <span className={style.oilCardContent}>
                                        <h1>{spareParts.partName}</h1>
                                        <div className={style.oilCardLocation}>
                                            <span><MdLocationPin /><h3>Location :</h3></span>
                                            <h4>{spareParts.location}</h4>
                                        </div>
                                    </span>
                                </div>
                            </section>
                            <section className={style.centerText}>


                                <h1> Most Demanded</h1>
                                <h2>Spare-Parts</h2>


                            </section>
                            <section className={style.rightCards}>
                                <div className={style.oilCard}>
                                    <span className={style.productImg}>
                                        <img src={spareParts.image.src} alt="part" />
                                    </span>
                                    <span className={style.oilCardContent}>
                                        <h1>{spareParts.partName}</h1>
                                        <div className={style.oilCardLocation}>
                                            <span><MdLocationPin /><h3>Location :</h3></span>
                                            <h4>{spareParts.location}</h4>
                                        </div>
                                    </span>
                                </div>
                                <div className={style.oilCard}>
                                    <span className={style.productImg}>
                                        <img src={spareParts.image.src} alt="part" />
                                    </span>
                                    <span className={style.oilCardContent}>
                                        <h1>{spareParts.partName}</h1>
                                        <div className={style.oilCardLocation}>
                                            <span><MdLocationPin /><h3>Location :</h3></span>
                                            <h4>{spareParts.location}</h4>
                                        </div>
                                    </span>
                                </div>
                            </section>
                        </div>
                        {/* <div className={style.PartsSection2}></div> */}
                    </section>




                    <section className={style.TopCards}>
                        <div className={style.PartsSection1}>
                            <section className={style.leftCards}>
                                <div className={style.oilCard2}>
                                    <span className={style.productImg2}>
                                        <img src={spareParts.image.src} alt="part" />
                                    </span>
                                    <span className={style.oilCardContent2}>
                                        <h1>{spareParts.partName}</h1>
                                        <div className={style.oilCardLocation2}>
                                            <span><MdLocationPin /><h3>Location :</h3></span>
                                            <h4>{spareParts.location}</h4>
                                        </div>
                                          <h5>{spareParts.price}</h5>
                                    </span>
                                </div>
                            </section>
                            <section className={style.centerText}>
                                <div className={style.oilCard2}>
                                    <span className={style.productImg2}>
                                        <img src={spareParts.image.src} alt="part" />
                                    </span>
                                    <span className={style.oilCardContent2}>
                                        <h1 style={{color:'black'}}>{spareParts.partName}</h1>
                                        <div className={style.oilCardLocation2}>
                                            <span><MdLocationPin /><h3>Location :</h3></span>
                                            <h4>{spareParts.location}</h4>
                                        </div>
                                          <h5>{spareParts.price}</h5>
                                    </span>
                                </div>

                            </section>
                            <section className={style.rightCards}>
                                <div className={style.oilCard2}>
                                    <span className={style.productImg2}>
                                        <img src={spareParts.image.src} alt="part" />
                                    </span>
                                    <span className={style.oilCardContent2}>
                                        <h1>{spareParts.partName}</h1>
                                        <div className={style.oilCardLocation2}>
                                            <span><MdLocationPin /><h3>Location :</h3></span>
                                            <h4>{spareParts.location}</h4>
                                        </div>
                                        <h5>{spareParts.price}</h5>
                                    </span>
                                </div>
                            </section>
                        </div>
                        <div className={style.PartsSection2}></div>
                    </section>
                </div>
            </div>
        </>
    )
}

export default DesktopGrade
