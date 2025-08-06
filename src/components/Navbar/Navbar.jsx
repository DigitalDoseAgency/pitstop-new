'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation'
import Image from 'next/image';
import { GiTowTruck } from "react-icons/gi";
import { FaRegUserCircle } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import style from './navbar.module.css';
import AfterLogin from '../AccountPopUp/AfterLogin/AfterLogin'; 

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const pathname = usePathname();
  const navigate = useRouter()

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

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
    <nav className={`${style.navbar} ${isScrolled ? style.scrolled : ''}`}>
      <span onClick={() => navigate.push('/')} style={{cursor: "pointer"}}>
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
            onClick={() => setShowPopup(prev => !prev)}
          >
            <FaRegUserCircle className={style.truckIcon} />
            <span>Account</span>
            <IoMdArrowDropdown className={style.truckIcon} />
          </button>

          {showPopup && (
            <div className={style.popupWrapper}>
              <AfterLogin />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
