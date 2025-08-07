import React from 'react'
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { GiGearStickPattern } from "react-icons/gi";
import { IoLocationSharp } from "react-icons/io5";
import { MdArrowOutward } from "react-icons/md";
import Image from 'next/image';

import style from './rentCard.module.css'

const RentCard = ({
  vehicleImg = "/CardAssets/car.png",
  vehicleName = "Rolls Royce Ghost ",
  manufactureYear = "2016",
  location = "UAE Dubai",
  fuelType = "Petrol",         // Petrol / Diesel
  transmission = "Automatic",  // Automatic / Manual
  pricePerDay = "380 AED",
  pricePerWeek = "2500 AED",
  onViewDetails = () => { },
  isFav = false,
  onToggleFav = () => { },    // Function passed as prop
}) => {
  return (
    <div className={style.rentCard}>
      <section className={style.cardImgContainer}>
        <Image src={vehicleImg} alt="vehicleImg" width={400} height={300} className={style.cardImg} />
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
          <span><IoLocationSharp className={style.infoIcons} /> {location}</span>
          <span className={style.dot}>•</span>
          <span><BsFillFuelPumpFill className={style.infoIcons} /> {fuelType}</span>
          <span className={style.dot}>•</span>
          <span><GiGearStickPattern className={style.infoIcons} /> {transmission}</span>
        </div>



        {/* Price and Button */}
        <div className={style.bottomRow}>
          <section className={style.pricesBox}>
            <span>
              <h3>Per Day</h3>
              <h2>{pricePerDay}</h2>
            </span>
            <span>
              <h3>Per Week</h3>
              <h2>{pricePerWeek}</h2>
            </span>
          </section>
          <button onClick={onViewDetails}>
            View Details <MdArrowOutward className={style.ArrowIcon} />
          </button>
        </div>
      </section>

    </div>
  )
}

export default RentCard
