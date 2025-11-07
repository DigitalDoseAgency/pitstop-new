"use client";
import React, { useState } from "react";
import Image from "next/image";
import "./MyListing.css";

const cars = [
  {
    id: 1,
    name: "Toyota Corolla - 2018",
    price: "AED 2,850",
    location: "Dubai",
    time: "7 hours ago",
    img: "/SpareAssets/Car.jpg",
  },
  {
    id: 2,
    name: "Nissan Sunny - 2020",
    price: "AED 3,200",
    location: "AbuDhabi",
    time: "7 hours ago",
    img: "/SpareAssets/Car.jpg",
  },
  {
    id: 3,
    name: "Honda Civic - 2019",
    price: "AED 3,500",
    location: "Sharjah",
    time: "7 hours ago",
    img: "/SpareAssets/Car.jpg",
  },
  {
    id: 4,
    name: "Kia Sportage - 2021",
    price: "AED 4,000",
    location: "Dubai",
    time: "7 hours ago",
    img: "/SpareAssets/Car.jpg",
  },
  {
    id: 5,
    name: "Hyundai Elantra - 2020",
    price: "AED 3,250",
    location: "Ajman",
    time: "7 hours ago",
    img: "/SpareAssets/Car.jpg",
  },
  {
    id: 6,
    name: "Mazda 6 - 2019",
    price: "AED 3,400",
    location: "Fujairah",
    time: "7 hours ago",
    img: "/SpareAssets/Car.jpg",
  },
];

const MyListings = () => {
  const [showCategory, setShowCategory] = useState(false);
  const [showCondition, setShowCondition] = useState(false);
  const [showDateRange, setShowDateRange] = useState(false);
  const [activeBtn, setActiveBtn] = useState("promote");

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
          <div
            className="filter-btn"
            onClick={() => setShowCategory(!showCategory)}
          >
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

          <div
            className="filter-btn"
            onClick={() => setShowCondition(!showCondition)}
          >
            <span>Condition</span>
            <Image
              src="/SpareAssets/arrow.png"
              alt="Dropdown Arrow"
              width={10}
              height={5}
              className={`dropdown-icon ${showCategory ? "rotated" : ""}`}
            />
            {showCondition && (
              <ul className="dropdown">
                <li>All</li>
                <li>New</li>
                <li>Used</li>
              </ul>
            )}
          </div>

          <div
            className="filter-btn"
            onClick={() => setShowDateRange(!showDateRange)}
          >
            <span>Date Range</span>
            <Image
              src="/SpareAssets/arrow.png"
              alt="Dropdown Arrow"
              width={10}
              height={5}
              className={`dropdown-icon ${showCategory ? "rotated" : ""}`}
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
          <button className="reset-button">Reset Filters</button>
        </div>
        </div>
        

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
