"use client";
import React from 'react';
import "./Metrics.css";

// Dummy data for the metric cards
const metricsData = [
  {
    icon: '/SpareAssets/star.png', // Update path if needed
    value: '97%',
    label: 'Quality Score',
    ranking: 'Top 5% in the segment',
    description: 'Your average listing quality score ranks in the top 5% in your segment.',
    theme: 'purple',
  },
  {
    icon: '/SpareAssets/verify.png', // Update path if needed
    value: '100%',
    label: 'Verified Listings',
    ranking: 'Top 1% in the segment',
    description: 'Your listings meet 100% of verification standards.',
    theme: 'green',
  },
  {
    icon: '/SpareAssets/eye.png', // Update path if needed
    value: '8%',
    label: 'Exposure',
    ranking: 'Top 1% in the segment',
    description: 'Your listings get 8% more visibility.',
    theme: 'yellow',
  },
  {
    icon: '/SpareAssets/listing.png', // Update path if needed
    value: '2.97',
    label: 'Leads per Listings',
    ranking: 'Top 5% in the segment',
    description: 'Your listings generate an average of 3 leads each.',
    theme: 'blue',
  },
];

const MetricCard = () => {
  return (
    <div className="metrics-container">
      {metricsData.map((metric, index) => (
        <div key={index} className={`metric-card ${metric.theme}-theme`}>
          <div className={`icon-wrapper ${metric.theme}-icon-bg`}>
            <img src={metric.icon} alt={`${metric.label} icon`} className="metric-icon" />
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
}

export default MetricCard;