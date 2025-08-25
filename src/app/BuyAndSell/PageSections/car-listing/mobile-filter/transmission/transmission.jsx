'use client'
import React, { useState } from 'react'
import styles from './transmission.module.css'

const TRANSMISSION_TYPES = [
    {
        id: 'manual',
        label: 'Manual',
        icon: '⚙️',
        color: '#6b7280' // gray
    },
    {
        id: 'automatic',
        label: 'Automatic',
        icon: '🔄',
        color: '#3b82f6' // blue
    }
];

const TransmissionFilter = ({ selectedTransmission = '', onTransmissionChange, onApply }) => {
    const [localSelectedTransmission, setLocalSelectedTransmission] = useState(selectedTransmission);

    const handleTransmissionChange = (transmissionId) => {
        setLocalSelectedTransmission(transmissionId);
        
        // Call parent callback if provided
        if (onTransmissionChange) {
            onTransmissionChange(transmissionId);
        }
    };

    const handleApply = () => {
        if (onApply) {
            onApply(localSelectedTransmission);
        }
    };

    return (
        <div className={styles.transmissionContainer}>
            <div className={styles.transmissionList}>
                {TRANSMISSION_TYPES.map((transmission) => (
                    <div key={transmission.id} className={styles.transmissionItem}>
                        <label 
                            className={`${styles.transmissionOption} ${
                                localSelectedTransmission === transmission.id ? styles.transmissionOptionSelected : ''
                            }`}
                            onClick={() => handleTransmissionChange(transmission.id)}
                        >
                            <div className={styles.radioContainer}>
                                <div className={`${styles.customRadio} ${
                                    localSelectedTransmission === transmission.id ? styles.customRadioSelected : ''
                                }`}>
                                    <div className={styles.radioDot}></div>
                                </div>
                            </div>
                            
                            <div 
                                className={styles.transmissionIcon}
                                style={{ backgroundColor: transmission.color }}
                            >
                                <span className={styles.iconText}>{transmission.icon}</span>
                            </div>
                            
                            <span className={styles.transmissionLabel}>{transmission.label}</span>
                            
                            <input
                                type="radio"
                                name="transmission"
                                value={transmission.id}
                                checked={localSelectedTransmission === transmission.id}
                                onChange={() => handleTransmissionChange(transmission.id)}
                                className={styles.hiddenRadio}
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

export default TransmissionFilter;