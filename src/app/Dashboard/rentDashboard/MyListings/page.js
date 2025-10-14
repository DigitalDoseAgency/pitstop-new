// src/app/dashboard/my-listings/page.js



'use client';



import React, { useState } from 'react';

import BasicDetailsForm from '../MyListings/RentalListingsForms/BasicDetailsForm/BasicDetailsForm';

import RentalDetailsForm from '../MyListings/RentalListingsForms/RentalDetailsForm/RentalDetailsForm';

import CarConditionForm from '../MyListings/RentalListingsForms/CarConditionForm/CarConditionForm';

import DriverDetailsForm from '../MyListings/RentalListingsForms/DriverDetailsForm/DriverDetailsForm';

import MediaUploadForm from '../MyListings/RentalListingsForms/MediaUploadForm/MediaUploadForm';

import styles from './page.module.css';



const sections = [

  { id: 'select', title: 'Select your Listings', component: 'div' },

  { id: 'basic', title: 'Basic Details', component: BasicDetailsForm },

  { id: 'rental', title: 'Rental Details', component: RentalDetailsForm },

  { id: 'condition', title: 'Car Condition & Features', component: CarConditionForm },

  { id: 'driver', title: 'Driver Details', component: DriverDetailsForm },

  { id: 'media', title: 'Car Documents', component: MediaUploadForm },

  { id: 'select_final', title: 'Select your Listings', component: 'div' },

];



export default function MyListingsPage() {

  const [openSection, setOpenSection] = useState(null);



  const toggleSection = (id) => {

    setOpenSection(openSection === id ? null : id);

  };



  return (

    <div className={styles.container}>

      <div className={styles.header}>

        <h1 className={styles.title}>New Listings</h1>

        <button className={styles.addButton}>Add New Listing</button>

      </div>



      <div className={styles.gridContainer}>

        <div className={styles.formCard}>

          {sections.map((section) => {

            const SectionComponent = section.component;

            const isOpen = openSection === section.id;

            return (

              <div key={section.id} className={styles.sectionItem}>

                <div className={styles.sectionHeader} onClick={() => toggleSection(section.id)}>

                  <h2 className={styles.sectionTitle}>{section.title}</h2>

                  <span className={styles.sectionIcon}>

                    {isOpen ? '▲' : '▼'}

                  </span>

                </div>

                {isOpen && (

                  <div className={styles.sectionContent}>

                    {SectionComponent !== 'div' ? <SectionComponent /> : null}

                  </div>

                )}

              </div>

            );

          })}

        </div>



        <div className={styles.previewContainer}>

          <div className={styles.previewCard}>

            <div className={styles.previewPlaceholder}></div>

          </div>

        </div>

      </div>

    </div>

  );


}

// ... rest of the file content (which you should remove from this file
// and place in their respective component files)








// "use client";

// import { useState, useEffect, useRef } from 'react';
// import styles from './MyListingsDashboard.module.css';
// import { ChevronDown, Plus, Filter } from 'lucide-react';
// import ListingsTable from './RentalListingsTable/ListingsTable/ListingsTable';
// import ListingDetails from './RentalListingsTable/ListingDetails/ListingDetails';
// import { useListingsStore } from '../../../../store/rentDashboard/creditsStore';

// // Status options with counts (you can get these from your API)
// const statusOptions = [
//   { value: 'All', label: 'All Status', count: 8, color: '#667eea' },
//   { value: 'Active', label: 'Active', count: 3, color: '#48bb78' },
//   { value: 'Pending', label: 'Pending', count: 2, color: '#ed8936' },
//   { value: 'Expired', label: 'Expired', count: 2, color: '#e53e3e' },
//   { value: 'Draft', label: 'Draft', count: 1, color: '#a0aec0' }
// ];

// // Modal component (keep your existing modal code)
// const AddListingModal = ({ isOpen, onClose, onSubmit }) => {
//   // ... your existing modal code
// };

// export default function MyListingsPage() {
//   const {
//     listings,
//     currentListing,
//     loading,
//     error,
//     filters,
//     view,
//     setFilters,
//     setView,
//     createListing,
//     fetchListings,
//     clearError
//   } = useListingsStore();

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   const handleStatusFilter = (status) => {
//     setFilters({ status });
//     setIsDropdownOpen(false);
//   };

//   const handleViewListingDetails = (listingId) => {
//     setView('details', listingId);
//   };

//   const handleCloseDetails = () => {
//     setView('table');
//   };

//   const handleAddNewListing = () => {
//     setIsModalOpen(true);
//   };

//   const handleCreateListing = async (listingData) => {
//     const result = await createListing(listingData);
//     if (result.success) {
//       console.log('Listing created successfully');
//     }
//   };

//   // Get current status label and count
//   const currentStatus = statusOptions.find(option => option.value === filters.status) || statusOptions[0];

//   return (
//     <div className={styles.mainContent}>
//       {/* Error Banner */}
//       {error && (
//         <div className={styles.errorBanner}>
//           {error}
//           <button onClick={clearError}>×</button>
//         </div>
//       )}

//       {/* Loading Overlay */}
//       {loading && (
//         <div className={styles.loadingOverlay}>
//           <div className={styles.spinner}>Loading...</div>
//         </div>
//       )}

//       {/* Header */}
//       <div className={styles.headerRow}>
//         <div className={styles.titleContainer}>
//           <h1 className={styles.title}>
//             {view === 'details' && currentListing ? currentListing.title : 'My Listings'}
//           </h1>
          
//           {/* Enhanced Status Dropdown - Only show in table view */}
//           {/* Enhanced Status Dropdown - Only show in table view */}
// {view === 'table' && (
//   <div 
//     className={`${styles.statusDropdownContainer} ${isDropdownOpen ? styles.open : ''}`}
//     ref={dropdownRef}
//   >
//     <div 
//       className={styles.statusDropdown}
//       onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//     >
//       <span className={styles.dropdownText}>
//         {currentStatus.label}
//       </span>
//       <ChevronDown size={16} className={styles.dropdownIcon} />
//     </div>
    
//     {isDropdownOpen && (
//       <div className={styles.dropdownMenu}>
//         {statusOptions.map(option => (
//           <div
//             key={option.value}
//             className={`${styles.dropdownItem} ${
//               filters.status === option.value ? styles.active : ''
//             }`}
//             onClick={() => handleStatusFilter(option.value)}
//           >
//             {option.label}
//           </div>
//         ))}
//       </div>
//     )}
//   </div>
// )}
//         </div>
        
//         {/* Add New Listing Button - Only show in table view */}
//         {view === 'table' && (
//           <button 
//             className={styles.addNewButton}
//             onClick={handleAddNewListing}
//             disabled={loading}
//           >
//             <Plus size={20} />
//             <span>Add New Listing</span>
//           </button>
//         )}
//       </div>

//       {/* Content */}
//       <div className={styles.contentWrapper}>
//         {view === 'details' ? (
//           <ListingDetails 
//             details={currentListing} 
//             onClose={handleCloseDetails} 
//           />
//         ) : (
//           <ListingsTable 
//             listings={listings}
//             onViewDetails={handleViewListingDetails} 
//           />
//         )}
//       </div>

//       {/* Add Listing Modal */}
//       <AddListingModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         onSubmit={handleCreateListing}
//       />
//     </div>
//   );
// }