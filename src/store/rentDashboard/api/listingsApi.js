// Backend abstraction for My Listings data
const MOCK_LISTINGS = [
  { 
    id: 'L001', 
    title: '2022 Mercedes Benz G63 AMG', 
    type: 'Rentals', 
    views: 589, 
    status: 'Active', 
    leads: 147,
    createdAt: '2024-01-15'
  },
  { 
    id: 'L002', 
    title: '2020 Rolls Royce Ghost', 
    type: 'Rentals', 
    views: 168, 
    status: 'Active', 
    leads: 31,
    createdAt: '2024-02-20'
  },
  { 
    id: 'L003', 
    title: '2019 Ferrari 488 GTB', 
    type: 'Sales', 
    views: 210, 
    status: 'Pending', 
    leads: 25,
    createdAt: '2024-03-10'
  },
  { 
    id: 'L004', 
    title: '2023 Porsche 911 Turbo S', 
    type: 'Rentals', 
    views: 59, 
    status: 'Pending', 
    leads: 12,
    createdAt: '2024-01-25'
  },
  { 
    id: 'L005', 
    title: '2024 Lamborghini Urus', 
    type: 'Sales', 
    views: 46, 
    status: 'Active', 
    leads: 9,
    createdAt: '2024-04-05'
  },
  { 
    id: 'L006', 
    title: '2016 Bentley Continental GT', 
    type: 'Rentals', 
    views: 187, 
    status: 'Expired', 
    leads: 40,
    createdAt: '2023-12-15'
  },
];

const MOCK_LISTING_DETAILS = {
  'L001': {
    id: 'L001',
    title: '2022 Mercedes Benz G63 AMG',
    model: 'G63 AMG',
    year: 2022,
    price: 'AED 12,500 / month',
    status: 'Active',
    statusDate: '2024-04-25',
    daysActive: 40,
    views: 589,
    inquiries: 147,
    engagement: 59,
    bookings: 23,
    imageUrl: "https://placehold.co/400x250/1a237e/FFFFFF/png?text=Mercedes+G63+Image",
    isInspected: true,
    availableCredits: 450,
    specs: { 
      mileage: '7,000 Km', 
      fuel: 'Petrol', 
      owner: '1st Owner', 
      transmission: 'Automatic', 
      seats: '5 Seats' 
    },
    gaugeData: [
      { label: 'Energy', percent: 85, color: '#fca311', text: '45%' },
      { label: 'Range', percent: 60, text: '157K%', color: '#fca311' }, 
      { label: 'Break fluid', percent: 9, color: '#5C6BC0', text: 'Low' },
      { label: 'Tire Wear', percent: 25, color: '#fca311', text: 'OK' },
    ]
  }
};

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const listingsApi = {
  // Fetch all listings with optional filtering
  fetchListings: async (filters = {}) => {
    await delay(500); // Simulate network delay
    
    let filteredListings = [...MOCK_LISTINGS];
    
    // Apply status filter
    if (filters.status && filters.status !== 'All') {
      filteredListings = filteredListings.filter(listing => 
        listing.status.toLowerCase() === filters.status.toLowerCase()
      );
    }
    
    // Apply type filter
    if (filters.type && filters.type !== 'All') {
      filteredListings = filteredListings.filter(listing => 
        listing.type.toLowerCase() === filters.type.toLowerCase()
      );
    }
    
    // Apply search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredListings = filteredListings.filter(listing => 
        listing.title.toLowerCase().includes(searchLower)
      );
    }
    
    return {
      success: true,
      data: filteredListings,
      total: filteredListings.length
    };
  },

  // Fetch detailed listing data
  fetchListingDetails: async (listingId) => {
    await delay(300);
    
    const listing = MOCK_LISTING_DETAILS[listingId];
    if (listing) {
      return {
        success: true,
        data: listing
      };
    }
    
    return {
      success: false,
      error: 'Listing not found'
    };
  },

  // Create new listing
  createListing: async (listingData) => {
    await delay(800);
    
    const newListing = {
      id: `L${String(Math.random()).slice(2, 8)}`,
      ...listingData,
      createdAt: new Date().toISOString().split('T')[0],
      views: 0,
      leads: 0
    };
    
    MOCK_LISTINGS.unshift(newListing);
    
    return {
      success: true,
      data: newListing
    };
  },

  // Update listing status
  updateListingStatus: async (listingId, newStatus) => {
    await delay(400);
    
    const listingIndex = MOCK_LISTINGS.findIndex(l => l.id === listingId);
    if (listingIndex !== -1) {
      MOCK_LISTINGS[listingIndex].status = newStatus;
      
      // Also update details if they exist
      if (MOCK_LISTING_DETAILS[listingId]) {
        MOCK_LISTING_DETAILS[listingId].status = newStatus;
      }
      
      return {
        success: true,
        data: MOCK_LISTINGS[listingIndex]
      };
    }
    
    return {
      success: false,
      error: 'Listing not found'
    };
  },

  // Delete listing
  deleteListing: async (listingId) => {
    await delay(400);
    
    const listingIndex = MOCK_LISTINGS.findIndex(l => l.id === listingId);
    if (listingIndex !== -1) {
      const deletedListing = MOCK_LISTINGS.splice(listingIndex, 1)[0];
      return {
        success: true,
        data: deletedListing
      };
    }
    
    return {
      success: false,
      error: 'Listing not found'
    };
  },

  // Duplicate listing
  duplicateListing: async (listingId) => {
    await delay(600);
    
    const originalListing = MOCK_LISTINGS.find(l => l.id === listingId);
    if (originalListing) {
      const duplicatedListing = {
        ...originalListing,
        id: `L${String(Math.random()).slice(2, 8)}`,
        title: `${originalListing.title} (Copy)`,
        views: 0,
        leads: 0,
        status: 'Draft',
        createdAt: new Date().toISOString().split('T')[0]
      };
      
      MOCK_LISTINGS.unshift(duplicatedListing);
      
      return {
        success: true,
        data: duplicatedListing
      };
    }
    
    return {
      success: false,
      error: 'Listing not found'
    };
  }
};