import React from 'react';
import './ListingPopup.css'; // Import the external CSS file

// --- Dummy Data ---
const DUMMY_LISTINGS = [
  {
    id: '1001',
    status: 'Active',
    title: 'Used Sedan',
    image: 'https://via.placeholder.com/90x60?text=Sedan',
    views: 606,
    cv: 254,
    score: 92,
    tags: ['Premium'],
    actions: ['Edit', 'Promote', 'Delete'],
  },
  {
    id: '1002',
    status: 'Pending Approval',
    title: 'Used SUV',
    image: 'https://via.placeholder.com/90x60?text=SUV',
    views: 315,
    cv: 87,
    score: 75,
    tags: ['Sold'], // This 'Sold' is a secondary tag, not the main status
    actions: ['Edit', 'Promote', 'Delete'],
  },
  {
    id: '1003',
    status: 'Sold', // Main status is Sold
    title: 'Used Alloy Wheel',
    image: 'https://via.placeholder.com/90x60?text=Wheel',
    views: 312,
    cv: 100,
    score: 88,
    tags: ['Spotlight'],
    actions: ['Edit', 'Promote', 'Renew'],
  },
  {
    id: '1004',
    status: 'Expired',
    title: 'Accidental Hatchback',
    image: 'https://via.placeholder.com/90x60?text=Hatchback',
    views: 101,
    cv: 25,
    score: 45,
    tags: [],
    actions: ['Edit', 'Delete'],
  },
];

const ListingPopup = () => {
  // 'Active' is the default selected tab
  const [activeTab, setActiveTab] = React.useState('Active'); 
  const tabs = ['Active', 'Pending Approval', 'Draft', 'Expired/Sold', 'Archive'];

  const getStatusClass = (status) => {
    switch (status) {
      case 'Active':
        return 'status-active';
      case 'Pending Approval':
        return 'status-pending';
      case 'Sold':
        return 'status-sold-main'; // Use a distinct class for the main status 'Sold'
      case 'Expired':
        return 'status-expired';
      default:
        return 'status-default';
    }
  };

  const getTagClass = (tag) => {
      switch (tag) {
          case 'Premium':
              return 'tag-premium';
          case 'Spotlight':
              return 'tag-spotlight';
          case 'Sold':
              return 'tag-sold';
          default:
              return 'tag-default';
      }
  };

  return (
    <div className="listing-popup-container">
      {/* Header Section */}
      <div className="listing-popup-header">
        <h1>My Listings</h1>
        <div className="filter-group">
          <button className="filter-button primary-filter">Category ▾</button>
          <button className="filter-button">Type ▾</button>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="listing-popup-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Listings Body */}
      <div className="listing-popup-body">
        {DUMMY_LISTINGS.map((listing) => (
          <div key={listing.id} className="listing-card">
            
            <img src={listing.image} alt={listing.title} className="listing-image" />
            
            <div className="listing-details">
              <div className="listing-title-row">
                {/* Main Status Badge */}
                <span className={`status-badge ${getStatusClass(listing.status)}`}>
                  {listing.status === 'Pending Approval' ? 'Pending' : listing.status}
                </span>
                <span className="listing-title">{listing.title}</span>
                
                {/* Listing Score and ID */}
                <div className="listing-meta-right">
                    <span className="listing-score">Listing Score: **{listing.score}**</span>
                    <span className="listing-id">ID: **{listing.id}**</span>
                </div>
              </div>
              
              {/* Stats and Tags Row */}
              <div className="listing-stats-row">
                <span className="listing-stats">**{listing.cv}** CV | **{listing.views}** Views</span>
                
                {/* Secondary Tags (like Premium, Sold, Spotlight) */}
                {listing.tags.map((tag) => (
                    <span key={tag} className={`tag-badge ${getTagClass(tag)}`}>
                        {tag}
                    </span>
                ))}
              </div>
            </div>

            {/* Actions (Buttons) Section */}
            <div className="listing-actions">
              {listing.actions.map((action) => (
                <button 
                    key={action} 
                    className={`action-button ${action === 'Edit' || action === 'Renew' ? 'action-primary' : 'action-secondary'}`}
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListingPopup;