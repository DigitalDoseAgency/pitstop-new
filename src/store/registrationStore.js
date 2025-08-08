// src/store/registrationStore.js
import { create } from "zustand";

/**
 * Default shapes for each registration type
 * (fill/extend fields as per your exact form inputs).
 */
const DEFAULT_FORM = {
  individual: {
    // Step 1
    name: "",
    email: "",
    password: "",
    mobile: "",
    otp: "",
    // Step 2
    services: [], // array of selected services
    // Step 3
    preferredLocation: "",
    profilePicture: null, // file or URL
    vehicleMake: "",
    termsAccepted: false,
  },

  business: {
    // Step 1
    businessName: "",
    contactPerson: "",
    mobileNumber: "",
    email: "",
    password: "",
    otp: "",
    // Step 2
    services: [], // selected services
    // Step 3 (compliance)
    tradeLicense: null,
    companyLogo: null,
    gstNumber: "",
    termsAccepted: false,
    // Step 4 (details)
    address: "",
    operatingHours: "",
    servicesOffered: [], // text or array
    contactNumber: "",
    garagePhotos: [], // array of files/URLs
    vehicleTypes: [], // types of vehicles they repair/sell
  },

  towPartner: {
    // Step 1
    businessName: "",
    vehicleTypes: [], // types of vehicles they can tow
    mobileNumber: "",
    email: "",
    otp: "",
    password: "",
    // Step 2 - truck & docs
    plateNumber: "",
    truckMake: "",
    licenseDocument: null,
    insuranceDocument: null,
    // Step 3 - location
    autoLocation: null, // { lat, lng } or string
    pickUpEmirates: "",
    radius: "",
    termsAccepted: false,
  },
};

const useRegistrationStore = create((set, get) => ({
  // meta
  registrationType: null, // 'individual' | 'business' | 'towPartner' 
  currentStep: 1,
  totalSteps: 1,

  // steps configuration (controls how many steps each flow has and labels if needed)
  stepsConfig: {
    individual: ["Information", "Services Offered", "Personal Information", "Finish"],
    business: ["Business Information", "Services Offered", "Compliance Documents", "Add Business Info", "Finish"],
    towPartner: ["Information", "Upload Documents", "Services Offer", "Finish"],
  },

  // stored data for each flow (only saved step data - RHF handles input state)
  formData: { ...DEFAULT_FORM },

  /* ---------- Actions ---------- */

  // set the registration type (and totalSteps based on stepsConfig)
  setRegistrationType: (type) => {
    const steps = get().stepsConfig[type] || [];
    set({
      registrationType: type,
      currentStep: 1,
      totalSteps: steps.length,
    });
  },

  // navigation
  setCurrentStep: (step) =>
    set((state) => ({
      currentStep: Math.max(1, Math.min(step, state.totalSteps)),
    })),

  nextStep: () =>
    set((state) => ({ currentStep: Math.min(state.currentStep + 1, state.totalSteps) })),

  prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),

  // Save data for a type (called when a RHF step submits)
  // Example: saveStepData('individual', { name: 'Saurabh' })
  saveStepData: (type, data) =>
    set((state) => ({
      formData: {
        ...state.formData,
        [type]: {
          ...state.formData[type],
          ...data,
        },
      },
    })),

  // Read-only getter for a type's data
  getFormData: (type) => {
    const f = get().formData;
    return f[type] || {};
  },

  // Reset everything (used after success or when user restarts)
  resetRegistration: () =>
    set({
      registrationType: null,
      currentStep: 1,
      totalSteps: 1,
      formData: { ...DEFAULT_FORM },
    }),

  /**
   * submitRegistration:
   * - default: posts to /api/register/{type}
   * - optional: pass { fetchFn } to use a custom fetch function
   *
   * Usage:
   *  await submitRegistration(); // uses default fetch
   *  await submitRegistration({ fetchFn: (payload)=>myApi(payload) })
   */
  submitRegistration: async ({ fetchFn = null, url = null } = {}) => {
    const type = get().registrationType;
    if (!type) throw new Error("registrationType not set");

    const payload = get().formData[type];

    if (fetchFn && typeof fetchFn === "function") {
      return fetchFn(payload);
    }

    // default fetch
    const endpoint = url || `/api/register/${type}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || "Registration failed");
    }
    return res.json();
  },
}));

export default useRegistrationStore;
