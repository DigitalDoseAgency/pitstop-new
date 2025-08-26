// src/store/evaluateVehicleStore.js
import { create } from "zustand";

const useEvaluateVehicleStore = create((set, get) => ({
  // --- Step Management ---
  currentStep: "vehicleType", // vehicleType -> brand -> year -> model -> ...
  steps: ["vehicleType", "brand", "year", "model", "variant", "regState", "kmsDriven", "location"],
  goNext: () => {
    const { steps, currentStep } = get();
    const idx = steps.indexOf(currentStep);
    if (idx < steps.length - 1) {
      set({ currentStep: steps[idx + 1] });
    }
  },
  goBack: () => {
    const { steps, currentStep } = get();
    const idx = steps.indexOf(currentStep);
    if (idx > 0) {
      set({ currentStep: steps[idx - 1] });
    }
  },
  goToStep: (step) => {
    const { steps } = get();
    if (steps.includes(step)) set({ currentStep: step });
  },

  // --- Vehicle Info State ---
  vehicleType: "normal", // or "accident"
  setVehicleType: (type) => set({ vehicleType: type }),

  selectedBrand: null,
  setSelectedBrand: (brand) => set({ selectedBrand: brand }),

  allBrands: [], // list from backend
  setAllBrands: (brands) => set({ allBrands: brands }),

  // To track if "View All Brands" mode is open (UI step)
  viewAllBrands: false,
  toggleViewAllBrands: () => set((s) => ({ viewAllBrands: !s.viewAllBrands })),
}));

export default useEvaluateVehicleStore;
