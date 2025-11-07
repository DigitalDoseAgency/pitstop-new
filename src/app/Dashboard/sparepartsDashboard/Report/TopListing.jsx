"use client";
import React from "react";
import "./TopListing.css";
import Image from "next/image";

const TopListing = () => {
  const listings = [
    {
      id: 1,
      title: "Toyota Corolla - 2018",
      location: "Dubai",
      price: "AED 8.5L",
      type: "Premium",
      impressions: "2,430",
      clicks: "89",
      leads: "12",
      status: "Active",
      image: "/SpareAssets/smallcar.png",
    },
    {
      id: 2,
      title: "Honda Civic - 2020",
      location: "Abu Dhabi",
      price: "AED 9.2L",
      type: "Standard",
      impressions: "1,980",
      clicks: "76",
      leads: "9",
      status: "Active",
      image: "/SpareAssets/smallcar.png",
    },
    {
      id: 3,
      title: "Hyundai Elantra - 2019",
      location: "Sharjah",
      price: "AED 7.8L",
      type: "Basic",
      impressions: "1,550",
      clicks: "54",
      leads: "7",
      status: "Inactive",
      image: "/SpareAssets/smallcar.png",
    },
    {
      id: 4,
      title: "Nissan Altima - 2021",
      location: "Dubai",
      price: "AED 10.2L",
      type: "Premium",
      impressions: "2,780",
      clicks: "102",
      leads: "14",
      status: "Active",
      image: "/SpareAssets/smallcar.png",
    },
  ];

  return (
    <div className="dashboard-container">
      {/* Left section */}
      <div className="top-performing">
        <h3 className="heading">
          <Image
            src="/SpareAssets/YellowStar.png"
            alt="Star Icon"
            width={20}
            height={20}
            className="icon"
          />
          Top Performing Listing
        </h3>
        <p>Your Most Successful Listing in this Period</p>

        {listings.map((item) => (
          <div key={item.id} className="listing-card">
            <Image
              src={item.image}
              alt={item.title}
              width={80}
              height={60}
              className="listing-img"
            />
            <div className="listing-details">
              <h4>{item.title}</h4>
              <p className="location-text">
                <Image
                  src="/SpareAssets/Locate.png"
                  alt="Location Icon"
                  width={14}
                  height={14}
                  className="location-icon"
                />
                <span>{item.location}</span> • <span>{item.price}</span> •{" "}
                <span>{item.type}</span>
              </p>
              <div className="listing-stats">
                <span className="impression">
                  {item.impressions} Impressions
                </span>
                <span className="dot">•</span>
                <span>{item.clicks} Clicks</span>
                <span className="dot">•</span>
                <span>{item.leads} Leads</span>
              </div>
            </div>
            <button
              className={`status-btn ${
                item.status === "Inactive" ? "inactive" : ""
              }`}
            >
              {item.status}
            </button>
          </div>
        ))}
      </div>

      {/* Right section */}
      <div className="promotion-impact">
        <div className="promotion-text">
          <h1>
            <Image
              src="/SpareAssets/green_arrow.png"
              alt="ROI Icon"
              width={24}
              height={24}
              className="roi-icon"
            />
            Promotion Impact
          </h1>
          <p>ROI and performance from boosted listings</p>
        </div>

        <div className="promo-header">
          <div>
            <h4>Total Spent</h4>
            <h2>AED 1555</h2>
            <div className="promo-text">
              <Image
                src="/SpareAssets/orange_arrow.png"
                alt="Promo Icon"
                width={15}
                height={8}
                className="icon"
              />
              <p>On Daily Promotions</p>
            </div>
          </div>

          <div className="promo-direct">
            <Image
              src="/SpareAssets/orange_arrow.png"
              alt="Promo Icon"
              width={21}
              height={14}
              className="icon"
            />
          </div>
        </div>

        <div className="roi-summary">
          <div className="roi-title">
            <Image
              src="/SpareAssets/green_arrow.png"
              alt="ROI Icon"
              width={16}
              height={16}
              className="icons"
            />
            <h4>ROI Summary</h4>
          </div>

          <div className="roi-item">
            <p>
              <Image
                src="/SpareAssets/eye.png"
                alt="Eye Icon"
                width={14}
                height={14}
                className="icons"
              />
              Extra Views
            </p>
            <div className="progress-container">
              <div
                className="progress-bar yellow"
                style={{ width: "78%" }}
              ></div>
            </div>
            <span className="roi-value">+125</span>
            <p>78% increase from promoted listings</p>
          </div>

          <div className="roi-item">
            <p>
              <Image
                src="/SpareAssets/Extraleads.png"
                alt="Leads Icon"
                width={14}
                height={14}
                className="icons"
              />
              Extra Leads
            </p>
            <div className="progress-container">
              <div
                className="progress-bar orange"
                style={{ width: "65%" }}
              ></div>
            </div>
            <span className="roi-value">+342</span>
            <p>65% more inquiries than average</p>
          </div>

          <div className="roi-item">
            <p>
              <Image
                src="/SpareAssets/orange_arrow.png"
                alt="Boost Icon"
                width={14}
                height={14}
                className="icons"
              />
              Engagement Boost
            </p>
            <div className="progress-container">
              <div
                className="progress-bar green"
                style={{ width: "100%" }}
              ></div>
            </div>
            <span className="roi-value">+125%</span>
            <p>Significantly higher click-through rate</p>
          </div>
        </div>

        {/* ✅ ROI Footer inside container */}
        <div className="roi-footer">
          <div className="roi-info">
            <p>Estimated ROI</p>
            <h2 className="roi-percent">286%</h2>
          </div>

          <div className="revenue-rate">
            <p className="revenue">Revenue Generated:</p>
            <h1>$3,264</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopListing;
