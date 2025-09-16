"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "./AdminNavbar.module.css";
import world from "./assets/world.svg";
import profileIcon from "./assets/profile.png";
import bellIcon from "./assets/image.png";

const AdminNavbar = ({notificationPath}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const router = useRouter();

  const notifications = [
    {
      id: 1,
      name: "Francis Mugebe",
      message: "a new member in our system",
      avatar: profileIcon,
    },
    {
      id: 2,
      name: "Francis Mugebe",
      message: "a new member in our system",
      avatar: profileIcon,
    },
    {
      id: 3,
      name: "Francis Mugebe",
      message: "a new member in our system",
      avatar: profileIcon,
    },
    {
      id: 4,
      name: "Francis Mugebe",
      message: "a new member in our system",
      avatar: profileIcon,
    },
  ];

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
    // Add real logout logic here (clear cookies, call API, etc.)
    console.log("Logging out...");
    setShowProfileDropdown(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.leftSection}>
        <div className={styles.logo}>
          {/* using next/image for optimization */}
          <Image src={world} alt="logo" width={32} height={32} />
        </div>
      </div>

      <div className={styles.rightSection}>
        <div
          className={styles.notificationWrapper}
          onMouseEnter={() => setShowNotifications(true)}
          onMouseLeave={() => setShowNotifications(false)}
        >
          <div className={styles.notificationIcon} role="button" tabIndex={0}>
            <Image src={bellIcon} alt="notifications" width={24} height={24} />
            <span className={styles.notificationBadge}>1</span>
          </div>

          {showNotifications && (
            <div
              className={styles.notificationDropdown}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.dropdownHeader}>
                <h3>Notifications</h3>
              </div>

              <div className={styles.notificationList}>
                {notifications.map((notification) => (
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
                        Name: {notification.name}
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

        <div
          className={styles.profileWrapper}
          onMouseEnter={() => setShowProfileDropdown(true)}
          onMouseLeave={() => setShowProfileDropdown(false)}
        >
          <div className={styles.userProfile} role="button" tabIndex={0}>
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
            <div className={styles.dropdownArrow}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {showProfileDropdown && (
            <div
              className={styles.profileDropdown}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={styles.profileDropdownItem}
                onClick={handleManageAccount}
                role="button"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 9C11.6569 9 13 7.65685 13 6C13 4.34315 11.6569 3 10 3C8.34315 3 7 4.34315 7 6C7 7.65685 8.34315 9 10 9Z"
                    fill="#3B82F6"
                  />
                  <path
                    d="M3 18C3 14.134 6.13401 11 10 11C13.866 11 17 14.134 17 18H3Z"
                    fill="#3B82F6"
                  />
                </svg>
                <span>Manage Account</span>
              </div>

              <div
                className={styles.profileDropdownItem}
                onClick={handleLogout}
                role="button"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 3V17H11V15H5V5H11V3H3Z"
                    fill="#EF4444"
                  />
                  <path
                    d="M14 7L17 10L14 13V11H8V9H14V7Z"
                    fill="#EF4444"
                  />
                </svg>
                <span>Log out</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
