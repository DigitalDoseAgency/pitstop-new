import React from 'react';

import styles from '../../css/Form.module.css';



const BasicDetailsForm = () => {

  return (

    <div className={styles.formGrid}>

      {/* Car Title */}

      <div className={styles.formGroup}>

        <label htmlFor="carTitle">Car Title <span className={styles.required}>*</span></label>

        <input type="text" id="carTitle" className={styles.input} placeholder="Toyota Innova Crysta 2023" />

      </div>



      {/* Category */}

      <div className={styles.formGroup}>

        <label htmlFor="category">Category <span className={styles.required}>*</span></label>

        <select id="category" className={styles.select}>

          <option>SUV</option>

          <option>Sedan</option>

          <option>Hatchback</option>

          <option>Luxury</option>

        </select>

      </div>



      {/* Registration number */}

      <div className={styles.formGroup}>

        <label htmlFor="registrationNumber">Registration number <span className={styles.required}>*</span></label>

        <input type="text" id="registrationNumber" className={styles.input} placeholder="487515488485" />

      </div>



      {/* Car number plate (Optional for public view) */}

      <div className={styles.formGroup}>

        <label htmlFor="carNumberPlate">Car number plate (Optional for public view)</label>

        <input type="text" id="carNumberPlate" className={styles.input} placeholder="MH 909876" />

      </div>



      {/* Fuel Type */}

      <div className={styles.formGroup}>

        <label htmlFor="fuelType">Fuel Type <span className={styles.required}>*</span></label>

        <select id="fuelType" className={styles.select}>

          <option>Diesel</option>

          <option>Petrol</option>

          <option>Electric</option>

        </select>

      </div>



      {/* Transmission Type */}

      <div className={styles.formGroup}>

        <label htmlFor="transmissionType">Transmission Type <span className={styles.required}>*</span></label>

        <select id="transmissionType" className={styles.select}>

          <option>Manual</option>

          <option>Automatic</option>

        </select>

      </div>



      {/* Seating Capacity */}

      <div className={styles.formGroup}>

        <label htmlFor="seatingCapacity">Seating Capacity <span className={styles.required}>*</span></label>

        <input type="text" id="seatingCapacity" className={styles.input} placeholder="7 Seater" />

      </div>



      {/* Color */}

      <div className={styles.formGroup}>

        <label htmlFor="color">Color</label>

        <input type="text" id="color" className={styles.input} placeholder="Black" />

      </div>

    </div>

  );

};



export default BasicDetailsForm;