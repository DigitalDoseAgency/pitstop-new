// src/app/Dashboard/rentDashboard/MyListings/components/ListingsTable.js
"use client";

import styles from './ListingsTable.module.css';
import ListingRow from './ListingRow';

// Mock Data Structure (matching the image layout)
const mockListings = [
  { id: 'L001', title: 'Darlene Robertson', type: 'Rentals', views: 14, status: 'Active', leads: 3 },
  { id: 'L002', title: 'Guy Hawkins', type: 'Rentals', views: 168, status: 'Active', leads: 3 },
  { id: 'L003', title: 'Esther Howard', type: 'Rentals', views: 210, status: 'Pending', leads: 3 },
  { id: 'L004', title: 'Wade Warren', type: 'Rentals', views: 59, status: 'Pending', leads: 3 },
  { id: 'L005', title: 'Devon Lane', type: 'Rentals', views: 46, status: 'Active', leads: 3 },
  { id: 'L006', title: 'Kathryn Murphy', type: 'Rentals', views: 187, status: 'Expired', leads: 3 },
  { id: 'L007', title: 'Cameron Williamson', type: 'Rentals', views: 270, status: 'Pending', leads: 3 },
  { id: 'L008', title: 'Floyd Miles', type: 'Rentals', views: 328, status: 'Expired', leads: 3 },
];

// The ListingsTable component receives the navigation handler from page.js
export default function ListingsTable({ onViewDetails }) {
  
  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.headerTitle}>Title</th>
            <th>Type</th>
            <th>Views</th>
            <th>Status</th>
            <th>Leads</th>
            <th>Action</th>
            <th>Promote/View</th>
          </tr>
        </thead>
        <tbody>
          {mockListings.map(listing => (
            <ListingRow 
              key={listing.id}
              listing={listing}
              onViewDetails={onViewDetails} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}