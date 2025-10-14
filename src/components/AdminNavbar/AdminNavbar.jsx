"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiMenu } from "react-icons/fi"; // added
import world from "./assets/world.svg";
import profileIcon from "./assets/profile.png";
import bellIcon from "./assets/image.png";

import styles from "./AdminNavbar.module.css";

const AdminNavbar = ({
  notificationPath = "/Dashboard/garageDashboard/Notification",
  notifications = [],
  onMenuClick = () => { }, // added for sidebar toggle
}) => {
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

  // close when clicking outside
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

  const localNotifications = notifications.length
    ? notifications
    : [
      {
        id: 1,
        name: "Francis Mugebe",
        message: "a new member in our system",
        avatar: profileIcon,
      },
      {
        id: 2,
        name: "John Doe",
        message: "Requested inspection",
        avatar: profileIcon,
      },
    ];

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.leftSection}>
          {/* Hamburger icon for mobile */}
          {isMobile && (
            <button
              className={styles.hamburgerBtn}
              onClick={onMenuClick}
              aria-label="Toggle sidebar"
            >
              <FiMenu size={22} />
            </button>
          )}

          {/* Logo */}
          <div className={styles.logo}>
            <Image src={world} alt="logo" width={32} height={32} />
          </div>
        </div>

        <div className={styles.rightSection}>
          {/* Notifications */}
          <div className={styles.notificationWrapper} ref={notifRef}>
            <div
              className={styles.notificationIcon}
              onClick={(e) => {
                e.stopPropagation();
                setShowNotifications((s) => !s);
              }}
            >
              <Image src={bellIcon} alt="notifications" width={24} height={24} />
              {localNotifications.length > 0 && (
                <span className={styles.notificationBadge}>
                  {localNotifications.length}
                </span>
              )}
            </div>

            {showNotifications && (
              <div
                className={`${styles.notificationDropdown} ${isMobile ? styles.mobileCenterDropdown : ""
                  }`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className={styles.dropdownHeader}>
                  <h3>Notifications</h3>
                </div>

                <div className={styles.notificationList}>
                  {localNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={styles.notificationItem}
                    >
                      <div className={styles.notificationAvatar}>
                        <Image
                          src={notification.avatar}
                          alt={notification.name}
                          width={40}
                          height={40}
                        />
                      </div>
                      <div className={styles.notificationContent}>
                        <div className={styles.notificationName}>
                          {notification.name}
                        </div>
                        <div className={styles.notificationMessage}>
                          {notification.message}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={styles.dropdownFooter}>
                  <button
                    className={styles.viewAllButton}
                    onClick={handleViewAllNotifications}
                  >
                    View All Notifications →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className={styles.profileWrapper} ref={profileRef}>
            <div
              className={styles.userProfile}
              onClick={(e) => {
                e.stopPropagation();
                setShowProfileDropdown((s) => !s);
              }}
            >
              <div className={styles.profileImage}>
                <Image
                  src={profileIcon}
                  alt="Admin Profile"
                  width={40}
                  height={40}
                />
              </div>
              <div className={styles.userInfo}>
                <div className={styles.userName}>Admin</div>
                <div className={styles.userRole}>Admin</div>
              </div>
            </div>

            {showProfileDropdown && (
              <div
                className={`${styles.profileDropdown} ${isMobile ? styles.mobileCenterDropdown : ""
                  }`}
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  className={styles.profileDropdownItem}
                  onClick={handleManageAccount}
                  role="button"
                >
                  Manage Account
                </div>
                <div
                  className={styles.profileDropdownItem}
                  onClick={handleLogout}
                  role="button"
                >
                  Log out
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Backdrop for mobile when dropdowns are open */}
      {isMobile && (showNotifications || showProfileDropdown) && (
        <div
          className={styles.dropdownBackdrop}
          onClick={() => {
            setShowNotifications(false);
            setShowProfileDropdown(false);
          }}
        />
      )}
    </>
  );
};

export default AdminNavbar;
