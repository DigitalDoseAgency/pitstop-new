'use client';

import React, { useEffect } from 'react';
import { useRentDashboardStore } from '../../../../store/rentDashboard/creditsStore';
import styles from '../Overview/component1/OverviewPage/OverviewPage.module.css';

// Import components
import StatsCards from '../Overview/component1/StatsCards/StatsCards';
import BookingOverview from '../Overview/component1/BookingOverview/BookingOverview';
import QualityMetrics from '../Overview/component1/QualityMetrics/QualityMetrics';
import EarningsSummary from '../Overview/component1/EarningsSummary/EarningsSummary';
import PendingBookings from '../Overview/component1/PendingBookings/PendingBookings';
import Reminders from '../Overview/component1/Reminders/Reminders';

export default function OverviewPage() {
  const { 
    activeTimeFilter, 
    setActiveTimeFilter, 
    initializeDashboard,
    isLoading 
  } = useRentDashboardStore();

  useEffect(() => {
    initializeDashboard();
  }, [initializeDashboard]);

  const handleDateChange = (tab) => {
    setActiveTimeFilter(tab);
  };

  const handleAddNew = () => {
    console.log('Add New clicked');
    // This will be connected to your modal/router logic
  };

  const handleCalendarOpen = () => {
    console.log('Calendar opened');
  };

  if (isLoading) {
    return <div className={styles.loading}>Loading Dashboard...</div>;
  }

  return (
    <div className={`${styles.rootColors} ${styles.overviewContainer}`}>
      {/* Header Tabs */}
      <div className={styles.headerTabs}>
        <div className="flex items-center">
          <div className={styles.dateControls}>
            {['Today', 'This Week', 'This Month'].map(tab => (
              <button
                key={tab}
                onClick={() => handleDateChange(tab)}
                className={activeTimeFilter === tab ? styles.activeTab : ''}
                disabled={isLoading}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <button
            className={styles.calendarButton}
            onClick={handleCalendarOpen}
            aria-label="Open calendar picker"
          >
            📅
          </button>
        </div>
        
        <button
          className={styles.addNewButton}
          onClick={handleAddNew}
        >
          Add New
        </button>
      </div>

      {/* Dashboard Components */}
      <StatsCards />
      <BookingOverview />
      
      <div className={styles.bottomGrid}>
        <QualityMetrics />
        <EarningsSummary />
        <PendingBookings />
        <Reminders />
      </div>
    </div>
  );
}