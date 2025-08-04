'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { GiTowTruck } from "react-icons/gi";
import { FaRegUserCircle } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import style from './navbar.module.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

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
    { label: <>Spare&nbsp;Parts</> , href: '/SpareParts' },
    { label: 'Service', href: '/garage' },
  ];

  return (
    <nav className={`${style.navbar} ${isScrolled ? style.scrolled : ''}`}>
      <span>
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
        <button>
          <GiTowTruck className={style.truckIcon} />
          <span>Tow</span>
        </button>
        <button>
          <FaRegUserCircle className={style.truckIcon} />
          <span>Account</span>
          <IoMdArrowDropdown className={style.truckIcon} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
