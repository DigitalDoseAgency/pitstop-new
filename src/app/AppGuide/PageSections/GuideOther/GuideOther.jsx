"use client";
import React from "react";
import Image from "next/image";
import styles from "./guideOther.module.css";
import TowTruckImage from "./assets/truck.png";
import CallIcon from "./assets/call.png";
import ClockIcon from "./assets/clock.png";
import ForwardClockIcon from "./assets/forwardclock.png";

const GuideOther = () => {
  return (
    <div className={styles.container}>
      <div className={styles.textSection}>
        <h1 className={styles.title}>Towing Made Easy – Any Vehicle, Anytime</h1>
        <p className={styles.description}>
          We provide trusted towing and special care for everything from two-wheelers to heavy vehicles, making sure every ride keeps moving without hassle.
        </p>
      </div>
      <div className={styles.imageSection}>
        <Image src={TowTruckImage} alt="Towing Truck" width={500} height={250} />
      </div>
      <div className={styles.buttonsSection}>
        <button className={styles.button}>
          <Image src={ClockIcon} alt="Clock" width={35} height={35} />
          Less than 30 MIN to <br/>reach at your place
        </button>
        <button className={styles.button}>
          <Image src={ForwardClockIcon} alt="Forward Clock" width={35} height={35} />
          24×7 EMERGENCY <br/>Towing Service
        </button>
        <button className={styles.button}>
          <Image src={CallIcon} alt="Call" width={35} height={35} />
          EMERGENCY CALL
        </button>
      </div>
    </div>
  );
};

export default GuideOther;
