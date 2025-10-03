// src/app/Dashboard/rentDashboard/MyListings/components/GaugeChart.js
"use client";

import styles from './GaugeChart.module.css';
import { BatteryCharging, GitCommit, Thermometer, Car } from 'lucide-react';

const GaugeChart = ({ label, percent, color, text }) => {
    // SVG logic for the circular gauge
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percent / 100) * circumference;

    const getIcon = (label) => {
        switch (label) {
            case 'Energy': return <BatteryCharging size={24} className={styles.icon} />;
            case 'Range': return <GitCommit size={24} className={styles.icon} />;
            case 'Break fluid': return <Thermometer size={24} className={styles.icon} />;
            case 'Tire Wear': return <Car size={24} className={styles.icon} />;
            default: return null;
        }
    };

    return (
        <div className={styles.gaugeContainer}>
            <div className={styles.iconWrapper}>{getIcon(label)}</div>
            
            <svg className={styles.gaugeSvg} viewBox="0 0 100 100">
                {/* Background Track */}
                <circle
                    className={styles.gaugeTrack}
                    cx="50"
                    cy="50"
                    r={radius}
                />
                {/* Progress Arc */}
                <circle
                    className={styles.gaugeProgress}
                    cx="50"
                    cy="50"
                    r={radius}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    style={{ stroke: color }}
                />
            </svg>
            
            {/* Center Text */}
            <div className={styles.gaugeText}>
                {text || `${percent}%`}
            </div>

            <p className={styles.gaugeLabel}>{label}</p>
        </div>
    );
};

export default GaugeChart;
