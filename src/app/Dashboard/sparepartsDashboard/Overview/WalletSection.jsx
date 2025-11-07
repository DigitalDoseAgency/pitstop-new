"use client";
import React, { useState } from "react";
import Image from "next/image";
import "./WalletSection.css";

const balanceData = [
  {
    currency: "AED",
    amount: 85200,
    change: 12.5,
    period: "last period",
    isPositive: true,
  },
  {
    currency: "USD",
    amount: 23150,
    change: 5.1,
    period: "last month",
    isPositive: false,
  },
  {
    currency: "EUR",
    amount: 75000,
    change: 0.0,
    period: "last week",
    isPositive: true,
  },
];

const actionButtons = [
  { title: "Top-Up Credits", icon: "/SpareAssets/TopUp.png" },
  { title: "Credits Calculator", icon: "/SpareAssets/Calculator.png" },
  { title: "Credits Consumption", icon: "/SpareAssets/Vector.png" },
];

const WalletSection = () => {
  const [balanceIndex, setBalanceIndex] = useState(0);
  const [activeButton, setActiveButton] = useState("Top-Up Credits");

  const currentBalance = balanceData[balanceIndex];

  const formatBalance = (amount, currency) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);

  const handleButtonClick = (title) => {
    setBalanceIndex((prev) => (prev + 1) % balanceData.length);
    setActiveButton(title);
  };

  const growthClass = currentBalance.isPositive
    ? "wallet-growth positive"
    : "wallet-growth negative";

  return (
    <div className="wallet-container">
      <div className="wallet-left-only">
        <div className="wallet-top">
          <div className="wallet-left">
            <div className="wallet-icon">
              <Image
                src="/SpareAssets/wallet.png"
                alt="wallet"
                width={24}
                height={24}
              />
            </div>
            <div>
              <h3 className="wallet-title">
                Wallet Balance
                <Image
                  src="/SpareAssets/i.png"
                  alt="info"
                  width={20}
                  height={20}
                  style={{ marginTop: "2px", marginLeft: "6px" }}
                />
              </h3>
              <p className="wallet-subtitle">Available Balance</p>
            </div>
          </div>

          <div className="wallet-right">
            <h1 className="wallet-amount">
              {formatBalance(currentBalance.amount, currentBalance.currency)}
            </h1>
            <p className={growthClass}>
              <span className="growth-arrow">
                <Image
                  src="/SpareAssets/CreditArrow.png"
                  alt="Change Arrow"
                  width={20}
                  height={20}
                />
              </span>
              {Math.abs(currentBalance.change)}% vs {currentBalance.period}
            </p>
          </div>
        </div>

        <div className="wallet-buttons">
          {actionButtons.map((item) => (
            <button
              key={item.title}
              className={`wallet-btn ${
                activeButton === item.title ? "active-btn" : "secondary-btn"
              }`}
              onClick={() => handleButtonClick(item.title)}
            >
              <Image
                src={item.icon}
                alt={item.title}
                className="btn-icon"
                width={18}
                height={18}
              />
              {item.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WalletSection;
