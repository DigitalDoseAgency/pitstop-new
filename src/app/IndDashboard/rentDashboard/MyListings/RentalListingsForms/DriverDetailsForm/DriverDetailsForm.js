import React from 'react';
import styles from '../../css/Form.module.css';

const DriverDetailsForm = () => {
  return (
    <div className={styles.formContainer}>
      <div className={styles.formGrid}>
        {/* Driver Name */}
        <div className={styles.formGroup}>
          <label htmlFor="driverName" className={styles.label}>
            Driver Name (Minimum 21 Years)
          </label>
          <input 
            type="text" 
            id="driverName" 
            className={styles.input} 
            placeholder="John Doe" 
          />
        </div>

        {/* Driver Mobile Number */}
        <div className={styles.formGroup}>
          <label htmlFor="driverMobile" className={styles.label}>
            Driver Mobile Number
          </label>
          <input 
            type="text" 
            id="driverMobile" 
            className={styles.input} 
            placeholder="+971 50 123 4567" 
          />
        </div>

        {/* Driver Age (Minimum 21 Years) */}
        <div className={styles.formGroup}>
          <label htmlFor="driverAge" className={styles.label}>
            Driver Age (Minimum 21 Years)
          </label>
          <input 
            type="text" 
            id="driverAge" 
            className={styles.input} 
            placeholder="25 Years" 
          />
        </div>

        {/* License Requirement */}
        <div className={styles.formGroup}>
          <label htmlFor="licenseRequirement" className={styles.label}>
            License Requirement (Valid Driving License)
          </label>
          <div className={styles.fileInputContainer}>
            <div className={styles.fileInputRow}>
              <input 
                type="file" 
                id="licenseRequirement" 
                className={styles.fileInput} 
                onChange={(e) => {
                  const fileName = e.target.files[0]?.name || 'No file chosen';
                  document.getElementById('licenseFileName').textContent = fileName;
                }}
              />
              <label htmlFor="licenseRequirement" className={styles.fileInputLabel}>
                <span className={styles.fileInputButton}>Choose File</span>
                <span id="licenseFileName" className={styles.fileName}>No file chosen</span>
              </label>
            </div>
            <button type="button" className={styles.uploadButton}>
              <svg xmlns="http://www.w3.org/2000/svg" className={styles.uploadIcon} viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverDetailsForm;