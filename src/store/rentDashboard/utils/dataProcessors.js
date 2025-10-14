// Client-side data processing utilities
export const filterDataByTimeRange = (data, timeRange) => {
  return data[timeRange] || data.monthly;
};

export const calculateCreditStats = (transactions, timeRange) => {
  const filteredTransactions = filterDataByTimeRange(transactions, timeRange);
  const totalDeducted = filteredTransactions.reduce((sum, transaction) => sum + transaction.deducted, 0);
  
  // This would be more complex with real data
  return {
    creditUsed: totalDeducted,
    balanceCredits: 1548 - totalDeducted,
    premium: Math.floor(Math.random() * 50) + 10,
    spotlight: Math.floor(Math.random() * 30) + 5,
    boost: Math.floor(Math.random() * 40) + 10
  };
};

export const formatChartData = (chartData, timeRange) => {
  return filterDataByTimeRange(chartData, timeRange);
};

export const formatPromotionData = (promotionData, timeRange) => {
  return filterDataByTimeRange(promotionData, timeRange);
};


// src/utils/dataProcessors.js

/**
 * Utility functions for client-side data manipulation.
 *
 * GUIDE:
 * - If the dataset is small (e.g., < 1000 records), filtering and sorting can be done here 
 * to avoid extra API calls (Client-side logic).
 * - If the dataset is large, filtering and sorting should happen on the backend (Server-side logic). 
 *
 * For now, these are simple placeholders.
 */

// Example: Function for client-side sorting
export const sortListings = (listings, key, direction = 'asc') => {
    return [...listings].sort((a, b) => {
        if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
        if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
        return 0;
    });
};

// Example: Function for client-side filtering by status
export const filterListingsByStatus = (listings, status) => {
    if (status === 'All') return listings;
    return listings.filter(listing => listing.status === status);
};
// Client-side data processing utilities

/**
 * Sort bookings by date
 */
export const sortBookingsByDate = (bookings, ascending = true) => {
  return [...bookings].sort((a, b) => {
    // Simple string comparison for demo - replace with actual date parsing
    return ascending 
      ? a.date.localeCompare(b.date)
      : b.date.localeCompare(a.date);
  });
};

/**
 * Filter reminders by keyword
 */
export const filterReminders = (reminders, searchTerm) => {
  if (!searchTerm) return reminders;
  return reminders.filter(reminder => 
    reminder.toLowerCase().includes(searchTerm.toLowerCase())
  );
};

/**
 * Calculate earnings growth
 */
export const calculateGrowth = (current, previous) => {
  if (!previous || previous === 0) return 0;
  return ((current - previous) / previous) * 100;
};



