'use client'; 

import { useState } from 'react';
// All imports are now from the nested component1 folder
import styles from './component1/OverviewPage.module.css'; 
import StatsCards from './component1/StatsCards';
import BookingOverview from './component1/BookingOverview';
import QualityMetrics from './component1/QualityMetrics';
import EarningsSummary from './component1/EarningsSummary';
import PendingBookings from './component1/PendingBookings';
import Reminders from './component1/Reminders';


export default function OverviewPage() {
  // State to handle the active date filter for the main header
  const [activeTab, setActiveTab] = useState('This Month');

  const handleDateChange = (tab) => {
    setActiveTab(tab);
  };
  
  const handleAddNew = () => {
    console.log('Launching "Add New" Modal/Page...'); 
  };
  
  const handleCalendarOpen = () => {
    console.log('Opening Calendar Picker...');
  };

  return (
    // The main container applies the color variables and layout styles
    <div className={`${styles.rootColors} ${styles.overviewContainer}`}>
      
      {/* Header Tabs (Time filters and Add New Button) */}
      <div className={styles.headerTabs}>
        
        {/* Date Controls Group (Includes the date buttons and calendar icon) */}
        <div className="flex items-center">
            <div className={styles.dateControls}>
                {['Today', 'This Week', 'This Month'].map(tab => (
                    <button 
                        key={tab}
                        onClick={() => handleDateChange(tab)}
                        className={activeTab === tab ? styles.activeTab : ''}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            
            {/* Calendar Icon - styled as a round button via CSS module */}
            <button 
                className={styles.calendarButton} 
                onClick={handleCalendarOpen}
                aria-label="Open calendar picker"
            >
                📅
            </button>
        </div>
        
        {/* Add New Button */}
        <button 
            className={styles.addNewButton}
            onClick={handleAddNew}
        >
            Add New
        </button>
      </div>

      {/* Row 1: Stats Cards */}
      <StatsCards />

      {/* Row 2: Booking Overview (Calendar + List) */}
      {/* Note: BookingOverview component handles its own internal 3fr/2fr grid layout */}
      <BookingOverview />

      {/* Row 3: Bottom Grid (Uses styles.bottomGrid for layout) */}
      <div className={styles.bottomGrid}>
        <QualityMetrics />
        <EarningsSummary />
        <PendingBookings />
        <Reminders />
      </div>
    </div>
  );
}