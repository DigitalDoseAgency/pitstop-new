'use client';
import React, { useState } from 'react';
import style from './BeforeLogin.module.css';
import { FaHeart, FaBell, FaFileInvoiceDollar, FaEdit } from 'react-icons/fa';
import { FaChevronRight } from 'react-icons/fa6';
import { useRouter } from 'next/navigation';
import useRegistrationStore from '@/store/registrationStore';
import ContactPopup from '../../ContactPopup/ContactPopup'; 

const BeforeLogin = ({ closeNavbarSection, closeSlider }) => {
  const router = useRouter();
  const [showContact, setShowContact] = useState(false); 

  // ✅ Pull state from registration store
  const registrationType = useRegistrationStore((state) => state.registrationType);
  const getFormData = useRegistrationStore((state) => state.getFormData);

  const formData = registrationType ? getFormData(registrationType) : {};

  const displayName =
    formData.name || formData.businessName || formData.contactPerson || "Customer";

  const displayMobile =
    formData.mobile ||
    formData.mobileNumber ||
    formData.contactNumber ||
    "+91 0000000000";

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

  return (
    <div className={style.AfterLogin}>
      {/* Profile Section */}
      <div className={style.profileBox}>
        <div>
          <h3>Hi, {displayName}</h3>
          <p>{displayMobile}</p>
        </div>
        <FaEdit className={style.editIcon} />
      </div>

      {/* Options */}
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

      {/* Links */}
      <ul className={style.linkList}>
        <li onClick={navigateToTow}>
          Register as tow <FaChevronRight />
        </li>
        <li onClick={navigateToBusiness}>
          Register your Business <FaChevronRight />
        </li>
        <li>
          Membership <FaChevronRight />
        </li>
        <li>
          Term and Conditions <FaChevronRight />
        </li>
        <li>
          FAQ <FaChevronRight />
        </li>
        <li onClick={() => setShowContact(true)}> 
          Contact Us <FaChevronRight />
        </li>
      </ul>

      {/* Logout */}
      <button className={style.logoutBtn}>Logout</button>

      {/* Contact Popup */}
      <ContactPopup isOpen={showContact} onClose={() => setShowContact(false)} />
    </div>
  );
};

export default BeforeLogin;
