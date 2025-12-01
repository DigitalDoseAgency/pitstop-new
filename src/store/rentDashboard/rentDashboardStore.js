import { create } from 'zustand';

export const useRentDashboardStore = create((set, get) => ({
  // Existing state
  listings: [],
  
  // Form state for Basic Details
  basicDetails: {
    carTitle: '',
    category: '',
    registrationNumber: '',
    carNumberPlate: '',
    fuelType: '',
    transmissionType: '',
    seatingCapacity: '',
    color: ''
  },
  
  // Actions
  setBasicDetails: (field, value) => set((state) => ({
    basicDetails: {
      ...state.basicDetails,
      [field]: value
    }
  })),
  
  resetBasicDetails: () => set({
    basicDetails: {
      carTitle: '',
      category: '',
      registrationNumber: '',
      carNumberPlate: '',
      fuelType: '',
      transmissionType: '',
      seatingCapacity: '',
      color: ''
    }
  }),
  
  addListing: (basicDetails) => set((state) => ({
    listings: [...state.listings, {
      id: Date.now().toString(),
      ...basicDetails,
      createdAt: new Date().toISOString()
    }]
  })),
  
  removeListing: (id) => set((state) => ({
    listings: state.listings.filter(listing => listing.id !== id)
  }))
}));