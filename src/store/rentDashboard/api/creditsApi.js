import { 
  STATS_DATA, 
  CHART_DATA, 
  PROMOTION_DATA, 
  TRANSACTIONS_DATA,
  DATE_RANGES 
} from '../../../store/rentDashboard/utils/constants';
import { 
  calculateCreditStats, 
  formatChartData, 
  formatPromotionData 
} from '../../../store/rentDashboard\/utils/dataProcessors';

// Mock API calls - Replace with real API calls when backend is ready
export const creditsApi = {
  // Fetch credit statistics
  fetchCreditStats: async (timeRange = 'monthly') => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const stats = calculateCreditStats(TRANSACTIONS_DATA, timeRange);
    return {
      success: true,
      data: [
        { label: 'Credit Used', value: stats.creditUsed, color: 'rgba(105, 122, 206, 1)' },
        { label: 'Balance Credits', value: stats.balanceCredits, color: 'rgba(223, 180, 25, 1)' },
        { label: 'Premium', value: stats.premium, color: 'rgba(102, 185, 139, 1)' },
        { label: 'Spotlight', value: stats.spotlight, color: 'rgba(253, 141, 110, 1)' },
        { label: 'Boost', value: stats.boost, color: 'rgba(105, 122, 206, 1)' },
      ]
    };
  },

  // Fetch chart data
  fetchChartData: async (timeRange = 'monthly') => {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      success: true,
      data: formatChartData(CHART_DATA, timeRange),
      dateRange: DATE_RANGES[timeRange] || DATE_RANGES.monthly
    };
  },

  // Fetch promotion data
  fetchPromotionData: async (timeRange = 'monthly') => {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      success: true,
      data: formatPromotionData(PROMOTION_DATA, timeRange)
    };
  },

  // Fetch transactions
  fetchTransactions: async (timeRange = 'monthly') => {
    await new Promise(resolve => setTimeout(resolve, 250));
    
    return {
      success: true,
      data: TRANSACTIONS_DATA[timeRange] || TRANSACTIONS_DATA.monthly
    };
  },

  // Delete transaction
  deleteTransaction: async (transactionId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // In real implementation, this would call DELETE endpoint
    console.log('Deleting transaction:', transactionId);
    
    return {
      success: true,
      message: 'Transaction deleted successfully'
    };
  },

  // Update transaction
  updateTransaction: async (transactionId, updates) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    // In real implementation, this would call PUT endpoint
    console.log('Updating transaction:', transactionId, updates);
    
    return {
      success: true,
      message: 'Transaction updated successfully'
    };
  }
};

export default creditsApi;