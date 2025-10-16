"use client";

import React, { useState, useMemo } from "react";
import "./Report.css"; // Ensure the path is correct

// --- DUMMY DATA ---
const DUMMY_DATA = {
  mainStats: [
    { label: "Total Views", value: 345 },
    { label: "Inquiries", value: 65 },
    { label: "Parts Sold", value: 56 },
    { label: "AED Revenue Generate", value: 2300 },
  ],
};

const DATA_WEEKLY = [300, 450, 400, 520, 390, 550, 600, 480, 500, 580];
const LABELS_WEEKLY = [
  "W1",
  "W2",
  "W3",
  "W4",
  "W5",
  "W6",
  "W7",
  "W8",
  "W9",
  "W10",
];
const METRICS_WEEKLY = { requests: 2100, revenue: "AED 800k" };

const DATA_DAILY = [320, 380, 280, 390, 320, 490, 410, 480, 370, 430];
const LABELS_DAILY = [
  "Apr 1",
  "Apr 2",
  "Apr 3",
  "Apr 4",
  "Apr 5",
  "Apr 6",
  "Apr 7",
  "Apr 8",
  "Apr 9",
  "Apr 10",
];
const METRICS_DAILY = { requests: 340, revenue: "AED 112k" };

const data = {
  title: "This Week's Highlights",
  views: 45,
  inquiries: 12,
  soldCount: 7,
  itemType: "spare parts",
  revenueAmount: "2,300",
  currency: "AED",
  topListingName: "Yamaha Brake Pad",
  topListingViews: "210",
};

// Graph points (for line chart)
const graphPoints = [320, 380, 280, 390, 320, 490, 410, 480, 370, 430];

// --- SALES BY CATEGORY (Donut) ---
const salesData = {
  totalSales: 2684,
  categories: [
    { name: "Batteries", percentage: 46, color: "#3930A8" },
    { name: "Filters", percentage: 25, color: "#D29707" },
    { name: "Tires", percentage: 16, color: "#FDE8B5" },
    { name: "Brakes", percentage: 8, color: "#697ACE" },
    { name: "Others", percentage: 5, color: "#66B98B" },
  ],
};

// --- Revenue by Category ---
const WEEKLY_REVENUE_DATA = [
  { category: "Brake", revenue: 170, color: "#F9DA8F" },
  { category: "Tires", revenue: 120, color: "#F9DA8F" },
  { category: "Filter", revenue: 100, color: "#F9DA8F" },
  { category: "Batteries", revenue: 60, color: "#F9DA8F" },
  { category: "Suspension", revenue: 160, color: "#F9DA8F" },
  { category: "Other", revenue: 40, color: "#F9DA8F" },
];

const MONTHLY_REVENUE_DATA = [
  { category: "Brake", revenue: 680, color: "#F9DA8F" },
  { category: "Tires", revenue: 480, color: "#F9DA8F" },
  { category: "Filter", revenue: 400, color: "#F9DA8F" },
  { category: "Batteries", revenue: 240, color: "#F9DA8F" },
  { category: "Suspension", revenue: 640, color: "#F9DA8F" },
  { category: "Other", revenue: 160, color: "#F9DA8F" },
];

const PERIOD_CONFIG = {
  Weekly: {
    data: WEEKLY_REVENUE_DATA,
    max: 200,
    labels: ["200", "150", "100", "50"],
  },
  Monthly: {
    data: MONTHLY_REVENUE_DATA,
    max: 800,
    labels: ["800", "600", "400", "200"],
  },
};

// --- Conversion Funnel ---
const funnelData = [
  { label: "Views", value: 21, color: "#F9DA8F" },
  { label: "Inquiries", value: 16, color: "#697ACE" },
  { label: "Sale", value: 11, color: "#66B98B" },
];

// --- Actual Buy Data ---
const dailyData = [
  { day: "MON", clicks: 800, buy: 1900 },
  { day: "TUE", clicks: 900, buy: 700 },
  { day: "WED", clicks: 1600, buy: 1100 },
  { day: "THU", clicks: 400, buy: 700 },
  { day: "FRI", clicks: 800, buy: 2900 },
  { day: "SAT", clicks: 800, buy: 700 },
  { day: "SUN", clicks: 950, buy: 700 },
];

const maxFunnelValue = Math.max(...funnelData.map((d) => d.value));
const maxDailyValue = Math.max(
  ...dailyData.map((d) => Math.max(d.clicks, d.buy))
);

// --- Helper Component ---
const MainStatBox = ({ label, value }) => (
  <div className="stat-box">
    <div className="stat-value">{value}</div>
    <div className="stat-label">{label}</div>
  </div>
);

// --- MAIN REPORT COMPONENT ---
const Report = () => {
  const { mainStats } = DUMMY_DATA;

  const [view, setView] = useState("weekly");
  const [period, setPeriod] = useState("Weekly");

  // Dynamic metrics & labels
  const metrics = view === "daily" ? METRICS_DAILY : METRICS_WEEKLY;
  const labels = view === "daily" ? LABELS_DAILY : LABELS_WEEKLY;

  // Dynamic bar chart data
  const {
    data: barChartData,
    max: maxRevenue,
    labels: yAxisLabels,
  } = useMemo(() => PERIOD_CONFIG[period], [period]);

  // Generate SVG path for line chart
  const getGraphPath = () => {
    const maxX = 1000;
    const maxY = 500;
    const maxData = 600;

    const points = graphPoints.map((value, index) => {
      const x = (index / (graphPoints.length - 1)) * maxX;
      const y = maxY - (value / maxData) * maxY;
      return `${x},${y}`;
    });

    return `M${points.join(" L")}`;
  };

  return (
    <div className="report-dashboard">
      <h2>Report</h2>

      {/* Top Stats */}
      <div className="main-stats-row">
        {mainStats.map((stat, index) => (
          <MainStatBox key={index} {...stat} />
        ))}
      </div>

      <div className="graph_card_container">
        {/* LEFT CARD */}
        <div className="left-card">
          {/* Highlights Card */}
          <div className="highlights-card">
            <h3>{data.title}</h3>
            <p className="summary-text">
              This week you got <b className="highlight">{data.views} views</b>,
              <b className="highlight"> {data.inquiries} inquiries</b>, and sold
              <b className="highlight">
                {" "}
                {data.soldCount} {data.itemType}
              </b>{" "}
              generating
              <b className="highlight">
                {" "}
                {data.currency} {data.revenueAmount}
              </b>
              .
            </p>
            <hr />
            <p className="top-listing">
              Your most viewed listing is{" "}
              <b className="highlight">{data.topListingName}</b>, with{" "}
              <b className="highlight">{data.topListingViews}+ views</b> this
              week.
            </p>
            <hr />
          </div>

          {/* Sales Performance */}
          <div className="SalesPerformance-card">
            <div className="card-header">
              <h2 className="card-title">Sales Performance</h2>
              <div className="toggle-buttons">
                <button
                  className={`toggle-button ${
                    view === "weekly" ? "active" : ""
                  }`}
                  onClick={() => setView("weekly")}
                >
                  Weekly
                </button>
                <button
                  className={`toggle-button ${
                    view === "daily" ? "active" : ""
                  }`}
                  onClick={() => setView("daily")}
                >
                  Daily
                </button>
              </div>
            </div>

            <div className="chart-container">
              <div className="y-axis">
                {["$600k", "$500k", "$400k", "$300k", "$200k", "$100k"].map(
                  (label, index) => (
                    <span key={index} className="y-axis-label">
                      {label}
                    </span>
                  )
                )}
              </div>

              <div className="chart-area">
                <svg
                  viewBox={`0 0 1000 500`}
                  preserveAspectRatio="none"
                  className="line-graph"
                >
                  <path
                    d={getGraphPath()}
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="4"
                  />
                </svg>
                <div className="highlight-metrics">
                  <p>Requests: {metrics.requests}</p>
                  <p>Revenue: {metrics.revenue}</p>
                </div>
              </div>
            </div>

            <div className="x-axis">
              {labels.map((label, index) => (
                <span key={index} className="x-axis-label">
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Revenue by Category */}
          <div className="revenue-card">
            <div className="revenue-header">
              <h3>Revenue by Category</h3>
              <button
                className="time-btn"
                onClick={() =>
                  setPeriod(period === "Weekly" ? "Monthly" : "Weekly")
                }
              >
                {period}
                <svg
                  className="dropdown-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
            </div>

            <div className="chart-container">
              <div className="y-axis">
                {yAxisLabels.map((label) => (
                  <div key={label} className="y-label">
                    {label}
                  </div>
                ))}
                <div className="y-label">0</div>
              </div>

              <div className="bars-area">
                {barChartData.map((item, i) => (
                  <div key={i} className="bar-group">
                    <div
                      className="bar"
                      style={{
                        height: `${(item.revenue / maxRevenue) * 100}%`,
                        backgroundColor: item.color,
                      }}
                    ></div>
                    <span className="category">{item.category}</span>
                  </div>
                ))}
                <div className="grid-lines">
                  {yAxisLabels.map((_, i) => (
                    <div key={i} className="grid-line"></div>
                  ))}
                  <div className="x-axis-line"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="right-card">
          {/* Sales by Category */}
          <div className="sales-category-card">
            <h3>Sales by Category</h3>
            <div className="donut-chart-container">
              <div className="donut-chart-center-text">
                <span className="total-label">Total</span>
                <span className="total-value">
                  {salesData.totalSales.toLocaleString()}
                </span>
              </div>
            </div>

            <ul className="category-list">
              {salesData.categories.map((cat, idx) => (
                <li key={idx} className="category-item">
                  <div className="category-name-wrapper">
                    <div
                      className="category-color-box"
                      style={{ backgroundColor: cat.color }}
                    ></div>
                    <span className="category-name">{cat.name}</span>
                  </div>
                  <span className="category-percentage">
                    {cat.percentage
                      ? `${cat.percentage}%`
                      : `${((cat.value / salesData.totalSales) * 100).toFixed(
                          1
                        )}%`}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Conversion Funnel */}
          <div className="conversion-funnel-card">
            <h3 className="card-title">Conversion Funnel</h3>
            <p className="card-subtitle">Earnings</p>
            <div className="funnel-chart">
              <div className="y-axis">
                <span>20</span>
                <span>15</span>
                <span>10</span>
                <span>5</span>
                <span>0</span>
              </div>

              <div className="bar-container">
                {funnelData.map((item, index) => (
                  <div className="bar-wrapper" key={index}>
                    <div
                      className="funnel-bar"
                      style={{
                        height: `${(item.value / maxFunnelValue) * 100}%`,
                        backgroundColor: item.color,
                      }}
                    ></div>
                    <span className="bar-label">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Daily Analytics */}
          <div className="daily-analytics-card">
            <div className="legend-header">
              <div className="legend">
                <div className="legend-item">
                  <span className="legend-color green"></span>
                  <span>Clicks to Buy</span>
                </div>
                <div className="legend-item">
                  <span className="legend-color blue"></span>
                  <span>Actual Buy</span>
                </div>
              </div>
              <div className="dropdown-container">
                <select className="dropdown">
                  <option>Weekly</option>
                  <option>Monthly</option>
                </select>
              </div>
            </div>

            <div className="daily-chart">
              <div className="y-axis-daily">
                <span>3k</span>
                <span>2k</span>
                <span>1k</span>
                <span>0</span>
              </div>
              <div className="daily-bar-container">
                {dailyData.map((item, index) => (
                  <div key={index} className="daily-bar-group">
                    <div
                      className="daily-bar green"
                      style={{
                        height: `${(item.clicks / maxDailyValue) * 100}%`,
                      }}
                    ></div>
                    <div
                      className="daily-bar blue"
                      style={{ height: `${(item.buy / maxDailyValue) * 100}%` }}
                    ></div>
                    <span className="daily-label">{item.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
