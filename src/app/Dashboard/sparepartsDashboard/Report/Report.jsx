"use client";
import React from "react";
import "./Report.css";
import { useSpareDashboardStore } from "../../../../store/useSpareDashboardStore.js";

const Report = () => {
  const { reportPeriod, allStatsData, setReportPeriod } = useSpareDashboardStore();
  const currentStats = allStatsData[reportPeriod];

  const handlePeriodChange = (event) => setReportPeriod(event.target.value);

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="report-header">
        <div className="header-section">
          <h1 className="title">Reports & Insights</h1>
          <p className="subtitle">
            Understand how your listings are performing with detailed analytics and trends
          </p>
        </div>

        {/* Controls */}
        <div className="controls-export-section">
          <div className="controls-wrapper">
            <select
              className="dropdown"
              value={reportPeriod}
              onChange={handlePeriodChange}
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>

            <select className="dropdown" defaultValue="PDF">
              <option>PDF</option>
              <option>CSV</option>
              <option>Excel</option>
            </select>

            <button className="export-button">
              <img
                src="/SpareAssets/Export.png"
                alt="Export"
                className="export-icon-img"
              />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {currentStats.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.className}`}>
            <div className="card-header">
              <div className="card-title">{stat.title}</div>
              <img
                src={stat.icon}
                alt={stat.title}
                className="card-icon-img"
                width={12}
                height={8}
              />
            </div>
            <div className="card-value">{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Report;
