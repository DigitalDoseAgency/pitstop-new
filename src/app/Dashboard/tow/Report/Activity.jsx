"use client";
import React, { useState } from "react";
import "./Activity.css";

const messages = [
  { id: 1, text: "5 new garages connected,18 ongoing tows monitored" },
  { id: 2, text: "3 new providers joined your tow network" },
  { id: 3, text: "AED 6,200 earned from completed tow jobs" },
];

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "SUN", clicks: 1000, bookings: 500 },
  { day: "MON", clicks: 2000, bookings: 1000 },
  { day: "TUE", clicks: 1500, bookings: 900 },
  { day: "WED", clicks: 1700, bookings: 800 },
  { day: "THU", clicks: 1200, bookings: 600 },
  { day: "FRI", clicks: 3500, bookings: 1800 },
  { day: "SAT", clicks: 2000, bookings: 1200 },
];

const TowActivity = () => {
  const [selectedDay, setSelectedDay] = useState("Weekly");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSelect = (day) => {
    setSelectedDay(day);
    setDropdownOpen(false);
  };

  return (
    <div className="tow-activity-wrapper">
      {/* Tow Messages */}
      <div className="tow-activity-container">
        <h2 className="tow-activity-header">Tow Activity</h2>
        <div className="tow-activity-messages">
          {messages.map((msg, index) => (
            <div key={msg.id}>
              <p className="tow-activity-text">{msg.text}</p>
              {index < messages.length - 1 && (
                <hr className="tow-activity-hr" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Booking Chart */}
      <div className="graph-card">
        <div className="chart-header">
          <div className="legend-container">
            <div className="legend-item">
              <span className="dot green"></span>
              <span>Clicks to Book</span>
            </div>
            <div className="legend-item">
              <span className="dot blue"></span>
              <span>Actual Bookings</span>
            </div>
          </div>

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

                {data.map((day) => (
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

        {/* Chart */}
        <ResponsiveContainer width="100%" height={280}>
          <BarChart
            data={
              selectedDay === "Weekly"
                ? data
                : data.filter((d) => d.day === selectedDay)
            }
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="clicks"
              fill="#66B98B"
              barSize={25}
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="bookings"
              fill="#697ACE"
              barSize={25}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TowActivity;
