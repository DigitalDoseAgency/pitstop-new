"use client";
import React from "react";
import Image from "next/image";
import { useSpareDashboardStore } from "@/store/useSpareDashboardStore";
import "./MyListing.css";

const MyListings = () => {
  const {
    cars,
    showCategory,
    showCondition,
    showDateRange,
    toggleCategory,
    toggleCondition,
    toggleDateRange,
    activeBtn,
    setActiveBtn,
    resetFilters,
  } = useSpareDashboardStore();

  return (
    <div className="cars-page">
      <div className="mylisting-container">
        <h2 className="mylisting-title">My Listings</h2>
        <p className="mylisting-subtitle">
          Manage and track your Vehicles inventory
        </p>

        {/* --- Filter Bar --- */}
        <div className="filter-bar">
          <div className="filter-left">
            <div className="filter-btn" onClick={toggleCategory}>
              <span>Category</span>
              <Image
                src="/SpareAssets/arrow.png"
                alt="Dropdown Arrow"
                width={10}
                height={5}
                className={`dropdown-icon ${showCategory ? "rotated" : ""}`}
              />
              {showCategory && (
                <ul className="dropdown">
                  <li>All</li>
                  <li>SUV</li>
                  <li>Sedan</li>
                  <li>Hatchback</li>
                </ul>
              )}
            </div>

            <div className="filter-btn" onClick={toggleCondition}>
              <span>Condition</span>
              <Image
                src="/SpareAssets/arrow.png"
                alt="Dropdown Arrow"
                width={10}
                height={5}
                className={`dropdown-icon ${showCondition ? "rotated" : ""}`}
              />
              {showCondition && (
                <ul className="dropdown">
                  <li>All</li>
                  <li>New</li>
                  <li>Used</li>
                </ul>
              )}
            </div>

            <div className="filter-btn" onClick={toggleDateRange}>
              <span>Date Range</span>
              <Image
                src="/SpareAssets/arrow.png"
                alt="Dropdown Arrow"
                width={10}
                height={5}
                className={`dropdown-icon ${showDateRange ? "rotated" : ""}`}
              />
              {showDateRange && (
                <ul className="dropdown">
                  <li>Today</li>
                  <li>This Week</li>
                  <li>This Month</li>
                </ul>
              )}
            </div>
          </div>

          <div className="filter-ryt">
            <button className="reset-button" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        </div>

        {/* --- Car Grid --- */}
        <div className="cars-grid">
          {cars.map((car) => (
            <div key={car.id} className="car-card">
              <div className="status-badges">
                <div className="badges-group">
                  <button className="badge active">Active</button>
                  <button className="badge premium">Premium</button>
                </div>
                <button className="delete_icon">
                  <img src="/SpareAssets/Delete.png" alt="delete" />
                </button>
              </div>

              <Image
                src={car.img}
                alt={car.name}
                width={400}
                height={250}
                className="car-image"
              />

              <div className="car-info">
                <div className="car-header">
                  <h3>{car.name}</h3>
                  <p className="price">{car.price}</p>
                </div>

                <div className="tags">
                  <button className="tag premium">Premium</button>
                  <button className="tag active">Active</button>
                  <button className="tag">Impressions</button>
                  <button className="tag">12 Leads</button>
                  <button className="tag">Fast-Delivery</button>
                </div>

                <div className="meta">
                  <div className="meta-row">
                    <div className="meta-left">
                      <Image
                        src="/SpareAssets/Location.png"
                        alt="location"
                        width={16}
                        height={16}
                      />
                      <p>
                        Location: <span>{car.location}</span>
                      </p>
                    </div>
                    <div className="meta-right">
                      <Image
                        src="/SpareAssets/Publish.png"
                        alt="time"
                        width={16}
                        height={16}
                      />
                      <p>
                        Publish: <span>{car.time}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="quality-bar">
                  <p>Quality Score</p>
                  <div className="bar">
                    <div className="fill"></div>
                  </div>
                  <span>75%</span>
                </div>

                <div className="buttons">
                  <button
                    className={`promote ${
                      activeBtn === "promote" ? "active" : ""
                    }`}
                    onClick={() => setActiveBtn("promote")}
                  >
                    <Image
                      src="/SpareAssets/ArrowRise.png"
                      alt="Arrow Rise"
                      width={16}
                      height={16}
                    />
                    Promote
                  </button>
                  <button
                    className={`view ${activeBtn === "view" ? "active" : ""}`}
                    onClick={() => setActiveBtn("view")}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyListings;
