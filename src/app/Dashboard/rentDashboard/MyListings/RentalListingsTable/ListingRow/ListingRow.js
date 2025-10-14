"use client";

import styles from './ListingRow.module.css';
import { Edit, Link, Trash2, Shield, ChevronRight } from 'lucide-react';
import { useListingsStore } from '../../../../../../store/rentDashboard/creditsStore';

const ListingRow = ({ listing, onViewDetails }) => {
  const { deleteListing, duplicateListing, updateListingStatus } = useListingsStore();

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Active': return styles.active;
      case 'Pending': return styles.pending;
      case 'Expired': return styles.expired;
      case 'Draft': return styles.draft;
      default: return styles.default;
    }
  };

  const handleViewClick = (e) => {
    e.stopPropagation();
    onViewDetails(listing.id);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    console.log('Edit listing:', listing.id);
  };

  const handleDuplicate = async (e) => {
    e.stopPropagation();
    await duplicateListing(listing.id);
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this listing?')) {
      await deleteListing(listing.id);
    }
  };

  return (
    <tr className={styles.row}>
      <td className={styles.titleColumn}>{listing.title}</td>
      
      <td>
        <a href="#" onClick={(e) => e.preventDefault()} className={styles.typeLink}>
          {listing.type}
        </a>
      </td>
      
      <td>{listing.views}</td>
      
      <td>
        <span className={`${styles.statusBadge} ${getStatusStyle(listing.status)}`}>
          {listing.status}
        </span>
      </td>
      
      <td>
        <a href="#" onClick={(e) => e.preventDefault()} className={styles.leadsLink}>
          {listing.leads}
        </a>
      </td>
      
      {/* Action Buttons Column - Visible as before */}
      <td className={styles.actionColumn}>
        <button 
          className={styles.actionButton} 
          title="Edit"
          onClick={handleEdit}
        >
          <Edit size={16} />
        </button>
        <button 
          className={styles.actionButton} 
          title="Duplicate"
          onClick={handleDuplicate}
        >
          <Link size={16} />
        </button>
        <button 
          className={styles.actionButton} 
          title="Delete"
          onClick={handleDelete}
        >
          <Trash2 size={16} />
        </button>
      </td>
      
      <td className={styles.promoteColumn}>
        <Shield size={20} className={styles.shieldIcon} title="Promoted Listing" />
        
        <button 
          className={styles.viewArrowButton} 
          onClick={handleViewClick}
          title="View Details"
        >
          <ChevronRight size={20} />
        </button>
      </td>
    </tr>
  );
};

export default ListingRow;