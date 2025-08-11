// src/store/registrationStore.js
import { create } from "zustand";

/**
 * Default shapes for each registration type
 */
const DEFAULT_FORM = {
  individual: {
    // Step 1
    name: "",
    email: "",
    password: "",
    mobile: "",
    otp: "",
    otpVerified: false,
    // Step 2
    services: [],
    // Step 3
    preferredLocation: "",
    profilePicture: null,
    vehicleMake: "",
    termsAccepted: false,
  },

  business: {
    // Step 1
    businessName: "Saurabh",
    contactPerson: "",
    mobileNumber: "",
    email: "",
    password: "",
    otp: "",
    otpVerified: false,
    // Step 2
    services: [],
    // Step 3 (compliance)
    tradeLicense: null,
    companyLogo: null,
    gstNumber: "",
    termsAccepted: false,
    // Step 4 (details)
    address: "",
    operatingHours: "",
    servicesOffered: [],
    contactNumber: "",
    garagePhotos: [],
    vehicleTypes: [],
  },

  towPartner: {
    // Step 1
    businessName: "",
    vehicleTypes: [],
    mobileNumber: "",
    email: "",
    otp: "",
    otpVerified: false,
    password: "",
    // Step 2 - truck & docs
    plateNumber: null,
    // truckMake: "",
    licenseDocument: null,
    insuranceDocument: null,
    // Step 3 - location
    autoLocation: null,
    pickUpEmirates: "",
    radius: "",
    termsAccepted: false,
  },
};

const useRegistrationStore = create((set, get) => ({
  // meta
  registrationType: null,
  currentStep: 1,
  totalSteps: 1,

  // steps configuration
  stepsConfig: {
    individual: ["Information", "Services Offered", "Personal Information", "Finish"],
    business: ["Business Information", "Services Offered", "Compliance Documents", "Add Business Info", "Finish"],
    towPartner: ["Information", "Upload Documents", "Services Offer", "Finish"],
  },

  // form data
  formData: { ...DEFAULT_FORM },

  // OTP State
  otpState: {
    otpRequested: false,
    otpVerified: false,
    otp: "",
    timer: 0,
  },

  /* ---------- Actions ---------- */

  // set registration type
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

  // Save step data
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

  // Getter
  getFormData: (type) => {
    const f = get().formData;
    return f[type] || {};
  },

  // Reset
  resetRegistration: () =>
    set({
      registrationType: null,
      currentStep: 1,
      totalSteps: 1,
      formData: { ...DEFAULT_FORM },
      otpState: { otpRequested: false, otpVerified: false, otp: "", timer: 0 },
    }),

  /* ---------- OTP Actions ---------- */

  requestOtp: () => {
    console.log("OTP requested (dev mode: 1234)");
    set({
      otpState: {
        otpRequested: true,
        otpVerified: false,
        otp: "1234", // auto-fill for dev
        timer: 30,
      },
    });

    // countdown timer
    const interval = setInterval(() => {
      set((state) => {
        const newTime = state.otpState.timer - 1;
        if (newTime <= 0) {
          clearInterval(interval);
          return { otpState: { ...state.otpState, timer: 0 } };
        }
        return { otpState: { ...state.otpState, timer: newTime } };
      });
    }, 1000);
  },

  setOtp: (otp) => {
    set((state) => ({
      otpState: { ...state.otpState, otp },
    }));
  },

  verifyOtp: async () => {
    const { otp } = get().otpState;
    const type = get().registrationType;

    // Dev mode: skip or accept 1234
    if (!otp || otp === "1234") {
      console.log("OTP verified (dev mode)");

      set((state) => ({
        otpState: { ...state.otpState, otpVerified: true },
        formData: {
          ...state.formData,
          [type]: {
            ...state.formData[type],
            otpVerified: true,
          },
        },
      }));

      // Auto-move to next step
      // get().nextStep();
      return true;
    }

    console.log("Invalid OTP");
    return false;
  },

  /* ---------- Submit Registration ---------- */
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
