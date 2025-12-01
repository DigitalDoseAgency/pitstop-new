'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { GiTowTruck } from "react-icons/gi";
import { FaRegUserCircle } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import AfterLogin from '../AccountPopUp/AfterLogin/AfterLogin';
import BeforeLogin from '../AccountPopUp/BeforeLogin/BeforeLogin';
import AuthFlow from '../../app/(site)/AuthFlow/AuthFlow';
import { RxHamburgerMenu } from "react-icons/rx";
import { IoLocationOutline, IoSearchOutline, IoFilterOutline } from "react-icons/io5";
import { PiUserCircleLight } from "react-icons/pi";
import { RxCross2 } from "react-icons/rx";

import style from './navbar.module.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [showPopupSection, setShowPopupSection] = useState(false);
    const [showLoginPopup, setShowLoginPopup] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    // ✅ ADDED: State to track if the component has mounted on the client
    const [isMounted, setIsMounted] = useState(false); 
    
    const pathname = usePathname();
    const navigate = useRouter();

    useEffect(() => {
        // ✅ ADDED: Set isMounted to true after the client component mounts
        setIsMounted(true); 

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

    const closeSlider = () => {
        setIsDrawerOpen(false);
    };

    // 💡 Wrapper component for the DESKTOP buttons which cause the hydration error
    const DesktopButtons = () => (
        <div className={style.navBtns}>
            <button 
                className={style.towBtn} 
                onClick={() => navigate.push('/(site)/AppGuide')} 
                // Removed fdprocessedid by client-side rendering
            >
                <GiTowTruck className={style.truckIcon} />
                <span>Tow</span>
            </button>

            <div className={style.accountWrapper}>
                <button
                    className={style.accountBtn}
                    onClick={() => setShowPopupSection(prev => !prev)}
                    // Removed fdprocessedid by client-side rendering
                >
                    <FaRegUserCircle className={style.truckIcon} />
                    <span>Account</span>
                    <IoMdArrowDropdown className={style.ArrowIcon} />
                </button>

                {showPopupSection && (
                    <div className={style.popupWrapper}>
                        <BeforeLogin
                            closeNavbarSection={() => setShowPopupSection(false)}
                            openLoginPopup={() => {
                                setShowLoginPopup(true);
                                setShowPopupSection(false);
                            }}
                            closeSlider={closeSlider}
                        />
                    </div>
                )}
            </div>
        </div>
    );
    
    // 💡 Wrapper component for the MOBILE search section which contains the problematic input/button
    const MobileSearchSection = () => (
         <div className={style.searchBar}>
            <h1>Find. Fix. Drive.</h1>

            <div className={style.searchBox}>
                {/* This input was causing the error */}
                <input type="text" placeholder="Search" />
                
                {/* This button was causing the error */}
                <button className={style.searchIcon}>
                    <IoSearchOutline />
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop Navbar */}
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

                {/* ✅ FIX: Conditionally render desktop buttons */}
                {isMounted ? <DesktopButtons /> : <div style={{ minWidth: '200px', height: '40px' }} />}
            </nav>

            {/* Mobile Navbar */}
            <nav className={style.mobileNav}>
                <div className={style.logoSectionMobile}>
                    <RxHamburgerMenu
                        className={style.Icons}
                        onClick={() => setIsDrawerOpen(true)}
                    />

                    <span onClick={() => navigate.push('/')} style={{ cursor: "pointer" }} >
                        <Image
                            src="/NavAssets/PitStopLog.webp"
                            alt="Logo"
                            width={161}
                            height={42}
                            className={style.mobileLogo}
                        />
                    </span>

                    <span className={style.userAndLoc}>
                        <IoLocationOutline className={style.Icons2} />
                        <PiUserCircleLight className={style.Icons2} />
                    </span>
                </div>
                
                {/* ✅ FIX: Conditionally render mobile search bar (contains input/button) */}
                {isMounted ? <MobileSearchSection /> : null}

            </nav>

            {/* Mobile Drawer (Less likely to be an issue, but keeps context) */}
            <div className={`${style.mobileDrawer} ${isDrawerOpen ? style.open : ''}`}>
                <button
                    className={style.drawerCloseBtn}
                    aria-label="Close menu"
                    onClick={closeSlider}
                >
                    <RxCross2 />
                </button>

                <BeforeLogin
                    closeSlider={closeSlider}
                    closeNavbarSection={() => setShowPopupSection(false)}
                    openLoginPopup={() => setShowLoginPopup(true)}
                />
            </div>

            {/* Backdrop */}
            {isDrawerOpen && (
                <div
                    className={`${style.backdrop} ${isDrawerOpen ? style.show : ''}`}
                    onClick={closeSlider}
                ></div>
            )}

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