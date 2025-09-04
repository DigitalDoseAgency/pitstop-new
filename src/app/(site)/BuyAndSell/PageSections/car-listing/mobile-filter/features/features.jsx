'use client'
import React, { useState } from 'react'
import styles from './features.module.css'

const FEATURE_TYPES = [
    {
        id: 'infotainment',
        label: 'Infotainment System',
        icon: '📺',
        color: '#374151'
    },
    {
        id: 'rear_ac',
        label: 'Rear AC',
        icon: '❄️',
        color: '#3b82f6'
    },
    {
        id: 'sunroof',
        label: 'Sunroof',
        icon: '🌞',
        color: '#374151'
    },
    {
        id: 'ventilated_seats',
        label: 'Ventilated Seats',
        icon: '💺',
        color: '#6b7280'
    },
    {
        id: 'alloy_wheels',
        label: 'Alloy Wheels',
        icon: '⚙️',
        color: '#374151'
    },
    {
        id: 'premium_infotainment',
        label: 'Infotainment System',
        icon: '💺',
        color: '#6b7280'
    }
];

const FeaturesFilter = ({ selectedFeatures = [], onFeaturesChange, onApply }) => {
    const [localSelectedFeatures, setLocalSelectedFeatures] = useState(new Set(selectedFeatures));

    const handleFeatureToggle = (featureId) => {
        const newSelectedFeatures = new Set(localSelectedFeatures);
        if (newSelectedFeatures.has(featureId)) {
            newSelectedFeatures.delete(featureId);
        } else {
            newSelectedFeatures.add(featureId);
        }
        setLocalSelectedFeatures(newSelectedFeatures);
        
        // Call parent callback if provided
        if (onFeaturesChange) {
            onFeaturesChange(Array.from(newSelectedFeatures));
        }
    };

    const handleApply = () => {
        if (onApply) {
            onApply(Array.from(localSelectedFeatures));
        }
    };

    return (
        <div className={styles.featuresContainer}>
            <div className={styles.featuresGrid}>
                {FEATURE_TYPES.map((feature) => (
                    <div key={feature.id} className={styles.featureItem}>
                        <label 
                            className={`${styles.featureCard} ${
                                localSelectedFeatures.has(feature.id) ? styles.featureCardSelected : ''
                            }`}
                            onClick={() => handleFeatureToggle(feature.id)}
                        >
                            <div className={styles.checkboxContainer}>
                                <div className={`${styles.customCheckbox} ${
                                    localSelectedFeatures.has(feature.id) ? styles.customCheckboxSelected : ''
                                }`}>
                                    {localSelectedFeatures.has(feature.id) && (
                                        <svg 
                                            className={styles.checkIcon} 
                                            viewBox="0 0 20 20" 
                                            fill="currentColor"
                                        >
                                            <path 
                                                fillRule="evenodd" 
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" 
                                                clipRule="evenodd" 
                                            />
                                        </svg>
                                    )}
                                </div>
                            </div>
                            
                            <div className={styles.featureIconContainer}>
                                <div 
                                    className={styles.featureIcon}
                                    style={{ backgroundColor: feature.color }}
                                >
                                    <span className={styles.iconText}>{feature.icon}</span>
                                </div>
                            </div>
                            
                            <div className={styles.featureLabelContainer}>
                                <span className={styles.featureLabel}>{feature.label}</span>
                            </div>
                            
                            <input
                                type="checkbox"
                                checked={localSelectedFeatures.has(feature.id)}
                                onChange={() => handleFeatureToggle(feature.id)}
                                className={styles.hiddenCheckbox}
                            />
                        </label>
                    </div>
                ))}
            </div>
            
            <div className={styles.applyContainer}>
                <button 
                    className={styles.applyButton}
                    onClick={handleApply}
                >
                    Apply
                </button>
            </div>
        </div>
    );
};

export default FeaturesFilter;