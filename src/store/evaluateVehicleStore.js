import { create } from "zustand";
import dummyModels from "./data/dummyModels";
import UaeEmiratesSeries from '@/store/data/uaeEmiratesSeries.js'

// Step IDs
export const STEP_IDS = {
  BRAND: "brand",
  YEAR: "year",
  MODEL: "model",
  VARIANT: "variant",
  REG_STATE: "regState",
  KMS: "kmsDriven",
  LOCATION: "location",
  ESTIMATE: "estimate",
};

// Static steps config
const steps = [
  { id: STEP_IDS.BRAND, label: "Brand", subSteps: ["viewAll", "select"], showNavbar: false },
  { id: STEP_IDS.YEAR, label: "Year", showNavbar: true },
  { id: STEP_IDS.MODEL, label: "Model", showNavbar: true },
  { id: STEP_IDS.VARIANT, label: "Variant", showNavbar: true },
  { id: STEP_IDS.REG_STATE, label: "Reg. State", subSteps: ["viewAll", "select"], showNavbar: true },
  { id: STEP_IDS.KMS, label: "Kms Driven", showNavbar: true },
  { id: STEP_IDS.LOCATION, label: "Location", showNavbar: true },
  { id: STEP_IDS.ESTIMATE, label: "Estimate", showNavbar: false },
];

// ✅ Brands list
const allBrandsData = {
  cars: Object.keys(dummyModels.cars).map((brand, index) => ({
    id: index + 1,
    name: brand,
    img: `/brands/${brand.toLowerCase()}.png`,
  })),
  bikes: Object.keys(dummyModels.bikes).map((brand, index) => ({
    id: 101 + index,
    name: brand,
    img: `/brands/${brand.toLowerCase()}.png`,
  })),
};

const useEvaluateVehicleStore = create((set, get) => ({
  // ---- Navigation state
  steps,
  currentStepId: steps[0].id,
  currentSubStepIndex: 0,

  // ---- Global vehicle condition
  vehicleCondition: "normal",
  setVehicleCondition: (cond) => set({ vehicleCondition: cond }),

  // ---- Fuel & Transmission Options
  fuelTypes: {
    cars: ["Petrol", "Diesel", "CNG", "Electric"],
    bikes: ["Petrol", "Electric"],
  },
  transmissions: {
    cars: ["Manual", "Automatic"],
    bikes: ["Manual"],
  },

  // ---- Form data
  allBrands: [],
  models: [],
  popularModels: [],
  variants: [],
  selectedType: "cars",
  selectedBrand: null,
  selectedYear: null,
  selectedModel: null,
  selectedVariant: null,
  selectedFuel: null,
  selectedTransmission: null,
  regState: null,
  kmsDriven: null,
  location: null,
  finalEstimate: null,

  // ✅ UAE-specific fields
  uaeEmirates: UaeEmiratesSeries.emirates,
  selectedEmirate: null,
  emirateSeries: [],
  selectedSeries: null,

  // ---- UAE setters
  setSelectedEmirate: (emirateId) => {
    const emirates = UaeEmiratesSeries.emirates;
    const found = emirates.find((e) => e.id === emirateId);
    set({
      selectedEmirate: found || null,
      emirateSeries: found ? found.series : [],
      selectedSeries: null,
    });
  },
  setSelectedSeries: (series) => set({ selectedSeries: series, regState: series }),

  // ---- Setters (now store primitives)
  setSelectedType: (type) => set({ selectedType: type }),
  setSelectedBrand: (brand) => set({ selectedBrand: brand?.name ?? brand }),
  setSelectedYear: (year) => set({ selectedYear: year }),
  setSelectedModel: (model) => set({ selectedModel: model }),
  setSelectedVariant: (variant) => set({ selectedVariant: variant }),
  setSelectedFuel: (fuel) => set({ selectedFuel: fuel }),
  setSelectedTransmission: (t) => set({ selectedTransmission: t }),
  setRegState: (state) => set({ regState: state }),
  setKmsDriven: (kms) => set({ kmsDriven: kms }),
  setLocation: (loc) => set({ location: loc }),
  setFinalEstimate: (price) => set({ finalEstimate: price }),

  viewAllBrands: false,
  toggleViewAllBrands: () => set((s) => ({ viewAllBrands: !s.viewAllBrands })),

  // ---- Data loaders
  fetchBrands: async () => set({ allBrands: allBrandsData }),

  fetchModels: async (brand) => {
    const { selectedType } = get();
    if (!brand) return set({ models: [], popularModels: [] });

    const brandKey = brand?.name ?? brand;
    const typeData = dummyModels[selectedType];
    const matchedBrand = Object.keys(typeData).find(
      (b) => b.toLowerCase() === brandKey.toLowerCase()
    );

    const brandData = matchedBrand ? typeData[matchedBrand] : {};
    let allModels = [];

    if (selectedType === "cars") allModels = Object.keys(brandData);
    else if (selectedType === "bikes") {
      Object.values(brandData).forEach((family) => {
        allModels.push(...Object.keys(family));
      });
    }

    set({ models: allModels, popularModels: allModels.slice(0, 5) });
  },

  fetchVariants: async (model) => {
    const { selectedBrand, selectedType } = get();
    if (!selectedBrand || !model) return set({ variants: [], selectedVariant: null });

    const brandKey = selectedBrand;
    const typeData = dummyModels[selectedType];
    const matchedBrand = Object.keys(typeData).find(
      (b) => b.toLowerCase() === brandKey.toLowerCase()
    );

    const brandData = matchedBrand ? typeData[matchedBrand] : {};
    let modelVariants = [];

    if (selectedType === "cars") modelVariants = brandData[model] || [];
    else {
      for (const category of Object.values(brandData)) {
        if (category[model]) {
          modelVariants = category[model];
          break;
        }
      }
    }

    set({ variants: modelVariants, selectedVariant: null });
  },

  // ---- Navigation
  goNext: () => {
    const { steps, currentStepId, currentSubStepIndex } = get();
    const i = steps.findIndex((s) => s.id === currentStepId);
    const step = steps[i];
    if (step?.subSteps && currentSubStepIndex < step.subSteps.length - 1) {
      set({ currentSubStepIndex: currentSubStepIndex + 1 });
      return;
    }
    if (i < steps.length - 1) set({ currentStepId: steps[i + 1].id, currentSubStepIndex: 0 });
  },
  goBack: () => {
    const { steps, currentStepId, currentSubStepIndex } = get();
    const i = steps.findIndex((s) => s.id === currentStepId);
    const step = steps[i];
    if (step?.subSteps && currentSubStepIndex > 0) {
      set({ currentSubStepIndex: currentSubStepIndex - 1 });
      return;
    }
    if (i > 0) {
      const prev = steps[i - 1];
      set({
        currentStepId: prev.id,
        currentSubStepIndex: Math.max(0, (prev.subSteps?.length || 1) - 1),
      });
    }
  },
  goToStep: (id, subIndex = 0) => {
    const { steps } = get();
    if (steps.some((s) => s.id === id)) set({ currentStepId: id, currentSubStepIndex: subIndex });
  },
  goToSubStep: (stepId, subIndex) => {
    const { steps } = get();
    const step = steps.find((s) => s.id === stepId);
    if (step && step.subSteps && subIndex < step.subSteps.length) set({ currentStepId: stepId, currentSubStepIndex: subIndex });
  },

  // ---- Helpers
  isFirst: () => {
    const { steps, currentStepId, currentSubStepIndex } = get();
    const i = steps.findIndex((s) => s.id === currentStepId);
    return i === 0 && currentSubStepIndex === 0;
  },
  isLast: () => {
    const { steps, currentStepId, currentSubStepIndex } = get();
    const i = steps.findIndex((s) => s.id === currentStepId);
    const step = steps[i];
    const atLastSub = !step?.subSteps || currentSubStepIndex === step.subSteps.length - 1;
    return i === steps.length - 1 && atLastSub;
  },
  progress: () => {
    const { steps, currentStepId, currentSubStepIndex } = get();
    const total = steps.reduce((sum, s) => sum + (s.subSteps ? s.subSteps.length : 1), 0);
    let done = 0;
    for (let k = 0; k < steps.length; k++) {
      const s = steps[k];
      if (s.id === currentStepId) {
        done += s.subSteps ? currentSubStepIndex : 0;
        break;
      }
      done += s.subSteps ? s.subSteps.length : 1;
    }
    const percent = Math.round((done / total) * 100);
    return { done, total, percent };
  },

  // ---- Reset
  reset: () => set({
    currentStepId: steps[0].id,
    currentSubStepIndex: 0,
    vehicleCondition: "normal",
    allBrands: [],
    models: [],
    popularModels: [],
    variants: [],
    selectedType: "cars",
    selectedBrand: null,
    selectedYear: null,
    selectedModel: null,
    selectedVariant: null,
    selectedFuel: null,
    selectedTransmission: null,
    regState: null,
    kmsDriven: null,
    location: null,
    finalEstimate: null,
    viewAllBrands: false,
    selectedEmirate: null,
    emirateSeries: [],
    selectedSeries: null,
  }),
}));

export default useEvaluateVehicleStore;
