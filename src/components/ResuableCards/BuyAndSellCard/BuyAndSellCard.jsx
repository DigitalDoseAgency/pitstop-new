'use client'
import React from 'react'
import { FaRegHeart } from "react-icons/fa6";
import { PiSpeedometerFill } from "react-icons/pi";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { GiGearStickPattern } from "react-icons/gi";
import { FaUser } from "react-icons/fa6";
import { MdArrowOutward } from "react-icons/md";
import Image from 'next/image';

import style from './buyAndSell.module.css'

const BuyAndSellCard = ({ vehicleImg = "/CardAssets/car.png", vehicleName = "Default Vehicle" }) => {
  return (
    <div className={style.buyAndSellCard}>
      <section style={style.cardImgContainer}>
        <Image src={vehicleImg} alt="vehicleImg" width={400} height={300} className={style.cardImg} />
      </section>
      <section style={style.cardContentContainer}>
        <h1>{vehicleName}</h1>
      </section>
    </div>
  )
}

export default BuyAndSellCard
