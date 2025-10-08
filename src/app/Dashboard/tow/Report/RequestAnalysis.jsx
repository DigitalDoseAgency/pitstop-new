"use client";
import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  BarChart,
  Bar,
} from "recharts";
import "./RequestAnalyis.css";

const RequestAnalysis = () => {
  const weeklyData = [
    { name: "Apr1", requests: 120, revenue: 80 },
    { name: "Apr2", requests: 180, revenue: 150 },
    { name: "Apr3", requests: 140, revenue: 100 },
    { name: "Apr4", requests: 200, revenue: 180 },
    { name: "Apr5", requests: 160, revenue: 120 },
    { name: "Apr6", requests: 190, revenue: 160 },
    { name: "Apr7", requests: 170, revenue: 140 },
  ];

  const dailyData = [
    { name: "Apr1", requests: 100, revenue: 112 },
    { name: "Apr2", requests: 200, revenue: 150 },
    { name: "Apr3", requests: 300, revenue: 130 },
    { name: "Apr4", requests: 400, revenue: 170 },
    { name: "Apr5", requests: 500, revenue: 170 },
    { name: "Apr6", requests: 600, revenue: 170 },
  ];

  const [lineTab, setLineTab] = useState("weekly");
  const lineData = lineTab === "weekly" ? weeklyData : dailyData;

  // Busy Tow Days (Sun - Sat)
  const towDaysData = [
    { name: "Sun", requests: 45 },
    { name: "Mon", requests: 30 },
    { name: "Tue", requests: 40 },
    { name: "Wed", requests: 20 },
    { name: "Thu", requests: 35 },
    { name: "Fri", requests: 50 },
    { name: "Sat", requests: 25 },
  ];

  const [selectedDay, setSelectedDay] = useState("All");

  // Filter data for Busy Tow Days
  const filteredTowDays =
    selectedDay === "All"
      ? towDaysData
      : towDaysData.filter((day) => day.name === selectedDay);

  return (
    <div className="analysis-row">
      {/* Left: Line Chart */}
      <div className="card-request">
        <div className="header">
          <h3 className="title">Revenue & Request Analysis</h3>
          <div className="tabs">
            <button
              className={`tab-btn ${lineTab === "weekly" ? "active" : ""}`}
              onClick={() => setLineTab("weekly")}
            >
              Weekly
            </button>
            <button
              className={`tab-btn ${lineTab === "daily" ? "active" : ""}`}
              onClick={() => setLineTab("daily")}
            >
              Daily
            </button>
          </div>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={lineData}
              margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="requests"
                stroke="#5F6FFF"
                strokeWidth={2}
                dot
              >
                <LabelList dataKey="requests" position="top" />
              </Line>
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#FFA500"
                strokeWidth={2}
                dot
              >
                <LabelList dataKey="revenue" position="top" />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Right: Busy Tow Days */}
      <div className="card-tow">
        <div className="header">
          <h3 className="title">Busy Tow Days</h3>
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
            className="dropdown"
          >
            <option value="All">Weekly</option>
            <option value="Sun">Sunday</option>
            <option value="Mon">Monday</option>
            <option value="Tue">Tuesday</option>
            <option value="Wed">Wednesday</option>
            <option value="Thu">Thursday</option>
            <option value="Fri">Friday</option>
            <option value="Sat">Saturday</option>
          </select>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={filteredTowDays}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="requests" fill="#F9DA8F" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RequestAnalysis;
