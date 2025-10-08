"use client";
import React, { useState } from "react";
import All from "./All";
import Buy from "./Buy";
import Sell from "./Sell";
import SpareParts from "./SpareParts";
import Rentals from "./Rentals";
import "./MyListing.css";

const MyListing = () => {
  const [active, setActive] = useState("ALL");
  const [activeTab, setActiveTab] = useState("ALL");
  const [activePage, setActivePage] = useState(1);

  const tabs = ["ALL", "Buy", "Sell", "Spare Parts", "Rentals"];
  const pages = [1, 2, 3, 4]; // Page buttons

  const buttons = ["ALL", "Buy", "Sell", "Spare Parts", "Rentals"];

  const renderContent = () => {
    switch (active) {
      case "ALL":
        return <All />;
      case "Buy":
        return <Buy />;
      case "Sell":
        return <Sell />;
      case "Spare Parts":
        return <SpareParts />;
      case "Rentals":
        return <Rentals />;
      default:
        return <All />;
    }
  };

  return (
    <section className="my-listing-container">
      <header className="my-listing-header">Notifications</header>

      <div className="button-row">
        {buttons.map((btn) => (
          <button
            key={btn}
            onClick={() => setActive(btn)}
            className={`tab-button ${active === btn ? "active" : ""}`}
          >
            {btn}
          </button>
        ))}
      </div>

      <div className="content">{renderContent()}</div>
    </section>
  );
};

export default MyListing;
