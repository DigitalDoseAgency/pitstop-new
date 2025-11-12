"use client";
import React from "react";
import "./GraphSection.css";
import { Line } from "react-chartjs-2";
import Image from "next/image";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import useGarageDashboardStore from "@/store/useGarageDashboardStore";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

const GraphSection = () => {
  const { graphData } = useGarageDashboardStore();

  const data = {
    ...graphData,
    datasets: graphData.datasets.map((ds) => ({
      ...ds,
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 2,
      backgroundColor:
        ds.label === "Impressions"
          ? (context) => {
              const chart = context.chart;
              const { ctx, chartArea } = chart;
              if (!chartArea) return null;
              const gradient = ctx.createLinearGradient(
                0,
                chartArea.top,
                0,
                chartArea.bottom
              );
              gradient.addColorStop(0, "rgba(122, 90, 248, 0.3)");
              gradient.addColorStop(1, "rgba(122, 90, 248, 0)");
              return gradient;
            }
          : ds.backgroundColor,
    })),
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        align: "start",
        labels: {
          color: "#475569",
          boxWidth: 14,
          boxHeight: 8,
          borderRadius: 2,
          font: { size: 13 },
        },
      },
    },
    scales: {
      y: {
        min: 80,
        max: 140,
        ticks: {
          stepSize: 20,
          color: "#475569",
          font: { size: 12 },
          callback: (val) => `${val}M`,
        },
        grid: {
          color: "#E0E0E0",
          borderDash: [5, 5],
        },
      },
      x: {
        ticks: { color: "#475569", font: { size: 12 } },
        grid: { display: false },
      },
    },
  };

  return (
    <div className="graph-wrapper">
      {/* -------- Left Chart Card -------- */}
      <div className="graph-card">
        <Line data={data} options={options} />
      </div>

      {/* -------- Right Package Card -------- */}
      <div className="package-card">
        <div className="package-header">
          <div className="insight-title">
            <Image
              src="/GarageAssests/Insight.png"
              alt="Insight Icon"
              width={22}
              height={22}
              className="inline-icon"
            />
            <h3>Package Insights</h3>
          </div>
          <span className="premium-badge">Premium Opportunity</span>
        </div>

        <div className="package-text">
          <Image
            src="/GarageAssests/GreenArrow.png"
            alt="Green Arrow"
            width={19}
            height={12}
          />
          <p>
            Sponsored garages receive up to <span>5× more leads</span> and{" "}
            <span className="span-2">10× more impressions</span>.
          </p>
        </div>

        <div className="package-info">
          <p>
            <strong>Current Package:</strong> Basic Plan
          </p>
          <p className="upgrade-desc">
            Upgrade to Premium for advanced features and priority placement.
          </p>
        </div>

        <button className="upgrade-btn">
          <Image
            src="/GarageAssests/arrow.png"
            alt="arrow"
            width={16}
            height={16}
            className="btn-icon"
          />
          Upgrade Package
        </button>
      </div>
    </div>
  );
};

export default GraphSection;
