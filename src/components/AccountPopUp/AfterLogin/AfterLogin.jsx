'use client';
import React from 'react';
import style from './AfterLogin.module.css';
import { FaHeart, FaBell, FaFileInvoiceDollar } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

const AfterLogin = ({ closeNavbarSection, openLoginPopup }) => {
  const router = useRouter()

  const navigateToTow = () => {
    router.push('/Registration?type=towPartner'); // match store key exactly
    closeNavbarSection();
  };

  const navigateToBusiness = () => {
    router.push('/Registration?type=business');
    closeNavbarSection();
  };


  return (
    <div className={style.AfterLogin}>
      <button
        className={style.loginBtn}
        onClick={openLoginPopup}
      >
        LOGIN IN / SIGN UP
      </button>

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
        <li onClick={navigateToTow}>Register as tow <span>&gt;</span></li>
        <li onClick={navigateToBusiness}>Register your Business <span>&gt;</span></li>
        <li>Membership <span>&gt;</span></li>
        <li>Term and Conditions <span>&gt;</span></li>
        <li>FAQ <span>&gt;</span></li>
        <li>Contact Us <span>&gt;</span></li>
      </ul>
    </div>
  );
};

export default AfterLogin;
