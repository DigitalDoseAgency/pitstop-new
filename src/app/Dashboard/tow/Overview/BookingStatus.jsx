"use client";
import React, { useState } from "react";
import { AiFillExclamationCircle } from "react-icons/ai";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import "./BookingStatus.css";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function BookingStatus() {
  const [selectedDay, setSelectedDay] = useState("Weekly");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSelect = (day) => {
    setSelectedDay(day);
    setDropdownOpen(false);
  };

  // Chart Data
  const data = {
    labels: ["Completed", "Pending", "Cancelled"],
    datasets: [
      {
        label: "Booking Status",
        data: [58, 24, 18],
        backgroundColor: ["#946A05", "#F8B920", "#FDE8B5"],
        borderWidth: 2,
        borderColor: "#fff",
      },
    ],
  };

  const options = {
    cutout: "70%",
    plugins: { legend: { display: false } },
  };

  // Status List
  const statusList = [
    { color: "brown", label: "Completed", percent: 58 },
    { color: "orange", label: "Pending", percent: 24 },
    { color: "red", label: "Cancelled", percent: 18 },
  ];

  // Tow Trucks (Different Images + Button Texts)
  const trucks = [
    {
      id: 1,
      name: "TowPro Services",
      number: "UAE-7812",
      status: "Active",
      img: "/TowAssests/TowPro.png",
      btnText: "Covered",
    },
    {
      id: 2,
      name: "FastTrack Towing",
      number: " DUB-4521",
      status: "Inactive",
      img: "/TowAssests/FastTrack.png",
      btnText: "Flatbed",
    },
    {
      id: 3,
      name: "TowPro Services",
      number: "UAE-7812",
      status: "Covered",
      img: "/TowAssests/TowPro.png",
      btnText: "Booked",
    },
  ];

  // Reminders
  const reminders = [
    {
      id: 1,
      icon: <AiFillExclamationCircle />,
      text: "RTA/DMV or Government Trade License Expiry ",
    },
    {
      id: 2,
      icon: <AiFillExclamationCircle />,
      text: "Organization Wide-Truck Servicing & Inspection Reminders",
    },
    {
      id: 3,
      icon: <AiFillExclamationCircle />,
      text: "Reminders for Bulk Insurance Policies Covering All Tow Trucks",
    },
    {
      id: 4,
      icon: <AiFillExclamationCircle />,
      text: "Scheduled Internal or Government Compliance Checks",
    },
    {
      id: 5,
      icon: <AiFillExclamationCircle />,
      text: "Safety/Compliance Certifications for Drivers/Staff",
    },
  ];

  return (
    <div className="dashboard-grid">
      {/* Booking Status */}
      <div className="status-container">
        <div className="status-header">
          <h2>Booking Status</h2>
          <div className="dropdown">
            <button
              className="dropdown-toggle"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {selectedDay} ⌄
            </button>
            {dropdownOpen && (
              <div className="dropdown-menu">
                {["Weekly", "Monthly", "Yearly"].map((option) => (
                  <div
                    key={option}
                    className={`dropdown-item ${
                      selectedDay === option ? "active" : ""
                    }`}
                    onClick={() => handleSelect(option)}
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="chart-container">
          <Doughnut data={data} options={options} />
        </div>

        <div className="status-labels">
          {statusList.map((status) => (
            <div key={status.label} className="status-item">
              <div className="status-left">
                <span className={`square ${status.color}`}></span>
                <span className="status-text">{status.label}</span>
              </div>
              <div className="status-right">{status.percent}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tow Truck Details */}
      <div className="tow-container">
        <div className="tow-header">
          <h1>Tow Truck Details</h1>
          <button className="details-btn">View Details</button>
        </div>

        <div className="tow-card-container">
          {trucks.map((truck) => (
            <div key={truck.id} className="tow-row">
              {/* Left: Image */}
              <img src={truck.img} alt={truck.name} className="tow-img" />

              {/* Middle: Texts */}
              <div className="tow-info">
                <p className="tow-name">{truck.name}</p>
                <p className="tow-number">{truck.number}</p>
              </div>

              {/* Right: Button + Custom Text */}
              <div className="btn-with-text">
                <button className={`status-btn ${truck.status.toLowerCase()}`}>
                  {truck.status}
                </button>
                <p className="btn-text">{truck.btnText}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reminders */}
      <div className="reminder-container">
        <h1>Reminders</h1>
        {reminders.map((item) => (
          <div key={item.id} className="reminder-card">
            <div className="reminder-icon">{item.icon}</div>
            <div className="reminder-text">{item.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
