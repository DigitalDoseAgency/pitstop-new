"use client";
import React from "react";
import "./TopListing.css";
import Image from "next/image";
import { useSpareDashboardStore } from "../../../../store/useSpareDashboardStore.js";

const TopListing = () => {
  const { listings, promotionData } = useSpareDashboardStore();

  return (
    <div className="dashboard-container">
      {/* --- Left Section (Top Performing Listings) --- */}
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

      {/* --- Right Section (Promotion Impact) --- */}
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
            <h2>{promotionData.totalSpent}</h2>
            <div className="promo-text">
              <Image
                src="/SpareAssets/orange_arrow.png"
                alt="Promo Icon"
                width={15}
                height={8}
                className="icon"
              />
              <p>{promotionData.dailyPromo}</p>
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

          {promotionData.roiSummary.map((roi) => (
            <div key={roi.id} className="roi-item">
              <p>
                <Image
                  src={roi.icon}
                  alt={`${roi.title} Icon`}
                  width={14}
                  height={14}
                  className="icons"
                />
                {roi.title}
              </p>
              <div className="progress-container">
                <div
                  className={`progress-bar ${roi.barColor}`}
                  style={{ width: roi.width }}
                ></div>
              </div>
              <span className="roi-value">{roi.value}</span>
              <p>{roi.description}</p>
            </div>
          ))}
        </div>

        <div className="roi-footer">
          <div className="roi-info">
            <p>Estimated ROI</p>
            <h2 className="roi-percent">{promotionData.estimatedROI}</h2>
          </div>

          <div className="revenue-rate">
            <p className="revenue">Revenue Generated:</p>
            <h1>{promotionData.revenue}</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopListing;
