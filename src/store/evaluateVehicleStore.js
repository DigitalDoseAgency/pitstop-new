import { create } from "zustand";
import dummyModels from "./data/dummyModels";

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
    bikes: ["Petrol", "Electric"], // no diesel bikes
  },
  transmissions: {
    cars: ["Manual", "Automatic"],
    bikes: ["Manual"], // bikes usually manual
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

  // ---- Setters
  setSelectedType: (type) => set({ selectedType: type }),
  setSelectedBrand: (brand) => set({ selectedBrand: brand }),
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
  fetchBrands: async () => {
    set({ allBrands: allBrandsData });
  },

  // ✅ Fetch Models (cars + bikes)
  fetchModels: async (brand) => {
    const { selectedType } = get();
    if (!brand) {
      set({ models: [], popularModels: [] });
      return;
    }

    const brandKey = brand?.name ?? brand;
    const typeData = dummyModels[selectedType];
    const matchedBrand = Object.keys(typeData).find(
      (b) => b.toLowerCase() === brandKey.toLowerCase()
    );

    const brandData = matchedBrand ? typeData[matchedBrand] : {};
    let allModels = [];

    if (selectedType === "cars") {
      // cars: brand -> model -> variants[]
      allModels = Object.keys(brandData);
    } else if (selectedType === "bikes") {
      // bikes: brand -> family -> model -> variants[]
      Object.keys(brandData).forEach((family) => {
        const modelsInFamily = Object.keys(brandData[family]);
        allModels.push(...modelsInFamily);
      });
    }

    set({
      models: allModels,
      popularModels: allModels.slice(0, 5),
    });
  },

  // ✅ Fetch Variants (cars + bikes)
fetchVariants: async (model) => {
    const { selectedBrand, selectedType } = get();
    if (!selectedBrand || !model) {
        set({ variants: [], selectedVariant: null });
        return;
    }

    const brandKey = selectedBrand?.name ?? selectedBrand;
    const typeData = dummyModels[selectedType];
    const matchedBrand = Object.keys(typeData).find(
        (b) => b.toLowerCase() === brandKey.toLowerCase()
    );

    const brandData = matchedBrand ? typeData[matchedBrand] : {};

    let modelVariants = [];

    if (selectedType === "cars") {
        modelVariants = brandData[model] || [];
    } else {
        for (const category of Object.values(brandData)) {
            if (category[model]) {
                modelVariants = category[model];
                break;
            }
        }
    }
    // Return the full variant object array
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
    if (i < steps.length - 1) {
      set({ currentStepId: steps[i + 1].id, currentSubStepIndex: 0 });
    }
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
    if (steps.some((s) => s.id === id)) {
      set({ currentStepId: id, currentSubStepIndex: subIndex });
    }
  },

  goToSubStep: (stepId, subIndex) => {
    const { steps } = get();
    const step = steps.find((s) => s.id === stepId);
    if (step && step.subSteps && subIndex < step.subSteps.length) {
      set({ currentStepId: stepId, currentSubStepIndex: subIndex });
    }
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
    const atLastSub =
      !step?.subSteps || currentSubStepIndex === step.subSteps.length - 1;
    return i === steps.length - 1 && atLastSub;
  },

  progress: () => {
    const { steps, currentStepId, currentSubStepIndex } = get();
    const total = steps.reduce(
      (sum, s) => sum + (s.subSteps ? s.subSteps.length : 1),
      0
    );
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
  reset: () =>
    set({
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
    }),
}));

export default useEvaluateVehicleStore;
