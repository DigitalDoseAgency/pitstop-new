// // src/app/dashboard/my-listings/page.js

// 'use client';

// import React, { useState } from 'react';
// import BasicDetailsForm from './BasicDetailsForm';
// import RentalDetailsForm from './RentalDetailsForm';
// import CarConditionForm from './CarConditionForm';
// import DriverDetailsForm from './DriverDetailsForm';
// import MediaUploadForm from './MediaUploadForm';
// import styles from './page.module.css';

// const sections = [
//   { id: 'select', title: 'Select your Listings', component: 'div' },
//   { id: 'basic', title: 'Basic Details', component: BasicDetailsForm },
//   { id: 'rental', title: 'Rental Details', component: RentalDetailsForm },
//   { id: 'condition', title: 'Car Condition & Features', component: CarConditionForm },
//   { id: 'driver', title: 'Driver Details', component: DriverDetailsForm },
//   { id: 'media', title: 'Car Documents', component: MediaUploadForm },
//   { id: 'select_final', title: 'Select your Listings', component: 'div' },
// ];

// export default function MyListingsPage() {
//   const [openSection, setOpenSection] = useState(null);

//   const toggleSection = (id) => {
//     setOpenSection(openSection === id ? null : id);
//   };

//   return (
//     <div className={styles.container}>
//       <div className={styles.header}>
//         <h1 className={styles.title}>New Listings</h1>
//         <button className={styles.addButton}>Add New Listing</button>
//       </div>

//       <div className={styles.gridContainer}>
//         <div className={styles.formCard}>
//           {sections.map((section) => {
//             const SectionComponent = section.component;
//             const isOpen = openSection === section.id;
//             return (
//               <div key={section.id} className={styles.sectionItem}>
//                 <div className={styles.sectionHeader} onClick={() => toggleSection(section.id)}>
//                   <h2 className={styles.sectionTitle}>{section.title}</h2>
//                   <span className={styles.sectionIcon}>
//                     {isOpen ? '▲' : '▼'}
//                   </span>
//                 </div>
//                 {isOpen && (
//                   <div className={styles.sectionContent}>
//                     {SectionComponent !== 'div' ? <SectionComponent /> : null}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>

//         <div className={styles.previewContainer}>
//           <div className={styles.previewCard}>
//             <div className={styles.previewPlaceholder}></div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }









// src/app/Dashboard/rentDashboard/MyListings/page.js
"use client";

import { useState } from 'react';
import styles from './MyListingsDashboard.module.css';
import { ChevronDown, Plus } from 'lucide-react'; 
import ListingsTable from './components/ListingsTable';
import ListingDetails from './components/ListingDetails';

// --- MOCK DATA for the Detail View ---
// This simulates the data fetch that would happen when a user clicks the arrow on a specific listing.
const MOCK_LISTING_DETAILS = {
  id: 'L001', 
  title: '2022 Mercedes Benz', 
  status: 'Active',
  statusDate: '20/04/25',
  daysActive: 40,
  views: 589,
  inquiries: 147,
  engagement: 59,
  bookings: 23,
  specs: { 
    mileage: '7,000 Km', 
    fuel: 'Petrol', 
    owner: '1st Owner', 
    transmission: 'Automatic', 
    seats: '5 Seats' 
  },
  gaugeData: [
    { label: 'Energy', percent: 45, color: '#fca311' },
    // Custom text shows that gauges can display non-percentage values
    { label: 'Range', percent: 80, text: '157K%', color: '#fca311' }, 
    { label: 'Break fluid', percent: 9, color: '#5C6BC0' },
    { label: 'Tire Wear', percent: 25, color: '#fca311' },
  ]
};

export default function MyListingsPage() {
  // State to track which listing is selected. 
  // If null, the List View is rendered. If set, the Detail View is rendered.
  const [selectedListingId, setSelectedListingId] = useState(null);
  
  // State to hold the details data for the selected listing
  const [listingDetails, setListingDetails] = useState(MOCK_LISTING_DETAILS);

  /**
   * Handler called when the yellow arrow button is clicked in ListingRow.js.
   * This function performs the view switch.
   * @param {string} listingId - The ID of the listing to display details for.
   */
  const handleViewListingDetails = (listingId) => {
    console.log(`Switching to details view for Listing ID: ${listingId}`);
    
    // In a real application, you would fetch data here:
    // fetchListingDetails(listingId).then(data => setListingDetails(data));
    
    // Using mock data for demonstration:
    setListingDetails(MOCK_LISTING_DETAILS); 
    setSelectedListingId(listingId); // Switches the component being rendered
  };
  
  /**
   * Handler to switch back to the List View (called by the 'X' button in ListingDetails.js).
   */
  const handleCloseDetails = () => {
    setSelectedListingId(null);
  };

  const handleAddNewListing = () => {
    console.log("Navigating to Add New Listing form...");
    // Future: Implement router push or modal open
  };

  return (
    <div className={styles.mainContent}>
      
      {/* --- Header: Title, Dropdown, and Button (Conditional based on view) --- */}
      <div className={styles.headerRow}>
        <div className={styles.titleContainer}>
          <h1 className={styles.title}>
            {/* Display the listing title in detail view, or 'My Listings' in list view */}
            {selectedListingId ? listingDetails.title : 'My Listings'}
          </h1>
          {/* Status Dropdown visible only in List View */}
          {!selectedListingId && (
            <div className={styles.statusDropdown}>
              <span className={styles.dropdownText}>Status</span>
              <ChevronDown size={16} className={styles.dropdownIcon} />
            </div>
          )}
        </div>
        
        {/* Add New Listing Button visible only in List View */}
        {!selectedListingId && (
          <button 
            className={styles.addNewButton}
            onClick={handleAddNewListing}
          >
            <Plus size={20} />
            <span>Add New Listing</span>
          </button>
        )}
      </div>

      {/* --- Conditional Rendering of Content --- */}
      <div className={styles.contentWrapper}>
        {selectedListingId ? (
          /* Render Listing Details if a listing ID is selected */
          <ListingDetails 
            details={listingDetails} 
            onClose={handleCloseDetails} 
          />
        ) : (
          /* Render Listings Table if no listing ID is selected (default view) */
          <ListingsTable 
            onViewDetails={handleViewListingDetails} 
          />
        )}
      </div>
    </div>
  );
}
