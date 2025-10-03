import React from 'react';
import { FiClock } from 'react-icons/fi';
import CardStyles from './Card.module.css';
import styles from './Reminders.module.css';

const Reminders = () => {
  const remindersList = [
    'Rental booking #2481 ends today at 6 PM.',
    'Insurance for Nissan Patrol rental expires Sep 28.',
    'Toyota Corolla rental listing ends in 4 days.',
    'Vehicle registration for SUV D-98213 due in 5 days.',
    'Scheduled maintenance for Kia Sportage rental on Sep 22.',
    'Vehicle registration for SUV D-98213 due in 5 days.',
    'Vehicle registration for SUV D-98213 due in 5 days.'
  ];
  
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