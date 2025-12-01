// --- File: registrationStore.js ---

import { create } from 'zustand';

// --- ZUSTAND STORE DEFINITION ---

/**
 * @hook useRegistrationStore
 * @description Manages the state for multi-step user/business/partner registration forms.
 * * NOTE: The 'export const' structure is CRITICAL for resolving the TypeError 
 * in components that use named imports like: 
 * import { useRegistrationStore } from '...'
 */
export const useRegistrationStore = create((set, get) => ({
    
    // --- State ---
    
    /** * @property {string | null} registrationType 
     * Stores the type of registration: e.g., 'customer', 'towPartner', 'business'.
     */
    registrationType: null, 
    
    /** * @property {Object} formData 
     * Stores form data for different registration types, keyed by type.
     */
    formData: {
        customer: {},
        towPartner: {},
        business: {},
    },
    
    // --- Actions ---
    
    /**
     * @function setRegistrationType
     * @description Sets the current registration flow type.
     * @param {string} type - The new registration type.
     */
    setRegistrationType: (type) => {
        set({ registrationType: type });
    },

    /**
     * @function updateFormData
     * @description Merges new data into the form state for the specified type.
     * @param {string} type - The registration type to update (e.g., 'towPartner').
     * @param {Object} data - The partial data object to merge.
     */
    updateFormData: (type, data) => {
        set((state) => ({
            formData: {
                ...state.formData,
                [type]: {
                    ...state.formData[type],
                    ...data,
                },
            },
        }));
    },
    
    /**
     * @function getFormData
     * @description Safely retrieves the form data for a given type.
     * @param {string} type - The registration type.
     * @returns {Object} The form data object.
     */
    getFormData: (type) => {
        // Use get() to access the current state within an action
        return get().formData[type] || {}; 
    },

    /**
     * @function clearFormData
     * @description Resets the form data and type for a clean start.
     */
    clearRegistration: () => {
        set({
            registrationType: null,
            formData: {
                customer: {},
                towPartner: {},
                business: {},
            },
        });
    },
}));