import React, { useState } from 'react';
import styles from './EarningsSummary.module.css';

const EarningsSummary = () => {
  const [activeTab, setActiveTab] = useState('This Month');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className={styles.container}>
      {/* Title */}
      <h3 className={styles.title}>Earnings Summary</h3>
      
      {/* Date Tabs */}
      <div className={styles.dateTabs}>
        <button
          className={`${styles.tab} ${activeTab === 'Today' ? styles.activeTab : ''}`}
          onClick={() => handleTabChange('Today')}
        >
          Today
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'This Week' ? styles.activeTab : ''}`}
          onClick={() => handleTabChange('This Week')}
        >
          This Week
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'This Month' ? styles.activeTab : ''}`}
          onClick={() => handleTabChange('This Month')}
        >
          This Month
        </button>
      </div>
      
      {/* Earnings Metrics */}
      <div className={styles.metricsContainer}>
        {/* Lifetime Earnings */}
        <div className={`${styles.earningsBox} ${styles.lifetimeBox}`}>
          <div className={styles.textContent}>
            <span className={styles.label}>Lifetime Earnings</span>
            <h4 className={styles.value}>AED 71,908</h4>
          </div>
          <div className={`${styles.iconContainer} ${styles.lifetimeIcon}`}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className={styles.bagIcon}
            >
              <path fillRule="evenodd" d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" clipRule="evenodd" />
              <path fillRule="evenodd" d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        
        {/* This Month Earnings */}
        <div className={`${styles.earningsBox} ${styles.monthlyBox}`}>
          <div className={styles.textContent}>
            <span className={styles.label}>This Month</span>
            <h4 className={styles.value}>AED 8,302</h4>
            <div className={styles.growthIndicator}>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className={styles.growthIcon}
              >
                <path fillRule="evenodd" d="M12 20.25a.75.75 0 01-.75-.75V6.31l-5.47 5.47a.75.75 0 01-1.06-1.06l6.75-6.75a.75.75 0 011.06 0l6.75 6.75a.75.75 0 11-1.06 1.06l-5.47-5.47V19.5a.75.75 0 01-.75.75z" clipRule="evenodd" />
              </svg>
              <span className={styles.growthText}>+2.5% vs last month</span>
            </div>
          </div>
          <div className={`${styles.iconContainer} ${styles.monthlyIcon}`}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className={styles.chartIcon}
            >
              <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75zM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 01-1.875-1.875V8.625zM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 013 19.875v-6.75z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningsSummary;