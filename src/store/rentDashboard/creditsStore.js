import { create } from 'zustand';
import { creditsApi } from './api/creditsApi';
import { fetchReportDataApi } from './api/dashboardApi';
import { TIME_PERIODS } from '../rentDashboard/utils/constants';
import { listingsApi } from './api/listingsApi';


export const useCreditsStore = create((set, get) => ({
  // State
  timeRange: 'monthly',
  creditStats: [],
  chartData: [],
  promotionData: [],
  transactions: [],
  dateRange: '',
  loading: false,
  error: null,

  // Actions
  setTimeRange: async (timeRange) => {
    set({ timeRange, loading: true, error: null });
    
    try {
      // Fetch all data for the new time range
      const [statsResponse, chartResponse, promotionResponse, transactionsResponse] = await Promise.all([
        creditsApi.fetchCreditStats(timeRange),
        creditsApi.fetchChartData(timeRange),
        creditsApi.fetchPromotionData(timeRange),
        creditsApi.fetchTransactions(timeRange)
      ]);

      set({
        creditStats: statsResponse.data,
        chartData: chartResponse.data,
        promotionData: promotionResponse.data,
        transactions: transactionsResponse.data,
        dateRange: chartResponse.dateRange,
        loading: false
      });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  // Initialize with default data
  initializeData: async () => {
    const { timeRange } = get();
    get().setTimeRange(timeRange);
  },

  // Transaction actions
  deleteTransaction: async (transactionId) => {
    set({ loading: true });
    
    try {
      const response = await creditsApi.deleteTransaction(transactionId);
      
      if (response.success) {
        // Remove transaction from local state
        const { transactions } = get();
        const updatedTransactions = transactions.filter(t => t.transactionId !== transactionId);
        set({ transactions: updatedTransactions, loading: false });
        
        // Refresh stats to reflect changes
        get().refreshStats();
      }
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  updateTransaction: async (transactionId, updates) => {
    set({ loading: true });
    
    try {
      const response = await creditsApi.updateTransaction(transactionId, updates);
      
      if (response.success) {
        // Update transaction in local state
        const { transactions } = get();
        const updatedTransactions = transactions.map(t => 
          t.transactionId === transactionId ? { ...t, ...updates } : t
        );
        set({ transactions: updatedTransactions, loading: false });
        
        // Refresh stats to reflect changes
        get().refreshStats();
      }
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  refreshStats: async () => {
    const { timeRange } = get();
    try {
      const statsResponse = await creditsApi.fetchCreditStats(timeRange);
      set({ creditStats: statsResponse.data });
    } catch (error) {
      set({ error: error.message });
    }
  }
}));


const initialDataState = {
    // Initialize all data structures to prevent component errors on first render
    topStatsData: [],
    financialData: [],
    bookingStatusData: [],
    totalBookingsLine: [],
    earningsTableData: [],
    inquiryVsConfirmedBar: [],
    quickStats: [],
    ratingsSummary: { average: 0, totalReviews: 0 },
    ratingsBreakdown: [],
    utilizationData: [],
    recentReviews: [],
};

// Define the store
export const useReportStore = create((set, get) => ({
    // State
    currentPeriod: TIME_PERIODS[0], // Initialize with 'Monthly'
    reportData: initialDataState,
    isLoading: false,
    error: null,

    // Actions
    
    /**
     * Sets the new time period and triggers a data fetch.
     * @param {string} newPeriod - The new period (e.g., 'Monthly', 'Quarterly').
     */
    setPeriod: (newPeriod) => {
        // Prevent re-fetching if the period is already selected
        if (get().currentPeriod === newPeriod) return;
        
        set({ currentPeriod: newPeriod });
        get().fetchReportData(newPeriod);
    },

    /**
     * Fetches report data using the mock API and updates state.
     * @param {string} period - The period to fetch data for.
     */
    fetchReportData: async (period) => {
        set({ isLoading: true, error: null });
        try {
            const data = await fetchReportDataApi(period);
            // This is the structure the components will consume.
            set({ reportData: data, isLoading: false }); 
        } catch (error) {
            console.error("Error fetching report data:", error);
            set({ error: 'Failed to load dashboard data.', isLoading: false });
        }
    },
}));

// Initialize data fetch when the store is created.
// This ensures data is loaded immediately for the default 'Monthly' period.
useReportStore.getState().fetchReportData(useReportStore.getState().currentPeriod);



export const useListingsStore = create((set, get) => ({
  // State
  listings: [],
  currentListing: null,
  loading: false,
  error: null,
  filters: {
    status: 'All',
    type: 'All',
    search: ''
  },
  view: 'table', // 'table' or 'details'

  // Actions
  setFilters: (newFilters) => {
    set(state => ({
      filters: { ...state.filters, ...newFilters }
    }));
    get().fetchListings();
  },

  setView: (view, listingId = null) => {
    set({ view });
    if (view === 'details' && listingId) {
      get().fetchListingDetails(listingId);
    }
  },

  fetchListings: async () => {
    set({ loading: true, error: null });
    
    try {
      const { filters } = get();
      const response = await listingsApi.fetchListings(filters);
      
      if (response.success) {
        set({ 
          listings: response.data,
          loading: false 
        });
      } else {
        set({ 
          error: response.error || 'Failed to fetch listings',
          loading: false 
        });
      }
    } catch (error) {
      set({ 
        error: 'Network error: Failed to fetch listings',
        loading: false 
      });
    }
  },

  fetchListingDetails: async (listingId) => {
    set({ loading: true, error: null });
    
    try {
      const response = await listingsApi.fetchListingDetails(listingId);
      
      if (response.success) {
        set({ 
          currentListing: response.data,
          loading: false 
        });
      } else {
        set({ 
          error: response.error || 'Failed to fetch listing details',
          loading: false 
        });
      }
    } catch (error) {
      set({ 
        error: 'Network error: Failed to fetch listing details',
        loading: false 
      });
    }
  },

  createListing: async (listingData) => {
    set({ loading: true, error: null });
    
    try {
      const response = await listingsApi.createListing(listingData);
      
      if (response.success) {
        // Refresh the listings to include the new one
        await get().fetchListings();
        return { success: true, data: response.data };
      } else {
        set({ error: response.error, loading: false });
        return { success: false, error: response.error };
      }
    } catch (error) {
      set({ 
        error: 'Network error: Failed to create listing',
        loading: false 
      });
      return { success: false, error: 'Network error' };
    }
  },

  updateListingStatus: async (listingId, newStatus) => {
    set({ loading: true, error: null });
    
    try {
      const response = await listingsApi.updateListingStatus(listingId, newStatus);
      
      if (response.success) {
        // Update local state optimistically
        const { listings, currentListing } = get();
        
        const updatedListings = listings.map(listing =>
          listing.id === listingId ? { ...listing, status: newStatus } : listing
        );
        
        let updatedCurrentListing = currentListing;
        if (currentListing && currentListing.id === listingId) {
          updatedCurrentListing = { ...currentListing, status: newStatus };
        }
        
        set({ 
          listings: updatedListings,
          currentListing: updatedCurrentListing,
          loading: false 
        });
        
        return { success: true };
      } else {
        set({ error: response.error, loading: false });
        return { success: false, error: response.error };
      }
    } catch (error) {
      set({ 
        error: 'Network error: Failed to update listing status',
        loading: false 
      });
      return { success: false, error: 'Network error' };
    }
  },

  deleteListing: async (listingId) => {
    set({ loading: true, error: null });
    
    try {
      const response = await listingsApi.deleteListing(listingId);
      
      if (response.success) {
        // Remove from local state
        const { listings, currentListing } = get();
        
        const updatedListings = listings.filter(listing => listing.id !== listingId);
        
        let updatedCurrentListing = currentListing;
        if (currentListing && currentListing.id === listingId) {
          updatedCurrentListing = null;
          set({ view: 'table' });
        }
        
        set({ 
          listings: updatedListings,
          currentListing: updatedCurrentListing,
          loading: false 
        });
        
        return { success: true };
      } else {
        set({ error: response.error, loading: false });
        return { success: false, error: response.error };
      }
    } catch (error) {
      set({ 
        error: 'Network error: Failed to delete listing',
        loading: false 
      });
      return { success: false, error: 'Network error' };
    }
  },

  duplicateListing: async (listingId) => {
    set({ loading: true, error: null });
    
    try {
      const response = await listingsApi.duplicateListing(listingId);
      
      if (response.success) {
        // Refresh listings to include the duplicated one
        await get().fetchListings();
        return { success: true, data: response.data };
      } else {
        set({ error: response.error, loading: false });
        return { success: false, error: response.error };
      }
    } catch (error) {
      set({ 
        error: 'Network error: Failed to duplicate listing',
        loading: false 
      });
      return { success: false, error: 'Network error' };
    }
  },

  // Clear errors
  clearError: () => set({ error: null })
}));

// Initialize store with data
useListingsStore.getState().fetchListings();



import { fetchDashboardData, acceptBookingApi, declineBookingApi } from './api/dashboardApi';

export const useRentDashboardStore = create((set, get) => ({
  // State
  activeTimeFilter: 'This Month',
  isLoading: false,
  error: null,
  
  // Data
  earnings: { lifetime: 'AED 0', currentPeriod: 'AED 0', comparison: '+0%' },
  recentBookings: [],
  pendingBookings: [],
  statsCards: [],
  qualityMetrics: [],
  reminders: [],
  calendarBookedDays: [],
  
  // Actions
  setActiveTimeFilter: async (period) => {
    set({ activeTimeFilter: period, isLoading: true, error: null });
    
    try {
      const data = await fetchDashboardData(period);
      set({
        ...data,
        isLoading: false,
      });
    } catch (error) {
      set({ 
        error: 'Failed to fetch dashboard data', 
        isLoading: false 
      });
    }
  },
  
  fetchDashboardData: async (period = null) => {
    const filter = period || get().activeTimeFilter;
    set({ isLoading: true, error: null });
    
    try {
      const data = await fetchDashboardData(filter);
      set({
        ...data,
        isLoading: false,
      });
    } catch (error) {
      set({ 
        error: 'Failed to fetch dashboard data', 
        isLoading: false 
      });
    }
  },
  
  acceptPendingBooking: async (bookingId) => {
    try {
      await acceptBookingApi(bookingId);
      set(state => ({
        pendingBookings: state.pendingBookings.filter(booking => booking.id !== bookingId)
      }));
    } catch (error) {
      set({ error: 'Failed to accept booking' });
    }
  },
  
  declinePendingBooking: async (bookingId) => {
    try {
      await declineBookingApi(bookingId);
      set(state => ({
        pendingBookings: state.pendingBookings.filter(booking => booking.id !== bookingId)
      }));
    } catch (error) {
      set({ error: 'Failed to decline booking' });
    }
  },
  
  initializeDashboard: () => {
    get().fetchDashboardData('This Month');
  }
}));





// //my listings form 
// // src/store/rentDashboardStore.js


// // Initial state structure for a *single* new listing form
// const initialListingData = {
//     // Basic Details
//     carTitle: '',
//     category: 'SUV',
//     registrationNumber: '',
//     carNumberPlate: '',
//     fuelType: 'Diesel',
//     transmissionType: 'Manual',
//     seatingCapacity: '',
//     color: '',
    
//     // Rental Details
//     dailyRentPrice: '',
//     hourlyRentPrice: '',
//     securityDeposit: '',
//     minDuration: '4 Hrs',
//     maxDuration: '4 Days',
//     availableDates: 'Manual',
//     pickupLocation: '',
//     dropOffLocation: '',
//     availabilityStatus: 'Available',
//     lateReturnCharges: '',
//     extraKMCharges: '',

//     // Car Condition
//     mileage: '',
//     airConditioning: 'Yes',
//     music: '',
//     gpsNavigation: '',
//     bluetoothConnectivity: '',
//     reverseCamera: '',
//     childSeat: 'No',
//     additionalAccessories: 'Rooftop Carrier',

//     // Driver Details
//     driverName: '',
//     driverMobile: '',
//     driverAge: '',
//     licenseRequirement: null, // To hold the File object or file name

//     // Media Upload
//     carImages: [], // To hold array of File objects or file names
//     videoTour: '',
//     carInsurance: null,
//     carRC: null,
//     carPUC: null,
//     vehicleInvoice: '',
//     fuelPolicy: '',
//     cancellationPolicy: '',
// };

// export const useRentDashboardStore = create((set) => ({
//     // State for the form currently being filled
//     listingForm: initialListingData,
    
//     // State for all successfully added listings (simulating a database)
//     submittedListings: [],

//     /**
//      * Updates a specific field in the new listing form state.
//      * @param {string} name - The name of the form field.
//      * @param {*} value - The new value for the form field.
//      */
//     updateListingForm: (name, value) => set((state) => ({
//         listingForm: {
//             ...state.listingForm,
//             [name]: value,
//         },
//     })),

//     /**
//      * Adds the current listingForm data to submittedListings and resets the form.
//      */
//     submitNewListing: () => set((state) => {
//         // Create a new listing object with a unique ID and current date
//         const newListing = {
//             id: Date.now(), 
//             ...state.listingForm,
//             // In a real app, file objects would be processed (uploaded to a server) here.
//         };

//         return {
//             submittedListings: [...state.submittedListings, newListing],
//             listingForm: initialListingData, // Reset the form
//         };
//     }),
// }));