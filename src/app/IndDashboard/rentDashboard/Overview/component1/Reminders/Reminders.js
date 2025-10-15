// component1/Reminders/Reminders.js

import React from 'react';
import { FiClock } from 'react-icons/fi';
import { useRentDashboardStore } from '../../../../../../store/rentDashboard/creditsStore'; // Adjust path
import CardStyles from '../../css/Card.module.css';
import styles from './Reminders.module.css';

const Reminders = () => {
    // Select static data from the store
    const remindersList = useRentDashboardStore(state => state.reminders);
    
    return (
        <div className={`${CardStyles.card} ${styles.container}`}>
            {/* Header with title and clock icon */}
            <div className={styles.header}>
                <h3 className={styles.title}>Reminders</h3>
                <FiClock className={styles.clockIcon} />
            </div>
            
            {/* Reminders List */}
            <ul className={styles.remindersList}>
                {remindersList.map((item, index) => (
                    <li 
                        key={index} 
                        className={styles.reminderItem}
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Reminders;