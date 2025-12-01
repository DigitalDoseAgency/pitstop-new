import React from 'react';
import styles from './ListingCard.module.css';

const ListingCard = ({ listing, onRemove }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h3 className={styles.carTitle}>{listing.carTitle}</h3>
        <button 
          className={styles.removeBtn}
          onClick={() => onRemove(listing.id)}
        >
          ×
        </button>
      </div>
      
      <div className={styles.cardContent}>
        <div className={styles.detailRow}>
          <span className={styles.label}>Category:</span>
          <span className={styles.value}>{listing.category}</span>
        </div>
        
        <div className={styles.detailRow}>
          <span className={styles.label}>Registration:</span>
          <span className={styles.value}>{listing.registrationNumber}</span>
        </div>
        
        <div className={styles.detailRow}>
          <span className={styles.label}>Number Plate:</span>
          <span className={styles.value}>{listing.carNumberPlate || 'Not shown'}</span>
        </div>
        
        <div className={styles.detailRow}>
          <span className={styles.label}>Fuel Type:</span>
          <span className={styles.value}>{listing.fuelType}</span>
        </div>
        
        <div className={styles.detailRow}>
          <span className={styles.label}>Transmission:</span>
          <span className={styles.value}>{listing.transmissionType}</span>
        </div>
        
        <div className={styles.detailRow}>
          <span className={styles.label}>Seating Capacity:</span>
          <span className={styles.value}>{listing.seatingCapacity}</span>
        </div>
        
        <div className={styles.detailRow}>
          <span className={styles.label}>Color:</span>
          <span className={styles.value}>{listing.color}</span>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;