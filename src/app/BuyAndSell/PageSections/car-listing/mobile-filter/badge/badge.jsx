'use client'
import React, { useState } from 'react'
import styles from './badge.module.css'

const BADGE_TYPES = [
    {
        id: 'white',
        label: 'White',
        color: '#ffffff',
        borderColor: '#e5e7eb'
    },
    {
        id: 'grey',
        label: 'Grey',
        color: '#6b7280',
        borderColor: '#6b7280'
    },
    {
        id: 'blue',
        label: 'Blue',
        color: '#2563eb',
        borderColor: '#2563eb'
    }
];

const BadgeFilter = ({ selectedBadges = [], onBadgesChange, onApply }) => {
    const [localSelectedBadges, setLocalSelectedBadges] = useState(new Set(selectedBadges));

    const handleBadgeToggle = (badgeId) => {
        const newSelectedBadges = new Set(localSelectedBadges);
        if (newSelectedBadges.has(badgeId)) {
            newSelectedBadges.delete(badgeId);
        } else {
            newSelectedBadges.add(badgeId);
        }
        setLocalSelectedBadges(newSelectedBadges);
        
        if (onBadgesChange) {
            onBadgesChange(Array.from(newSelectedBadges));
        }
    };

    const handleApply = () => {
        if (onApply) {
            onApply(Array.from(localSelectedBadges));
        }
    };

    return (
        <div className={styles.badgesContainer}>
            <div className={styles.badgesGrid}>
                {BADGE_TYPES.map((badge) => (
                    <div key={badge.id} className={styles.badgeItem}>
                        <label 
                            className={`${styles.badgeCard} ${
                                localSelectedBadges.has(badge.id) ? styles.badgeCardSelected : ''
                            }`}
                            onClick={() => handleBadgeToggle(badge.id)}
                        >
                            <div className={styles.checkboxContainer}>
                                <div className={`${styles.customCheckbox} ${
                                    localSelectedBadges.has(badge.id) ? styles.customCheckboxSelected : ''
                                }`}>
                                    {localSelectedBadges.has(badge.id) && (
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
                            
                            <div className={styles.badgeColorContainer}>
                                <div 
                                    className={styles.badgeColorDisplay}
                                    style={{ 
                                        backgroundColor: badge.color,
                                        border: badge.id === 'white' ? '2px solid #e5e7eb' : 'none'
                                    }}
                                />
                            </div>
                            
                            <div className={styles.badgeLabelContainer}>
                                <span className={styles.badgeLabel}>{badge.label}</span>
                            </div>
                            
                            <input
                                type="checkbox"
                                checked={localSelectedBadges.has(badge.id)}
                                onChange={() => handleBadgeToggle(badge.id)}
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

export default BadgeFilter;