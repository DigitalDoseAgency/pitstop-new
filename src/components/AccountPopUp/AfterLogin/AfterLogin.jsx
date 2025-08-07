'use client';
import React, { useState } from 'react';
import style from './AfterLogin.module.css';
import { FaHeart, FaBell, FaFileInvoiceDollar } from 'react-icons/fa';
import { RiHeartAddLine } from "react-icons/ri";
import AuthFlow from '../../../app/AuthFlow/AuthFlow';

const AfterLogin = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className={style.AfterLogin}>
      <button
        className={style.loginBtn}
        onClick={() => setShowPopup(true)}
      >
        LOGIN IN/ SIGN UP
      </button>

      {showPopup && (
        <div className={style.popupContainer}>
          <AuthFlow onClose={() => setShowPopup(false)} />
        </div>
      )}

      <div className={style.optionsBox}>
        <div className={style.option}>
          <FaHeart className={style.icon} />
          <span>Favorites</span>
        </div>
        <div className={style.option}>
          <FaFileInvoiceDollar className={style.icon} />
          <span>Evaluate price</span>
        </div>
        <div className={style.option}>
          <FaBell className={style.icon} />
          <span>Notifications</span>
        </div>
      </div>

      <ul className={style.linkList}>
        <li>Register as tow <span>&gt;</span></li>
        <li>Register your Business <span>&gt;</span></li>
        <li>Membership <span>&gt;</span></li>
        <li>Term and Conditions <span>&gt;</span></li>
        <li>FAQ <span>&gt;</span></li>
        <li>Contact Us <span>&gt;</span></li>
      </ul>
    </div>
  );
};

export default AfterLogin;
