"use client";

import React, { useState } from 'react';
import NotificationList from '../NotificationList/NotificationList';
import { FaHome, FaChevronRight } from "react-icons/fa";
import { notifications as initialData } from '../data/notifications';
import Footer from '../../../components/Footer/Footer';
import './NotificationPage.css';

function NotificationPage() {
  const [notifications, setNotifications] = useState(initialData);
  const [filter, setFilter] = useState("all");

  const handleClear = () => setNotifications([]);

  const markAsSeen = (id) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, seen: true } : n))
    );
  };

  const tabs = [
    { key: "all", label: "All" },
    { key: "recent", label: "Recent" },
    { key: "week", label: "One Week Ago" }
  ];

  const getUnseenCount = (tab) => {
    const now = Date.now();
    if (tab === "all") {
      return notifications.filter((n) => !n.seen).length;
    } else if (tab === "recent") {
      return notifications.filter(
        (n) => !n.seen && now - new Date(n.timestamp) <= 10 * 60 * 1000
      ).length;
    } else if (tab === "week") {
      return notifications.filter(
        (n) => !n.seen && now - new Date(n.timestamp) <= 7 * 24 * 60 * 60 * 1000
      ).length;
    }
    return 0;
  };

  return (
    <>
    <div className="page-container"> {/* New wrapper for layout fix */}
      <main className='notification-page'>

        {/* Breadcrumb */}
        <div className="breadcrumb-container">
          <FaHome className="breadcrumb-icon" />
          <FaChevronRight className="breadcrumb-separator" />
          <span className="breadcrumb-text">Notification</span>
        </div>

        {/* Desktop Header */}
        <div className="notification-box desktop-only">
          <span className="notification-text">Notification</span>
        </div>

        {/* Mobile Header */}
        <div className="notification-box-mobile mobile-only">
          <div className="notification-box-header">
            <div>
              <div className="notification-title">Notification</div>
              <div className="notification-subtitle">
                You have <span className="notification-count">{getUnseenCount("all")} Notifications</span> today.
              </div>
            </div>
            <button className="delete-icon" onClick={handleClear}>
              🗑️
            </button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="filter-container">
          {tabs.map(({ key, label }) => (
            <div className="filter-wrapper" key={key}>
              <button
                className={`filter-btn ${filter === key ? "active" : ""}`}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
              {getUnseenCount(key) > 0 && (
                <span className="badge">{getUnseenCount(key)}</span>
              )}
            </div>
          ))}
          <button className="clear-btn" onClick={handleClear}>
            Clear all
          </button>
        </div>

        {/* Notification List */}
        <div className="notification-scroll-wrapper">
          <NotificationList
            notifications={notifications}
            onMarkSeen={markAsSeen}
            />
        </div>
        
          
      </main>
   

      {/* Footer stays at bottom now */}
    </div>
    <div className="_footet_for_notification">
      <Footer/>
    </div>
            </>
  );
}

export default NotificationPage;
