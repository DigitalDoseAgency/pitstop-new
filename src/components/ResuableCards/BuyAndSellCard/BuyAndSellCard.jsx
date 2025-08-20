'use client'
import React from 'react'
import { FaRegHeart, FaUser, FaHeart } from "react-icons/fa6"
import { PiSpeedometerFill } from "react-icons/pi"
import { BsFillFuelPumpFill } from "react-icons/bs"
import { GiGearStickPattern } from "react-icons/gi"
import { MdArrowOutward } from "react-icons/md"
import Image from 'next/image'

import style from './buyAndSell.module.css'

const BuyAndSellCard = ({
  vehicleImg = "/CardAssets/car.png",
  vehicleName = "Rolls Royce Ghost",
  manufactureYear = "2016",
  kilometers = "7,0000",
  fuelType = "Petrol",         // Petrol / Diesel
  transmission = "Automatic",  // Automatic / Manual
  owner = "1st",               // 1st / 2nd / 3rd
  price = "AED 2,399,000",
  onViewDetails = () => { },
  isFav = false,
  onToggleFav = () => { },    // Function passed as prop
}) => {
  return (
    <div className={style.buyAndSellCard}>
      <section className={style.cardImgContainer}>
        <Image
          src={vehicleImg}
          alt="vehicleImg"
          fill
          className={style.cardImg}
        />

        {isFav ? (
          <FaHeart className={style.addToFavIconActive} onClick={onToggleFav} />
        ) : (
          <FaRegHeart className={style.addToFavIcon} onClick={onToggleFav} />
        )}
      </section>

      <section className={style.cardContentContainer}>
        {/* Vehicle name and year */}
        <span className={style.cardHeading}>
          <h1>{vehicleName}</h1>
          <span>-</span>
          <h1>{manufactureYear}</h1>
        </span>

        {/* Icons and Info */}
        <div className={style.carInfo}>
          <span><PiSpeedometerFill className={style.infoIcons} /> {kilometers} Km</span>
          <span className={style.dot}>•</span>
          <span><BsFillFuelPumpFill className={style.infoIcons} /> {fuelType}</span>
          <span className={style.dot}>•</span>
          <span><GiGearStickPattern className={style.infoIcons} /> {transmission}</span>
        </div>

        {/* Owner */}
        <div className={style.owner}>
          <FaUser className={style.infoIcons} /> {owner} Owner
        </div>

        {/* Price and Button */}
        <div className={style.bottomRow}>
          <h2>{price}</h2>
          <button onClick={onViewDetails}>
            View Details <MdArrowOutward />
          </button>
        </div>
      </section>
    </div>
  )
}

export default BuyAndSellCard
