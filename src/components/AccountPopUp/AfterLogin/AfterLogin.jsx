'use client';
import React, { useState } from 'react';
import style from './AfterLogin.module.css';
import { FaHeart, FaBell, FaFileInvoiceDollar } from 'react-icons/fa';
import { useRouter } from 'next/navigation';

const AfterLogin = ({ closeNavbarSection, openLoginPopup, closeSlider }) => {
  const router = useRouter();
  const [showContact, setShowContact] = useState(false);

  const navigateToTow = () => {
    router.push('/Registration?type=towPartner');
    closeNavbarSection && closeNavbarSection();
    closeSlider && closeSlider();
  };

  const navigateToBusiness = () => {
    router.push('/Registration?type=business');
    closeNavbarSection && closeNavbarSection();
    closeSlider && closeSlider();
  };

  const navigateToNotifications = () => {
    router.push('/Notifications');
    closeNavbarSection && closeNavbarSection();
    closeSlider && closeSlider();
  };

  // ✅ Popup handlers
  const openContactPopup = () => {
    setShowContact(true);
    closeNavbarSection && closeNavbarSection();
    closeSlider && closeSlider();
  };

  const closeContactPopup = () => {
    setShowContact(false);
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
        <div className={style.option} onClick={navigateToNotifications}>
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
        <li onClick={openContactPopup}>Contact Us <span>&gt;</span></li>
      </ul>

      {/* ✅ Contact Us Popup */}
      {showContact && (
        <div className={style.contactOverlay}>
          <div className={style.contactPopup}>
            <button className={style.closeBtn} onClick={closeContactPopup}>✖</button>
            <h2 className={style.contactTitle}>Contact us</h2>
            <p className={style.contactText}>
              Anything on your mind? Just reach out! <br />
              Pitstop support team is available <b>9am to 9pm</b> <br />
              <span className={style.contactDays}>Mon – Sun</span>
            </p>
            <div className={style.contactBox}>
              <span className={style.contactIcon}>📧</span>
              <span>Dinegfy@gmail.com</span>
            </div>
            <div className={style.contactBox}>
              <span className={style.contactIcon}>📞</span>
              <span>85859658545</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AfterLogin;
