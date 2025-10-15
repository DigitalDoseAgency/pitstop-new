// src/app/dashboard/my-listings/RentalDetailsForm.js

import React from 'react';
import styles from '../../css/Form.module.css';

const RentalDetailsForm = () => {
  return (
    <div className={styles.formContainer}>
      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label htmlFor="dailyRentPrice" className={styles.label}>
            Daily Rent Price <span className={styles.required}>*</span>
          </label>
          <input 
            type="text" 
            id="dailyRentPrice" 
            className={styles.input} 
            placeholder="AED 2300" 
          />
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="hourlyRentPrice" className={styles.label}>
            Hourly Rent Price (Optional)
          </label>
          <input 
            type="text" 
            id="hourlyRentPrice" 
            className={styles.input} 
            placeholder="300 /hr" 
          />
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="securityDeposit" className={styles.label}>
            Security Deposit (Optional)
          </label>
          <input 
            type="text" 
            id="securityDeposit" 
            className={styles.input} 
            placeholder="AED 4000" 
          />
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="minDuration" className={styles.label}>
            Minimum Rental Duration <span className={styles.required}>*</span>
          </label>
          <select id="minDuration" className={styles.select}>
            <option>4 Hrs</option>
            <option>1 Day</option>
            <option>1 Week</option>
          </select>
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="maxDuration" className={styles.label}>
            Maximum Rental Duration (Optional)
          </label>
          <select id="maxDuration" className={styles.select}>
            <option>4 Days</option>
          </select>
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="availableDates" className={styles.label}>
            Available From to Date <span className={styles.required}>*</span>
          </label>
          <select id="availableDates" className={styles.select}>
            <option>Manual</option>
          </select>
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="pickupLocation" className={styles.label}>
            Pickup Location <span className={styles.required}>*</span>
          </label>
          <input 
            type="text" 
            id="pickupLocation" 
            className={styles.input} 
            placeholder="City / Area / Landmark" 
          />
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="dropOffLocation" className={styles.label}>
            Drop Off Location (If Different)
          </label>
          <input 
            type="text" 
            id="dropOffLocation" 
            className={styles.input} 
            placeholder="Black" 
          />
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="availabilityStatus" className={styles.label}>
            Availability Status <span className={styles.required}>*</span>
          </label>
          <select id="availabilityStatus" className={styles.select}>
            <option>Available</option>
          </select>
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="lateReturnCharges" className={styles.label}>
            Late Return Charges
          </label>
          <input 
            type="text" 
            id="lateReturnCharges" 
            className={styles.input} 
            placeholder="Per day AED 500" 
          />
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="extraKMCharges" className={styles.label}>
            Extra KM Charges
          </label>
          <input 
            type="text" 
            id="extraKMCharges" 
            className={styles.input} 
            placeholder="Per KM AED 123" 
          />
        </div>
      </div>
    </div>
  );
};

export default RentalDetailsForm;