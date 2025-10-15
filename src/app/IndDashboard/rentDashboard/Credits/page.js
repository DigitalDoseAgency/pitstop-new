'use client';
import { useEffect } from 'react';
import styles from './CreditDashboard.module.css';
import CreditStatsGrid from './components/CreditStatsGrid/CreditStatsGrid';
import CreditActivityChart from './components/CreditActivityChart/CreditActivityChart';
import PromotionTracking from './components/PromotionTracking/PromotionTracking';
import TransactionDetailsTable from './components/TransactionDetailsTable/TransactionDetailsTable';
import { CalendarIcon } from 'lucide-react';
import { useCreditsStore } from '../../../../store/rentDashboard/creditsStore';

export default function CreditDashboardPage() {
  const { 
    timeRange, 
    setTimeRange, 
    initializeData, 
    loading 
  } = useCreditsStore();

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  const handleTimeRangeChange = (newTimeRange) => {
    setTimeRange(newTimeRange);
  };

  return (
    <div className={styles.mainContent}>
      <h1 className={styles.adminTitle}>Admin</h1>
      
      <div className={styles.contentWrapper}>
        {/* --- Time Tabs Section --- */}
        <div className={styles.timeTabs}>
          <button 
            className={`${styles.tabButton} ${timeRange === 'today' ? styles.activeTab : ''}`}
            onClick={() => handleTimeRangeChange('today')}
            disabled={loading}
          >
            Today
          </button>
          <button 
            className={`${styles.tabButton} ${timeRange === 'weekly' ? styles.activeTab : ''}`}
            onClick={() => handleTimeRangeChange('weekly')}
            disabled={loading}
          >
            This Week
          </button>
          <button 
            className={`${styles.tabButton} ${timeRange === 'monthly' ? styles.activeTab : ''}`}
            onClick={() => handleTimeRangeChange('monthly')}
            disabled={loading}
          >
            This Month
          </button>
          <button className={styles.calendarButton}>
            <CalendarIcon size={18} />
          </button>
        </div>
        
        {/* --- Credit Stats Grid --- */}
        <CreditStatsGrid />

        {/* --- Charts Section --- */}
        <div className={styles.chartsRow}>
          <div className={styles.creditChartContainer}>
            <CreditActivityChart />
          </div>
          <div className={styles.promoTrackingContainer}>
            <PromotionTracking />
          </div>
        </div>

        {/* --- Transaction Details Table --- */}
        <div className={styles.transactionSection}>
          <TransactionDetailsTable />
        </div>
      </div>
    </div>
  );
}