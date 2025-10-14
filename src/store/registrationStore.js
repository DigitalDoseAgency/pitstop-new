import { create } from 'zustand';

// --- MOCK DATA HELPERS ---

// Mock data generation function for the chart, based on timeframe
const generateMockChartData = (timeframe) => {
    switch (timeframe) {
        case 'Today':
            // Hourly data mock
            return [
                { hour: '8am', buy: 5, paid: 2 },
                { hour: '10am', buy: 12, paid: 8 },
                { hour: '12pm', buy: 8, paid: 4 },
                { hour: '2pm', buy: 15, paid: 10 },
                { hour: '4pm', buy: 20, paid: 15 },
            ];
        case 'This Week':
            // Daily data mock
            return [
                { day: 'Mon', buy: 100, paid: 50 },
                { day: 'Tue', buy: 150, paid: 80 },
                { day: 'Wed', buy: 120, paid: 90 },
                { day: 'Thu', buy: 200, paid: 150 },
                { day: 'Fri', buy: 180, paid: 110 },
                { day: 'Sat', buy: 250, paid: 180 },
                { day: 'Sun', buy: 300, paid: 220 },
            ];
        case 'This Month':
        default:
            // Weekly data mock for a month view
            return [
                { month: 'Week 1', buy: 500, paid: 300 },
                { month: 'Week 2', buy: 700, paid: 450 },
                { month: 'Week 3', buy: 900, paid: 600 },
                { month: 'Week 4', buy: 1100, paid: 750 },
            ];
    }
};

const MOCK_TRANSACTIONS = [
    { id: 't1', type: 'buy', amount: 500, date: '2024-05-15', status: 'Complete', description: 'Credit Bundle Purchase' },
    { id: 't2', type: 'paid', amount: 50, date: '2024-05-16', status: 'Complete', description: 'Standard Listing Fee' },
    { id: 't3', type: 'buy', amount: 100, date: '2024-05-17', status: 'Complete', description: 'Promotion Top-up' },
    { id: 't4', type: 'paid', amount: 80, date: '2024-05-17', status: 'Pending', description: 'Featured Listing Upgrade' },
    { id: 't5', type: 'paid', amount: 20, date: '2024-05-18', status: 'Complete', description: 'Renewal Fee' },
];

const MOCK_PROMOTIONS = [
    { id: 'p1', code: 'WINTER20', credits: 50, usageCount: 150, conversionRate: 12.5, status: 'Active' },
    { id: 'p2', code: 'REFERFRIEND', credits: 10, usageCount: 890, conversionRate: 22.1, status: 'Ongoing' },
    { id: 'p3', code: 'SPRINGCLEAN', credits: 100, usageCount: 30, conversionRate: 5.8, status: 'Expired' },
];

// --- ZUSTAND STORE DEFINITION ---

export const useRentDashboardStore = create((set, get) => ({
    
    // --- State ---
    
    // Overall loading state
    creditsIsLoading: true, 
    
    // Chart State (initialized to empty array to prevent slice/map errors)
    creditActivity: [], 
    activityChartIsLoading: true, 
    creditsTimeframe: 'This Month', 
    
    // Transaction Table State (initialized to empty array)
    transactions: [],
    transactionTableIsLoading: true,
    
    // Promotion Tracking State (initialized with mock data)
    promotions: MOCK_PROMOTIONS, 
    
    // --- Actions ---
    
    /**
     * @function fetchCreditData
     * @description Fetches all credit-related data (chart and transactions) based on the current timeframe.
     * @param {string} [timeframe] - Optional timeframe override. Defaults to current state.
     */
    fetchCreditData: async (timeframe = get().creditsTimeframe) => {
        // Start all loading states
        set({ 
            creditsIsLoading: true, 
            activityChartIsLoading: true, 
            transactionTableIsLoading: true 
        });

        try {
            // Simulate API delay for data fetching
            await new Promise(resolve => setTimeout(resolve, 800)); 

            const chartData = generateMockChartData(timeframe);
            
            // Update all related states
            set({
                creditActivity: chartData, 
                activityChartIsLoading: false,
                transactions: MOCK_TRANSACTIONS, // Using static mock for simplicity
                transactionTableIsLoading: false,
                creditsIsLoading: false, // Turn off overall loading last
            });
        } catch (error) {
            console.error("Failed to fetch credit data:", error);
            // On failure, ensure loading states are turned off
            set({ 
                creditsIsLoading: false, 
                activityChartIsLoading: false, 
                transactionTableIsLoading: false 
            });
        }
    },

    /**
     * @function setCreditsTimeframe
     * @description Updates the timeframe and triggers a new data fetch.
     * @param {string} timeframe - 'Today', 'This Week', or 'This Month'.
     */
    setCreditsTimeframe: (timeframe) => {
        set({ 
            creditsTimeframe: timeframe, 
        });
        // Immediately call fetchCreditData with the new timeframe to update the data
        get().fetchCreditData(timeframe); 
    },
}));
