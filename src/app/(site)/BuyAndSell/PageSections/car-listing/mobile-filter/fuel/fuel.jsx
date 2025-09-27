'use client'
import React, { useState } from 'react'
import styles from './fuel.module.css'

const FUEL_TYPES = [
    {
        id: 'petrol',
        label: 'Petrol',
        icon: '⛽',
        color: '#10b981' // green
    },
    {
        id: 'diesel',
        label: 'Diesel',
        icon: '🛢️',
        color: '#f59e0b' // orange
    },
    {
        id: 'cng',
        label: 'CNG',
        icon: '🔵',
        color: '#3b82f6' // blue
    },
    {
        id: 'hybrid',
        label: 'Hybrid',
        icon: '🔋',
        color: '#8b5cf6' // purple
    },
    {
        id: 'electric',
        label: 'Electric',
        icon: '⚡',
        color: '#06b6d4' // cyan
    }
];

const FuelFilter = ({ selectedFuels = [], onFuelChange, onApply }) => {
    const [localSelectedFuels, setLocalSelectedFuels] = useState(new Set(selectedFuels));

    const handleFuelToggle = (fuelId) => {
        const newSelectedFuels = new Set(localSelectedFuels);
        if (newSelectedFuels.has(fuelId)) {
            newSelectedFuels.delete(fuelId);
        } else {
            newSelectedFuels.add(fuelId);
        }
        setLocalSelectedFuels(newSelectedFuels);
        
        // Call parent callback if provided
        if (onFuelChange) {
            onFuelChange(Array.from(newSelectedFuels));
        }
    };

    const handleApply = () => {
        if (onApply) {
            onApply(Array.from(localSelectedFuels));
        }
    };

    return (
        <div className={styles.fuelContainer}>
            <div className={styles.fuelList}>
                {FUEL_TYPES.map((fuel) => (
                    <div key={fuel.id} className={styles.fuelItem}>
                        <label className={styles.fuelOption}>
                            <input
                                type="checkbox"
                                checked={localSelectedFuels.has(fuel.id)}
                                onChange={() => handleFuelToggle(fuel.id)}
                                className={styles.fuelCheckbox}
                            />
                            <div className={styles.customCheckbox}>
                                {localSelectedFuels.has(fuel.id) && (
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
                            
                            <div 
                                className={styles.fuelIcon}
                                style={{ backgroundColor: fuel.color }}
                            >
                                <span className={styles.iconText}>{fuel.icon}</span>
                            </div>
                            
                            <span className={styles.fuelLabel}>{fuel.label}</span>
                            
                            <span className={styles.fuelCount}>( )</span>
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

export default FuelFilter;