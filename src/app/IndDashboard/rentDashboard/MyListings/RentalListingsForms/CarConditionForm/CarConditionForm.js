import React from 'react';
import styles from '../../css/Form.module.css';

const CarConditionForm = () => {
  return (
    <div className={styles.formContainer}>
      <div className={styles.formGrid}>
        {/* Mileage */}
        <div className={styles.formGroup}>
          <label htmlFor="mileage" className={styles.label}>Mileage</label>
          <input 
            type="text" 
            id="mileage" 
            className={styles.input} 
            placeholder="20 km / L" 
          />
        </div>

        {/* Air Conditioning */}
        <div className={styles.formGroup}>
          <label htmlFor="airConditioning" className={styles.label}>Air Conditioning</label>
          <select id="airConditioning" className={styles.select}>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>

        {/* Music */}
        <div className={styles.formGroup}>
          <label htmlFor="music" className={styles.label}>Music</label>
          <input 
            type="text" 
            id="music" 
            className={styles.input} 
            placeholder="Yes" 
          />
        </div>

        {/* GPS Navigation */}
        <div className={styles.formGroup}>
          <label htmlFor="gpsNavigation" className={styles.label}>GPS Navigation</label>
          <input 
            type="text" 
            id="gpsNavigation" 
            className={styles.input} 
            placeholder="Yes" 
          />
        </div>

        {/* Bluetooth Connectivity */}
        <div className={styles.formGroup}>
          <label htmlFor="bluetoothConnectivity" className={styles.label}>Bluetooth Connectivity</label>
          <input 
            type="text" 
            id="bluetoothConnectivity" 
            className={styles.input} 
            placeholder="Yes" 
          />
        </div>

        {/* Reverse Camera */}
        <div className={styles.formGroup}>
          <label htmlFor="reverseCamera" className={styles.label}>Reverse Camera</label>
          <input 
            type="text" 
            id="reverseCamera" 
            className={styles.input} 
            placeholder="Yes" 
          />
        </div>

        {/* Child Seat Available */}
        <div className={styles.formGroup}>
          <label htmlFor="childSeat" className={styles.label}>Child Seat Available</label>
          <select id="childSeat" className={styles.select}>
            <option>No</option>
            <option>Yes</option>
          </select>
        </div>

        {/* Additional Accessories */}
        <div className={styles.formGroup}>
          <label htmlFor="additionalAccessories" className={styles.label}>Additional Accessories</label>
          <select id="additionalAccessories" className={styles.select}>
            <option>Rooftop Carrier</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default CarConditionForm;