"use client";

import styles from './ListingsTable.module.css';
import ListingRow from '../ListingRow/ListingRow';

export default function ListingsTable({ listings, onViewDetails }) {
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
          {listings.length > 0 ? (
            listings.map(listing => (
              <ListingRow 
                key={listing.id}
                listing={listing}
                onViewDetails={onViewDetails} 
              />
            ))
          ) : (
            <tr>
              <td colSpan="7" className={styles.noData}>
                No listings found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}