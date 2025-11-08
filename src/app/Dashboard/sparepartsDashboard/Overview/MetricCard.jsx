"use client";
import React from "react";
import "./Metrics.css";
import { useSpareDashboardStore } from "@/store/useSpareDashboardStore"; // adjust path

const MetricCard = () => {
  const { metricsData } = useSpareDashboardStore();

  return (
    <div className="metrics-container">
      {metricsData.map((metric, index) => (
        <div key={index} className={`metric-card ${metric.theme}-theme`}>
          <div className={`icon-wrapper ${metric.theme}-icon-bg`}>
            <img
              src={metric.icon}
              alt={`${metric.label} icon`}
              className="metric-icon"
            />
          </div>

          <div className="metric-content">
            <p className="metric-value">{metric.value}</p>
            <p className="metric-label">{metric.label}</p>

            <div className={`metric-ranking ${metric.theme}-ranking-bg`}>
              {metric.ranking}
            </div>

            <p className="metric-description">{metric.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricCard;
