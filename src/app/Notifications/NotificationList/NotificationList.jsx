"use client";

import React from "react";
import { MdMailOutline } from "react-icons/md";
import {
  FaCheckCircle,
  FaGift,
  FaBell,
  FaUserFriends,
  FaExclamationCircle,
} from "react-icons/fa";
import "./NotificationList.css";

const iconMap = {
  match: <FaCheckCircle className="icon green" />,
  congrats: <FaGift className="icon pink" />,
  reminder: <FaBell className="icon yellow" />,
  views: <FaUserFriends className="icon purple" />,
  update: <FaExclamationCircle className="icon dark-yellow" />,
};

const NotificationList = ({ notifications, onMarkSeen }) => {
  return (
    <div className="notification-list">
      {notifications.length === 0 && (
        <p className="no-notifications">No notifications</p>
      )}
      {notifications.map((n) => (
        <div
          key={n.id}
          onClick={() => onMarkSeen(n.id)}
          className={`notification-item ${n.seen ? "seen" : "unseen"}`}
        >
          <div className="icon-wrapper">
            {iconMap[n.icon] || iconMap["match"]}
          </div>

          <div className="notification-message">
            <p className="message-title">
              <span className="bold">{n.title}</span> {n.message}
            </p>
            <div className="link-time-row">
              {n.linkText && (
                <p className="link-text">{n.linkText}</p>
              )}
              <span className="time-text">{n.timeLabel}</span>
            </div>
          </div>
         {n.seen === false && <MdMailOutline className="mail-icon" />}
        </div>
      ))}
    </div>
  );
};

export default NotificationList;
