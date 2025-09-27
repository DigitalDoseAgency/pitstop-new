"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "./AdminNavbar.module.css";
import world from "./assets/world.svg";
import profileIcon from "./assets/profile.png";
import bellIcon from "./assets/image.png";

const AdminNavbar = ({ notificationPath = "/Dashboard/garageDashboard/Notification", notifications = [] }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // detect mobile width
  useEffect(() => {
    function check() {
      if (typeof window === "undefined") return;
      setIsMobile(window.innerWidth <= 768);
    }
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // close when clicking outside (backdrop will also close)
  useEffect(() => {
    function onDocClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileDropdown(false);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const handleViewAllNotifications = (e) => {
    e.stopPropagation();
    router.push(notificationPath);
    setShowNotifications(false);
  };

  const handleManageAccount = (e) => {
    e.stopPropagation();
    router.push("/admin/manage-account");
    setShowProfileDropdown(false);
  };

  const handleLogout = (e) => {
    e.stopPropagation();
    console.log("Logging out...");
    setShowProfileDropdown(false);
  };

  const onNotifMouseEnter = () => { if (!isMobile) setShowNotifications(true); };
  const onNotifMouseLeave = () => { if (!isMobile) setShowNotifications(false); };
  const onProfileMouseEnter = () => { if (!isMobile) setShowProfileDropdown(true); };
  const onProfileMouseLeave = () => { if (!isMobile) setShowProfileDropdown(false); };

  const onNotifClick = (e) => { e.stopPropagation(); if (isMobile) setShowNotifications((s) => !s); };
  const onProfileClick = (e) => { e.stopPropagation(); if (isMobile) setShowProfileDropdown((s) => !s); };

  // Example fallback notifications if none passed
  const localNotifications = notifications.length ? notifications : [
    { id: 1, name: "Francis Mugebe", message: "a new member in our system", avatar: profileIcon },
    { id: 2, name: "John Doe", message: "Requested inspection", avatar: profileIcon }
  ];

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.leftSection}>
          <div className={styles.logo}>
            <Image src={world} alt="logo" width={32} height={32} />
          </div>
        </div>

        <div className={styles.rightSection}>
          {/* Notifications */}
          <div
            className={styles.notificationWrapper}
            ref={notifRef}
            onMouseEnter={onNotifMouseEnter}
            onMouseLeave={onNotifMouseLeave}
          >
            <div
              className={styles.notificationIcon}
              role="button"
              tabIndex={0}
              onClick={onNotifClick}
              onKeyDown={(e) => e.key === "Enter" && onNotifClick(e)}
              aria-expanded={showNotifications}
              aria-haspopup="true"
            >
              <Image src={bellIcon} alt="notifications" width={24} height={24} />
              {localNotifications.length > 0 && <span className={styles.notificationBadge}>{localNotifications.length}</span>}
            </div>

            {showNotifications && (
              // add a mobile-specific class name so CSS can center it
              <div
                className={`${styles.notificationDropdown} ${isMobile ? styles.mobileCenterDropdown : ""}`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className={styles.dropdownHeader}>
                  <h3>Notifications</h3>
                </div>

                <div className={styles.notificationList}>
                  {localNotifications.map((notification) => (
                    <div key={notification.id} className={styles.notificationItem}>
                      <div className={styles.notificationAvatar}>
                        <Image src={notification.avatar} alt={notification.name} width={40} height={40} />
                      </div>
                      <div className={styles.notificationContent}>
                        <div className={styles.notificationName}>{notification.name}</div>
                        <div className={styles.notificationMessage}>{notification.message}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={styles.dropdownFooter}>
                  <button className={styles.viewAllButton} onClick={handleViewAllNotifications}>
                    View All Notifications →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div
            className={styles.profileWrapper}
            ref={profileRef}
            onMouseEnter={onProfileMouseEnter}
            onMouseLeave={onProfileMouseLeave}
          >
            <div
              className={styles.userProfile}
              role="button"
              tabIndex={0}
              onClick={onProfileClick}
              onKeyDown={(e) => e.key === "Enter" && onProfileClick(e)}
              aria-expanded={showProfileDropdown}
              aria-haspopup="true"
            >
              <div className={styles.profileImage}>
                <Image src={profileIcon} alt="Admin Profile" width={40} height={40} />
              </div>
              <div className={styles.userInfo}>
                <div className={styles.userName}>Admin</div>
                <div className={styles.userRole}>Admin</div>
              </div>
              <div className={styles.dropdownArrow} style={{ transform: showProfileDropdown ? "rotate(180deg)" : "none" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
            </div>

            {showProfileDropdown && (
              <div className={`${styles.profileDropdown} ${isMobile ? styles.mobileCenterDropdown : ""}`} onClick={(e) => e.stopPropagation()}>
                <div className={styles.profileDropdownItem} onClick={handleManageAccount} role="button">Manage Account</div>
                <div className={styles.profileDropdownItem} onClick={handleLogout} role="button">Log out</div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Backdrop for mobile when a dropdown is open */}
      {(isMobile && (showNotifications || showProfileDropdown)) && (
        <div
          className={styles.dropdownBackdrop}
          onClick={() => { setShowNotifications(false); setShowProfileDropdown(false); }}
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default AdminNavbar;
