import React from 'react';
import styles from '../../css/Form.module.css';

const MediaUploadForm = () => {
  return (
    <div className={styles.formContainer}>
      <div className={styles.formGrid}>
        {/* Cars Images */}
        <div className={styles.formGroup}>
          <label htmlFor="carImages" className={styles.label}>
            Cars Images Minimum 3, Multiple Angles ( Front, Rear, Interior )<span className={styles.required}>*</span>
          </label>
          <div className={styles.fileInputContainer}>
            <div className={styles.fileInputRow}>
              <input 
                type="file" 
                id="carImages" 
                className={styles.fileInput} 
                multiple 
                onChange={(e) => {
                  const fileName = e.target.files.length > 0 ? `${e.target.files.length} files selected` : 'No file chosen';
                  document.getElementById('carImagesFileName').textContent = fileName;
                }}
              />
              <label htmlFor="carImages" className={styles.fileInputLabel}>
                <span className={styles.fileInputButton}>Choose Files</span>
                <span id="carImagesFileName" className={styles.fileName}>No file chosen</span>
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

        {/* Video Tour */}
        <div className={styles.formGroup}>
          <label htmlFor="videoTour" className={styles.label}>
            Video Tour ( optional )
          </label>
          <input 
            type="text" 
            id="videoTour" 
            className={styles.input} 
            placeholder="Yes" 
          />
        </div>

        {/* Car Insurance Certificate */}
        <div className={styles.formGroup}>
          <label htmlFor="carInsurance" className={styles.label}>
            Car Insurance Certificate <span className={styles.required}>*</span>
          </label>
          <div className={styles.fileInputContainer}>
            <div className={styles.fileInputRow}>
              <input 
                type="file" 
                id="carInsurance" 
                className={styles.fileInput} 
                onChange={(e) => {
                  const fileName = e.target.files[0]?.name || 'No file chosen';
                  document.getElementById('carInsuranceFileName').textContent = fileName;
                }}
              />
              <label htmlFor="carInsurance" className={styles.fileInputLabel}>
                <span className={styles.fileInputButton}>Choose File</span>
                <span id="carInsuranceFileName" className={styles.fileName}>No file chosen</span>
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

        {/* Car RC Certificate */}
        <div className={styles.formGroup}>
          <label htmlFor="carRC" className={styles.label}>
            Car RC Certificate <span className={styles.required}>*</span>
          </label>
          <div className={styles.fileInputContainer}>
            <div className={styles.fileInputRow}>
              <input 
                type="file" 
                id="carRC" 
                className={styles.fileInput} 
                onChange={(e) => {
                  const fileName = e.target.files[0]?.name || 'No file chosen';
                  document.getElementById('carRCFileName').textContent = fileName;
                }}
              />
              <label htmlFor="carRC" className={styles.fileInputLabel}>
                <span className={styles.fileInputButton}>Choose File</span>
                <span id="carRCFileName" className={styles.fileName}>No file chosen</span>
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

        {/* Car PUC Certificate */}
        <div className={styles.formGroup}>
          <label htmlFor="carPUC" className={styles.label}>
            Car PUC Certificate <span className={styles.required}>*</span>
          </label>
          <div className={styles.fileInputContainer}>
            <div className={styles.fileInputRow}>
              <input 
                type="file" 
                id="carPUC" 
                className={styles.fileInput} 
                onChange={(e) => {
                  const fileName = e.target.files[0]?.name || 'No file chosen';
                  document.getElementById('carPUCFileName').textContent = fileName;
                }}
              />
              <label htmlFor="carPUC" className={styles.fileInputLabel}>
                <span className={styles.fileInputButton}>Choose File</span>
                <span id="carPUCFileName" className={styles.fileName}>No file chosen</span>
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

        {/* Vehicle Invoice */}
        <div className={styles.formGroup}>
          <label htmlFor="vehicleInvoice" className={styles.label}>
            Vehicle Invoice ( Optional )
          </label>
          <input 
            type="text" 
            id="vehicleInvoice" 
            className={styles.input} 
            placeholder="Free till 24 hours before" 
          />
        </div>

        {/* Fuel Policy */}
        <div className={styles.formGroup}>
          <label htmlFor="fuelPolicy" className={styles.label}>
            Fuel Policy <span className={styles.required}>*</span>
          </label>
          <input 
            type="text" 
            id="fuelPolicy" 
            className={styles.input} 
            placeholder="Full Tank to full Tank" 
          />
        </div>

        {/* Cancellation Policy */}
        <div className={styles.formGroup}>
          <label htmlFor="cancellationPolicy" className={styles.label}>
            Cancellation Policy <span className={styles.required}>*</span>
          </label>
          <input 
            type="text" 
            id="cancellationPolicy" 
            className={styles.input} 
            placeholder="Free till 24 hours before" 
          />
        </div>
      </div>
    </div>
  );
};

export default MediaUploadForm;