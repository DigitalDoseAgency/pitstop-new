// src/app/Dashboard/rentDashboard/MyListings/components/ListingRow.js
"use client";

import styles from './ListingRow.module.css';
import { Edit, Link, Trash2, Shield, ChevronRight } from 'lucide-react';

const ListingRow = ({ listing, onViewDetails }) => {
    
    // Function to determine the status badge style based on listing status
    const getStatusStyle = (status) => {
        switch (status) {
            case 'Active': return styles.active;
            case 'Pending': return styles.pending;
            case 'Expired': return styles.expired;
            default: return styles.default;
        }
    };
    
    /**
     * Handles the click on the yellow arrow, triggering the view change in the parent.
     */
    const handleViewClick = (e) => {
        // Stop event propagation to prevent triggering any accidental parent clicks
        e.stopPropagation(); 
        // Calls the function passed from the table/page with the current listing's ID
        // This is the action that switches the view to the ListingDetails component
        onViewDetails(listing.id); 
    };

    return (
        <tr className={styles.row}>
            {/* Title Column */}
            <td className={styles.titleColumn}>{listing.title}</td>
            
            {/* Type Column (Link style) */}
            <td><a href="#" onClick={(e) => e.preventDefault()} className={styles.typeLink}>{listing.type}</a></td>
            
            {/* Views Column */}
            <td>{listing.views}</td>
            
            {/* Status Badge Column */}
            <td>
                <span className={`${styles.statusBadge} ${getStatusStyle(listing.status)}`}>
                    {listing.status}
                </span>
            </td>
            
            {/* Leads Column (Link style) */}
            <td><a href="#" onClick={(e) => e.preventDefault()} className={styles.leadsLink}>{listing.leads}</a></td>
            
            {/* Action Buttons Column */}
            <td className={styles.actionColumn}>
                <button className={styles.actionButton} title="Edit"><Edit size={16} /></button>
                <button className={styles.actionButton} title="View Link"><Link size={16} /></button>
                <button className={styles.actionButton} title="Delete"><Trash2 size={16} /></button>
            </td>
            
            {/* Promote/View Column */}
            <td className={styles.promoteColumn}>
                <Shield size={20} className={styles.shieldIcon} title="Promoted Listing" />
                
                {/* Yellow Arrow Button - THE NAVIGATION TRIGGER */}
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
