"use client";
import { create } from "zustand";

const useGarageDashboardStore = create((set) => ({
  // States
  selectedPeriod: "This Month",
  showCalendar: false,
  selectedDate: new Date(),

  // Data (static dummy data for now)
  data: {
    Today: {
      activeGarages: 4,
      impressions: 180,
      clicks: 45,
      ctr: "4.5%",
      phoneCalls: 5,
      whatsapp: 8,
      directions: 2,
    },
    "This Week": {
      activeGarages: 9,
      impressions: 850,
      clicks: 156,
      ctr: "6.0%",
      phoneCalls: 14,
      whatsapp: 19,
      directions: 7,
    },
    "This Month": {
      activeGarages: 12,
      impressions: 1345,
      clicks: 228,
      ctr: "6.5%",
      phoneCalls: 18,
      whatsapp: 24,
      directions: 11,
    },
  },

  // Actions
  setSelectedPeriod: (period) => set({ selectedPeriod: period }),
  toggleCalendar: () => set((state) => ({ showCalendar: !state.showCalendar })),
  setSelectedDate: (date) => set({ selectedDate: date, showCalendar: false }),

  // ---------------- Graph Section ----------------
  graphData: {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    datasets: [
      {
        label: "Impressions",
        data: [85, 100, 90, 120, 130, 115, 100, 125, 140, 110, 95, 105],
        borderColor: "#7A5AF8",
        backgroundColor: "rgba(122, 90, 248, 0.3)",
        fill: true,
      },
      {
        label: "Clicks Trend",
        data: [90, 95, 110, 105, 100, 120, 130, 90, 125, 100, 115, 90],
        borderColor: "#FBBF24",
        backgroundColor: "#FBBF24",
        fill: false,
      },
    ],
  },

  setGraphData: (newData) => set({ graphData: newData }),
  // ================My Garage State Managment =======================================
  // ----- Garage Data -----
  garageData: {
    name: "AutoFix Garage",
    owner: "John Doe",
    location: "Downtown, LA",
    contact: "9876543210",
    description: "Expert car repair and maintenance services.",
    services: ["Oil Change", "Brake Repair", "Wheel Alignment"],
    logo: "/images/garage-logo.png",
    gallery: ["/images/gallery1.jpg", "/images/gallery2.jpg"],
  },

  // ----- States -----
  isEditing: false,
  newService: "",
  selectedFiles: [],
  selectedGallery: [],

  // ----- Actions -----
  setGarageData: (updatedData) =>
    set((state) => ({
      garageData: { ...state.garageData, ...updatedData },
    })),

  toggleEdit: () =>
    set((state) => ({
      isEditing: !state.isEditing,
    })),

  setNewService: (service) => set({ newService: service }),

  addService: () =>
    set((state) => {
      if (!state.newService.trim()) return {};
      return {
        garageData: {
          ...state.garageData,
          services: [...state.garageData.services, state.newService],
        },
        newService: "",
      };
    }),

  removeService: (index) =>
    set((state) => ({
      garageData: {
        ...state.garageData,
        services: state.garageData.services.filter((_, i) => i !== index),
      },
    })),

  setSelectedFiles: (files) => set({ selectedFiles: files }),
  setSelectedGallery: (files) => set({ selectedGallery: files }),
}));
export default useGarageDashboardStore;
