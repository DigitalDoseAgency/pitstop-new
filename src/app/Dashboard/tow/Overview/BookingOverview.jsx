"use client";
import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  FaBell,
  FaUserPlus,
  FaUserEdit,
  FaTruck,
  FaDollarSign,
  FaCheckCircle,
} from "react-icons/fa";
import "./page.css";
import "./BookingOverview.css";

const weeklyData = [
  { day: "Mon", bookings: 50 },
  { day: "Tue", bookings: 80 },
  { day: "Wed", bookings: 120 },
  { day: "Thu", bookings: 90 },
  { day: "Fri", bookings: 150 },
  { day: "Sat", bookings: 70 },
  { day: "Sun", bookings: 100 },
];

// Notifications grouped by day
const notifications = {
  today: [
    {
      id: 1,
      text: "New tow Provider Registered - [Provider Name, Truck No,] Joined the Platform",
    },
    {
      id: 2,
      text: "Tow Providers Update Profile - [Provider Name] Updated Documents/Insurance",
    },
    {
      id: 3,
      text: "New tow truck added-[Truck Type,Number Plate] Added Under [Provider Name] Changed Rates For[Tow Type]",
    },
  ],
  yesterday: [
    {
      id: 4,
      text: "Pricing Updated - [Provider Name] Changed Rates for [Tow Type]",
    },
    {
      id: 5,
      text: "Verification Completed - Admin Verified Documents For [Provider/Truck]",
    },
  ],
};

// Function to return correct icon
const getNotificationIcon = (text) => {
  if (text.includes("Registered")) return <FaUserPlus className="notif-icon" />;
  if (text.includes("Update Profile"))
    return <FaUserEdit className="notif-icon" />;
  if (text.includes("truck added")) return <FaTruck className="notif-icon" />;
  if (text.includes("Pricing Updated"))
    return <FaDollarSign className="notif-icon" />;
  if (text.includes("Verification Completed"))
    return <FaCheckCircle className="notif-icon" />;
  return <FaBell className="notif-icon" />;
};

export default function BookingOverview() {
  const [selectedDay, setSelectedDay] = useState("Weekly");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSelect = (day) => {
    setSelectedDay(day);
    setDropdownOpen(false);
  };

  // 🔹 Filter chart data based on selection
  const chartData =
    selectedDay === "Weekly"
      ? weeklyData
      : weeklyData.filter((d) => d.day === selectedDay);

  return (
    <div className="overview-container">
      {/* Left side: chart */}
      <div className="overview-left">
        <div className="overview-header">
          <h2>Booking Overview</h2>

          {/* Dropdown */}
          <div className="dropdown">
            <button
              className="dropdown-toggle"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {selectedDay} ⌄
            </button>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <div
                  className={`dropdown-item ${
                    selectedDay === "Weekly" ? "active" : ""
                  }`}
                  onClick={() => handleSelect("Weekly")}
                >
                  Weekly
                </div>

                {weeklyData.map((day) => (
                  <div
                    key={day.day}
                    className={`dropdown-item ${
                      selectedDay === day.day ? "active" : ""
                    }`}
                    onClick={() => handleSelect(day.day)}
                  >
                    {day.day}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bar Chart */}
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={chartData}
            margin={{ top: 20, right: 0, bottom: 20, left: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="bookings" fill="#F9DA8F" barSize={30} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Right side: notifications */}
      <div className="overview-right">
        <h3>Notifications</h3>

        <h4 className="notif-heading">Today</h4>
        {notifications.today.map((note) => (
          <div key={note.id} className="notification">
            {getNotificationIcon(note.text)}
            <span>{note.text}</span>
          </div>
        ))}

        <h4 className="notif-heading">Yesterday</h4>
        {notifications.yesterday.map((note) => (
          <div key={note.id} className="notification">
            {getNotificationIcon(note.text)}
            <span>{note.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
