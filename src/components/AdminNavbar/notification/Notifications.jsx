"use client";

import React, { useState, useEffect } from "react";
import styles from "./Notifications.module.css";
import profileIcon from "../assets/profile.png";

function Notifications() {
  const [activeTab, setActiveTab] = useState("notifications");
  const [currentPage, setCurrentPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const notificationsPerPage = 5;

  // dummy notifications for pagination demo
  const notifications = Array.from({ length: 23 }, (_, i) => ({
    id: i + 1,
    name: "Francis Mugebe",
    message: `A new member Has been registerednto our system. Name : F*****ebee`,
    avatar: profileIcon,
    isUnread: i % 3 === 0,
  }));

  const requestApprovals = [
    { id: 1, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 2, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 3, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 4, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 5, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 6, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 7, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 8, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 9, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 10, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 11, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 12, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
    { id: 13, name: "Francis Mugebe", userId: "idyb2054", email: "abc@gmail.com", avatar: profileIcon },
  ];

  const handleApprove = (id) => {
    // Approve logic (placeholder)
    console.log("approve", id);
  };

  const handleReject = (id) => {
    // Reject logic (placeholder)
    console.log("reject", id);
  };

  // Pagination logic
  const totalPages = Math.ceil(notifications.length / notificationsPerPage);
  const paginatedNotifications = notifications.slice(
    (currentPage - 1) * notificationsPerPage,
    currentPage * notificationsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // Reset to page 1 when switching tabs
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  // Build pages array for pagination display (keeps your existing logic)
  const buildPages = () => {
    const pages = [];
    if (totalPages <= 10) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 6) {
        pages.push(...Array.from({ length: 8 }, (_, i) => i + 1));
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 5) {
        pages.push(1);
        pages.push("...");
        pages.push(...Array.from({ length: 8 }, (_, i) => totalPages - 7 + i));
      } else {
        pages.push(1);
        pages.push("...");
        pages.push(currentPage - 2, currentPage - 1, currentPage, currentPage + 1, currentPage + 2);
        pages.push("...");
        pages.push(totalPages);
      }
    }
    return pages;
  };

  const renderPagination = () => {
    const pages = buildPages();
    return (
      <>
        <button className={styles.paginationBtn} onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous page">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>

        {pages.map((page, idx) =>
          page === "..." ? (
            <span key={idx} className={styles.paginationDots}>...</span>
          ) : (
            <button key={page} className={`${styles.paginationBtn} ${currentPage === page ? styles.activePage : ""}`} onClick={() => handlePageChange(page)}>{page}</button>
          )
        )}

        <button className={styles.paginationBtn} onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} aria-label="Next page">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </>
    );
  };

  // Mobile: toggle menu and close when selecting a tab
  const onSelectTab = (tab) => {
    setActiveTab(tab);
    setMenuOpen(false);
  };

  return (
    <div className={styles.outerWrapper}>
      <div className={styles.tabRow}>
        <div className={styles.tabScroll}>
          <button className={`${styles.tabBtn} ${activeTab === "notifications" ? styles.activeTabBtn : ""}`} onClick={() => setActiveTab("notifications")}>Notifications</button>
          <button className={`${styles.tabBtn} ${activeTab === "requests" ? styles.activeTabBtn : ""}`} onClick={() => setActiveTab("requests")}>Requests Approval</button>
        </div>

        <div className={styles.tabMenuIcon}>
          <button className={styles.iconBtn} onClick={() => setMenuOpen((s) => !s)} aria-expanded={menuOpen} aria-label="Open tab menu">
            <svg width="22" height="22" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="4" r="2" fill="#222" /><circle cx="10" cy="10" r="2" fill="#222" /><circle cx="10" cy="16" r="2" fill="#222" /></svg>
          </button>

          {menuOpen && (
            <div className={styles.mobileTabMenu} role="menu">
              <button role="menuitem" className={styles.mobileTabItem} onClick={() => onSelectTab("notifications")}>Notifications</button>
              <button role="menuitem" className={styles.mobileTabItem} onClick={() => onSelectTab("requests")}>Requests Approval</button>
            </div>
          )}
        </div>
      </div>

      <div className={styles.container}>
        {activeTab === "notifications" && (
          <>
            {paginatedNotifications.map((notification) => (
              <div key={notification.id} className={styles.notificationItem}>
                <div className={styles.avatar}><img src={notification.avatar} alt="" /></div>

                <div className={styles.notificationContent}>
                  <div className={styles.notificationName}>{notification.name}</div>
                  <div className={styles.notificationMessage}>{notification.message}</div>
                </div>

                <div className={styles.unreadDot} aria-hidden={notification.isUnread ? "false" : "true"} style={{ opacity: notification.isUnread ? 1 : 0.15 }} />
              </div>
            ))}

            <div className={styles.pagination}>
              {renderPagination()}
            </div>
          </>
        )}

        {activeTab === "requests" && (
          <div className={styles.requestsList}>
            {requestApprovals.map((request) => (
              <div key={request.id} className={styles.requestItem}>
                <div className={styles.avatar}><img src={request.avatar} alt="" /></div>

                <div className={styles.requestContent}>
                  <div className={styles.requestName}>{request.name} <span className={styles.requestUserId}>- {request.userId}</span></div>
                  <div className={styles.requestEmail}>{request.email}</div>
                </div>

                <div className={styles.requestActions}>
                  <button className={`${styles.actionBtn} ${styles.approveBtn}`} onClick={() => handleApprove(request.id)} aria-label={`Approve ${request.name}`}>
                    <svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M13.5 4.5L6 12L2.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                  <button className={`${styles.actionBtn} ${styles.rejectBtn}`} onClick={() => handleReject(request.id)} aria-label={`Reject ${request.name}`}>
                    <svg width="18" height="18" viewBox="0 0 16 16" fill="none"><path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
