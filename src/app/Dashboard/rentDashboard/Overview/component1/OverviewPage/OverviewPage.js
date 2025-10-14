// src/components/OverviewPage.jsx (New component)
import React from 'react';
// Assuming these imports are available from your file structure
import OverviewPageStyles from './OverviewPage.module.css';
import EarningsSummary from './EarningsSummary/EarningsSummary'; // Existing component
import PendingBookings from './PendingBookings'; // Existing component
import Reminders from './Reminders'; // New component added above

// NOTE: The main dashboard layout for these three cards is in OverviewPage.module.css
// using the .bottomGrid class.

const OverviewPage = () => {
    // NOTE: This component currently only contains the bottom grid section for demonstration.
    // In a real app, it would also contain the sidebar and the header/tab controls.
    
    return (
        // The container class assumes it sets up the theme variables and background
        // As defined in OverviewPage.module.css: .overviewContainer and .rootColors
        // We wrap it in a placeholder div to represent the full dashboard context.
        <div className={OverviewPageStyles.overviewContainer}>
            {/* Placeholder for Dashboard Header/Tabs (e.g., OverviewPageStyles.headerTabs) */}
            <div className="text-xl font-bold mb-6">Dashboard Overview</div>

            {/* The main layout grid for the three components */}
            <div className={OverviewPageStyles.bottomGrid}>
                
                {/* 1. Earnings Summary - Occupies one column slot */}
                <EarningsSummary /> 
                
                {/* 2. Pending Bookings - Occupies one column slot */}
                {/* The inner Tailwind wrapper for PendingBookings needs to be removed/adjusted. */}
                <div className="w-full max-w-none"> 
                    <PendingBookings />
                </div>
                
                {/* 3. Reminders - Occupies one column slot */}
                <Reminders />
            </div>
        </div>
    );
};

export default OverviewPage;