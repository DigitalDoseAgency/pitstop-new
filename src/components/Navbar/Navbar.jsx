'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { GiTowTruck } from "react-icons/gi";
import { FaRegUserCircle } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import style from './navbar.module.css';
import AfterLogin from '../AccountPopUp/AfterLogin/AfterLogin';
import AuthFlow from '../../app/AuthFlow/AuthFlow'; // Import here instead

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showPopupSection, setShowPopupSection] = useState(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false); // ⬅ Login popup state
  const pathname = usePathname();
  const navigate = useRouter();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Buy/Sell', href: '/BuyAndSell' },
    { label: 'Rent', href: '/Rent' },
    { label: <>Spare&nbsp;Parts</>, href: '/SpareParts' },
    { label: 'Service', href: '/Services' },
  ];

  return (
    <>
      <nav className={`${style.navbar} ${isScrolled ? style.scrolled : ''}`}>
        <span onClick={() => navigate.push('/')} style={{ cursor: "pointer" }}>
          <Image src="/NavAssets/PitStopLog.webp" alt="Logo" width={161} height={42} />
        </span>

        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`${style.navLink} ${pathname === link.href ? style.active : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className={style.navBtns}>
          <button className={style.towBtn}>
            <GiTowTruck className={style.truckIcon} />
            <span>Tow</span>
          </button>

          {/* Account with Popup */}
          <div className={style.accountWrapper}>
            <button
              className={style.accountBtn}
              onClick={() => setShowPopupSection(prev => !prev)}
            >
              <FaRegUserCircle className={style.truckIcon} />
              <span>Account</span>
              <IoMdArrowDropdown className={style.truckIcon} />
            </button>

            {showPopupSection && (
              <div className={style.popupWrapper}>
                <AfterLogin
                  closeNavbarSection={() => setShowPopupSection(false)}
                  openLoginPopup={() => {
                    setShowLoginPopup(true); // Open login popup
                    setShowPopupSection(false); // Close account section
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Global login popup */}
      {showLoginPopup && (
        <div className={style.globalLoginPopup}>
          <AuthFlow onClose={() => setShowLoginPopup(false)} />
        </div>
      )}
    </>
  );
};

export default Navbar;
