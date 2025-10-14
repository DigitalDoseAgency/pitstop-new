// store/api/dashboardApi.js

import { PERIOD_MAPPING, SHARED_DATA } from '../../rentDashboard/utils/constants';

/**
 * MOCK API Function: Fetches report data based on the selected time period.
 * When integrating a real backend, replace this entire function with your actual
 * API call logic (e.g., fetch('/api/report?period=' + period)).
 *
 * @param {string} period - The selected time period ('Monthly', 'Quarterly', 'Yearly').
 * @returns {Promise<object>} - A promise resolving to the report data structure.
 */
export async function fetchReportDataApi(period) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500)); // Increased delay for better loading visualization

    const data = PERIOD_MAPPING[period.toLowerCase()];

    if (!data) {
        console.error(`No mock data found for period: ${period}`);
        // Fallback to default data or throw
        return {
            ...PERIOD_MAPPING['monthly'],
            ...SHARED_DATA,
            currentPeriod: 'Monthly',
        };
    }

    // Combine time-specific data with shared data
    return {
        ...data,
        ...SHARED_DATA,
        currentPeriod: period,
    };
}




// Backend abstraction layer - replace with actual API calls later
import { DASHBOARD_CONSTANTS, TIME_PERIOD_DATA } from '../utils/constants';

/**
 * Mock API function to fetch dashboard data
 * Replace with actual API call when backend is ready
 */
export const fetchDashboardData = async (period = 'This Month') => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Get time-specific data
  const timeData = TIME_PERIOD_DATA[period] || TIME_PERIOD_DATA['This Month'];
  
  // Combine with static data
  return {
    // Time-based data
    earnings: timeData.earnings,
    recentBookings: timeData.recentBookings,
    pendingBookings: timeData.pendingBookings,
    
    // Static data
    statsCards: DASHBOARD_CONSTANTS.STATS_CARDS,
    qualityMetrics: DASHBOARD_CONSTANTS.QUALITY_METRICS,
    reminders: DASHBOARD_CONSTANTS.REMINDERS,
    calendarBookedDays: DASHBOARD_CONSTANTS.CALENDAR_BOOKED_DAYS,
    
    // Metadata
    activeTimeFilter: period,
    lastUpdated: new Date().toISOString(),
  };
};

/**
 * Mock API function to accept a booking
 */
export const acceptBookingApi = async (bookingId) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return { success: true, bookingId };
};

/**
 * Mock API function to decline a booking
 */
export const declineBookingApi = async (bookingId) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return { success: true, bookingId };
};