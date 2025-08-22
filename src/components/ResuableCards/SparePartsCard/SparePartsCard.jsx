'use client'
import React from 'react'
import { IoLocationSharp } from "react-icons/io5";
import { GiMechanicGarage } from "react-icons/gi";
import Image from 'next/image';

import style from './sparePartsCard.module.css'

const SparePartsCard = ({
  partImg = "/CardAssets/image.png",
  partName = "Genuine BMW 5-Series Front Bumper",
  manufactureYear = "2016",
  price = "AED 2500",
  Condition = "Used (Excellent)",
  Compatible = "BMW 5-Series (2018-2021)",
  Location = "Sharjah",
  Seller = "Car Zilla Auto Service",
  QuickTags = ["OEM", "Genuine", "Fast Delivery", "Genuine", "Fast Delivery", "Genuine", "Fast Delivery"],
  onViewDetails = () => { },
}) => {

  return (
    <div className={style.sparePartsCard}>
      <section className={style.CardImageSection}>
        <Image src={partImg} alt="vehicleImg" width={400} height={300} className={style.cardImg} />
      </section>
      <section className={style.CardTextContent}>
        <div className={style.cardHeading}>
          <span className={`${style.partName} ${style.singleLineEllipsis}`}>{partName}</span>
          <span className={style.singleLineEllipsis}>{manufactureYear}</span>
        </div>

        <div className={style.CardPrice}>
          <h1 className={style.singleLineEllipsis}>{price}</h1>
        </div>

        <div className={style.CardPrice}>
          <span>
            <h2>Condition:</h2>
            <h3 className={style.singleLineEllipsis}>{Condition}</h3>
          </span>
          <span>
            <h2>Compatible:</h2>
            <h3 className={style.singleLineEllipsis}>{Compatible}</h3>
          </span>
          <span>
            <section className={style.iconsBox}>
              <IoLocationSharp className={style.icon} />
              <h2>Location:</h2>
            </section>
            <h3 className={style.singleLineEllipsis}>{Location}</h3>
          </span>
          <span>
            <section className={style.iconsBox}>
              <GiMechanicGarage className={style.icon} />
              <h2>Seller:</h2>
            </section>
            <h3 className={style.singleLineEllipsis}>{Seller}</h3>
          </span>
        </div>


        <div className={style.QuickTags}>
          {QuickTags.slice(0, 3).map((tag, index) => (
            <span key={index}>
              {tag}
            </span>
          ))}

          {QuickTags.length > 3 && (
            <span>
              +{QuickTags.length - 3} more
            </span>
          )}
        </div>



        <button className={style.cardBtn} onClick={onViewDetails}>View Details</button>
      </section>
    </div>
  )
}

export default SparePartsCard
