'use client'
import React, { useState } from 'react'
import styles from './color.module.css'

const COLOR_TYPES = [
    {
        id: 'white',
        label: 'White',
        color: '#ffffff',
        carImage: '🚗', // You can replace with actual car images
        borderColor: '#e5e7eb'
    },
    {
        id: 'black',
        label: 'Black',
        color: '#000000',
        carImage: '🚙',
        borderColor: '#374151'
    },
    {
        id: 'brown',
        label: 'Brown',
        color: '#8b4513',
        carImage: '🚗',
        borderColor: '#8b4513'
    },
    {
        id: 'red',
        label: 'Red',
        color: '#dc2626',
        carImage: '🚙',
        borderColor: '#dc2626'
    },
    {
        id: 'green',
        label: 'Green',
        color: '#16a34a',
        carImage: '🚗',
        borderColor: '#16a34a'
    },
    {
        id: 'silver',
        label: 'Silver',
        color: '#9ca3af',
        carImage: '🚙',
        borderColor: '#9ca3af'
    },
    {
        id: 'blue',
        label: 'Blue',
        color: '#2563eb',
        carImage: '🚗',
        borderColor: '#2563eb'
    },
    {
        id: 'grey',
        label: 'Grey',
        color: '#6b7280',
        carImage: '🚙',
        borderColor: '#6b7280'
    },
    {
        id: 'yellow',
        label: 'Yellow',
        color: '#eab308',
        carImage: '🚗',
        borderColor: '#eab308'
    }
];

const ColorFilter = ({ selectedColors = [], onColorsChange, onApply }) => {
    const [localSelectedColors, setLocalSelectedColors] = useState(new Set(selectedColors));

    const handleColorToggle = (colorId) => {
        const newSelectedColors = new Set(localSelectedColors);
        if (newSelectedColors.has(colorId)) {
            newSelectedColors.delete(colorId);
        } else {
            newSelectedColors.add(colorId);
        }
        setLocalSelectedColors(newSelectedColors);
        
        if (onColorsChange) {
            onColorsChange(Array.from(newSelectedColors));
        }
    };

    const handleApply = () => {
        if (onApply) {
            onApply(Array.from(localSelectedColors));
        }
    };

    return (
        <div className={styles.colorsContainer}>
            <div className={styles.colorsGrid}>
                {COLOR_TYPES.map((color) => (
                    <div key={color.id} className={styles.colorItem}>
                        <label 
                            className={`${styles.colorCard} ${
                                localSelectedColors.has(color.id) ? styles.colorCardSelected : ''
                            }`}
                            onClick={() => handleColorToggle(color.id)}
                        >
                            <div className={styles.checkboxContainer}>
                                <div className={`${styles.customCheckbox} ${
                                    localSelectedColors.has(color.id) ? styles.customCheckboxSelected : ''
                                }`}>
                                    {localSelectedColors.has(color.id) && (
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
                            
                            <div className={styles.carImageContainer}>
                                <div 
                                    className={styles.carImage}
                                    style={{ 
                                        color: color.color,
                                        filter: color.id === 'white' ? 'drop-shadow(0 0 2px #ccc)' : 'none'
                                    }}
                                >
                                    <span className={styles.carIcon}>{color.carImage}</span>
                                </div>
                            </div>
                            
                            <div className={styles.colorLabelContainer}>
                                <span className={styles.colorLabel}>{color.label}</span>
                            </div>
                            
                            <input
                                type="checkbox"
                                checked={localSelectedColors.has(color.id)}
                                onChange={() => handleColorToggle(color.id)}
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

export default ColorFilter;