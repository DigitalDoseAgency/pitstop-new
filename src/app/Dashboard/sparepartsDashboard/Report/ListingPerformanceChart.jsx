"use client";
import React, { useState, useMemo } from "react";
import { Line } from "react-chartjs-2";
import Image from "next/Image";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import "./ListingPerformanceChart.css";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// --- 📊 Dummy Data Configuration ---
const chartDataSets = {
  Views: {
    label: "Total Views",
    color: "#876AFE",
    fillColor: "rgba(138, 43, 226, 0.15)",
    data: [80, 120, 95, 130, 110, 140, 125, 115, 135, 100, 145],
  },
  Engagement: {
    label: "Engagement Clicks",
    color: "rgba(255, 184, 0, 1)",
    fillColor: "rgba(255, 184, 0, 0.15)",
    data: [70, 85, 65, 80, 75, 95, 88, 79, 90, 72, 98],
  },
  Inquires: {
    label: "Total Inquiries",
    color: "rgba(56, 161, 105, 1)",
    fillColor: "rgba(56, 161, 105, 0.15)",
    data: [50, 60, 45, 65, 55, 75, 68, 58, 70, 52, 78],
  },
};

const labels = [
  "20 Jun",
  "21 Jun",
  "22 Jun",
  "23 Jun",
  "24 Jun",
  "25 Jun",
  "26 Jun",
  "27 Jun",
  "28 Jun",
  "29 Jun",
  "30 Jun",
];

const ListingPerformanceChart = () => {
  const [activeToggle, setActiveToggle] = useState("Views");
  const currentDataSet = chartDataSets[activeToggle];

  const chartData = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: currentDataSet.label,
          data: currentDataSet.data,
          borderColor: currentDataSet.color,
          backgroundColor: currentDataSet.fillColor,
          fill: "start",
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: "white",
          pointBorderWidth: 2,
        },
      ],
    }),
    [activeToggle, currentDataSet]
  );

  // Options configured to mimic the Figma/Image style
  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { mode: "index", intersect: false },
      },
      scales: {
        x: {
          grid: { display: false, drawOnChartArea: false },
          ticks: { color: "#888", font: { size: 12 } },
        },
        y: {
          max: 150,
          border: { display: false },
          grid: {
            color: "#eee",
            borderDash: [5, 5],
            drawBorder: false,
          },
          ticks: {
            // FIX: Use callback to only display the desired specific numeric labels
            callback: function (value) {
              // Only display the specific values 80, 100, 120, 140
              if (
                value === 140 ||
                value === 120 ||
                value === 100 ||
                value === 80
              ) {
                return value; // Return the number without 'M'
              }

              // Hide all other calculated ticks, allowing the chart to scale
              return null;
            },
            color: "#888",
            font: { size: 12 },
            suggestedMax: 145,
          },
        },
      },
    }),
    []
  );

  return (
    <div className="chart-card">
      {/* Header Section */}
      <div className="chart-header">
        <div className="chart-title-group">
          <span className="chart-title-icon">
            <Image
              src="/SpareAssets/ListPer.png"
              alt="icon"
              width={20}
              height={15}
            />
          </span>
          <h2 className="chart-main-title">Listing Performance</h2>
        </div>
        {/* Toggle Buttons */}
        <div className="chart-toggle-buttons">
          {Object.keys(chartDataSets).map((key) => (
            <button
              key={key}
              className={`chart-toggle-btn ${
                activeToggle === key ? "active" : ""
              }`}
              onClick={() => setActiveToggle(key)}
            >
              {key}
            </button>
          ))}
        </div>
      </div>
      <p className="chart-subtitle">
        Track Views, Clicks and Engagement Overtime
      </p>

      {/* Chart Area */}
      <div className="chart-area-container">
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
};

export default ListingPerformanceChart;
