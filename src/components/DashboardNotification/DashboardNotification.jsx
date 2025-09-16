"use client";

import React, { useState } from "react";
import styles from "./DashboardNotification.module.css";

import All from "./sections/All/All";
import Buy from "./sections/Buy/Buy";
import Sell from "./sections/Sell/Sell";
import SpareParts from "./sections/SpareParts/SpareParts";
import Rentals from "./sections/Rentals/Rentals";

/**
 * props:
 * - tabs: [{ id, label, api }]
 */
const DashboardNotification = ({ tabs = [] }) => {
  const defaultTabs = [
    { id: 1, label: "All", api: "/api/notifications/all" },
    { id: 2, label: "Buy", api: "/api/notifications/buy" },
    { id: 3, label: "Sell", api: "/api/notifications/sell" },
    { id: 4, label: "Spare Parts", api: "/api/notifications/spare" },
    { id: 5, label: "Rentals", api: "/api/notifications/rentals" },
  ];

  const finalTabs = tabs && tabs.length ? tabs : defaultTabs;
  const [activeTab, setActiveTab] = useState(finalTabs[0].id);

  const active = finalTabs.find((t) => t.id === activeTab) || finalTabs[0];

  const renderActive = () => {
    const props = { id: active.id, label: active.label, api: active.api };

    switch (active.label) {
      case "All":
        return <All {...props} />;
      case "Buy":
        return <Buy {...props} />;
      case "Sell":
        return <Sell {...props} />;
      case "Spare Parts":
        return <SpareParts {...props} />;
      case "Rentals":
        return <Rentals {...props} />;
      default:
        return null;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Notifications</h1>
      </div>

      <div className={styles.tabs}>
        {finalTabs.map((t) => (
          <button
            key={t.id}
            className={`${styles.tabButton} ${activeTab === t.id ? styles.activeTab : ""}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={styles.tabContent}>{renderActive()}</div>
    </div>
  );
};

export default DashboardNotification;
