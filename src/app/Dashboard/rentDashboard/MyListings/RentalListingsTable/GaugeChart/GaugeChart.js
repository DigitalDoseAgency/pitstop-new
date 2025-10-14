"use client";

import { useState, useEffect } from 'react';
import styles from './GaugeChart.module.css';
import { BatteryCharging, GitCommit, Thermometer, Car, AlertTriangle } from 'lucide-react';

const GaugeChart = ({ label, percent, color, text }) => {
    const [animatedPercent, setAnimatedPercent] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    // SVG logic for the circular gauge
    const radius = 30;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (animatedPercent / 100) * circumference;

    // Animation effect
    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimatedPercent(percent);
        }, 100);
        
        return () => clearTimeout(timer);
    }, [percent]);

    /**
     * Get appropriate icon based on label and status
     */
    const getIcon = (label, percent) => {
        const iconProps = { 
            size: 24, 
            className: `${styles.icon} ${
                percent < 20 ? styles.low : 
                percent < 50 ? styles.medium : 
                styles.high
            }` 
        };

        switch (label) {
            case 'Energy': 
                return <BatteryCharging {...iconProps} />;
            case 'Range': 
                return <GitCommit {...iconProps} />;
            case 'Break fluid': 
                return percent < 10 ? <AlertTriangle {...iconProps} /> : <Thermometer {...iconProps} />;
            case 'Tire Wear': 
                return <Car {...iconProps} />;
            default: 
                return null;
        }
    };

    /**
     * Get status text based on percentage
     */
    const getStatusText = () => {
        if (text) return text;
        
        if (percent < 20) return 'Low';
        if (percent < 50) return 'Medium';
        return 'Good';
    };

    /**
     * Get status class for styling
     */
    const getStatusClass = () => {
        if (percent < 20) return styles.statusLow;
        if (percent < 50) return styles.statusMedium;
        return styles.statusHigh;
    };

    return (
        <div 
            className={styles.gaugeContainer}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className={styles.iconWrapper}>
                {getIcon(label, percent)}
            </div>
            
            <div className={styles.gaugeSvgContainer}>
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
                        style={{ 
                            stroke: color,
                            transition: 'stroke-dashoffset 0.8s ease-in-out'
                        }}
                    />
                </svg>
                
                {/* Center Text */}
                <div className={`${styles.gaugeText} ${getStatusClass()}`}>
                    {isHovered ? `${Math.round(animatedPercent)}%` : getStatusText()}
                </div>
            </div>

            <p className={styles.gaugeLabel}>{label}</p>
            
            {/* Tooltip on hover */}
            {isHovered && (
                <div className={styles.tooltip}>
                    <strong>{label}:</strong> {Math.round(animatedPercent)}%
                </div>
            )}
        </div>
    );
};

export default GaugeChart;