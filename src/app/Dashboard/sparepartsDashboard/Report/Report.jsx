"use client";
import React, { useState } from "react";
import "./Report.css";

const allStatsData = {
  Daily: [
    {
      title: "Total views",
      value: "1,200",
      className: "yellow",
      icon: "/SpareAssets/eye.png",
    },
    {
      title: "Engagement Rate",
      value: "68.2%",
      className: "purple",
      icon: "/SpareAssets/Rate.png",
    },
    {
      title: "Inquiries",
      value: "1,222",
      className: "coral",
      icon: "/SpareAssets/Inquiries.png",
    },
    {
      title: "Conversation Rate",
      value: "14.8%",
      className: "green",
      icon: "/SpareAssets/Conversation.png",
    },
  ],
  Weekly: [
    {
      title: "Total views",
      value: "8,400",
      className: "yellow",
      icon: "/SpareAssets/eye.png",
    },
    {
      title: "Engagement Rate",
      value: "71.5%",
      className: "purple",
      icon: "/SpareAssets/Rate.png",
    },
    {
      title: "Inquiries",
      value: "5,500",
      className: "coral",
      icon: "/SpareAssets/Inquiries.png",
    },
    {
      title: "Conversation Rate",
      value: "16.1%",
      className: "green",
      icon: "/SpareAssets/Conversation.png",
    },
  ],
  Monthly: [
    {
      title: "Total views",
      value: "35,000",
      className: "yellow",
      icon: "/SpareAssets/eye.png",
    },
    {
      title: "Engagement Rate",
      value: "70.1%",
      className: "purple",
      icon: "/SpareAssets/Rate.png",
    },
    {
      title: "Inquiries",
      value: "21,000",
      className: "coral",
      icon: "/SpareAssets/Inquiries.png",
    },
    {
      title: "Conversation Rate",
      value: "15.5%",
      className: "green",
      icon: "/SpareAssets/Conversation.png",
    },
  ],
};

const Report = () => {
  const [period, setPeriod] = useState("Daily");
  const currentStats = allStatsData[period];

  const handlePeriodChange = (event) => setPeriod(event.target.value);

  return (
    <div className="dashboard-container">
      {/* 📝 Header */}
      <div className="report-header">
        <div className="header-section">
          <h1 className="title">Reports & Insights</h1>
          <p className="subtitle">
            Understand how your listings are performing with detailed analytics
            and trends
          </p>
        </div>

        {/* ⚙️ Controls Section */}
        <div className="controls-export-section">
          <div className="controls-wrapper">
            <select
              className="dropdown"
              value={period}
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

      {/* 📈 Stats Grid */}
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
