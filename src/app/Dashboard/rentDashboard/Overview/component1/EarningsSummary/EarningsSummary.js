import React from 'react';
import { useRentDashboardStore } from '../../../../../../store/rentDashboard/creditsStore';
import styles from './EarningsSummary.module.css';

const EarningsSummary = () => {
  const { earnings, activeTimeFilter } = useRentDashboardStore();

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Earnings Summary</h3>
      
      {/* Tabs are now controlled by parent */}
      <div className={styles.dateTabs}>
        {['Today', 'This Week', 'This Month'].map(tab => (
          <button
            key={tab}
            className={`${styles.tab} ${activeTimeFilter === tab ? styles.activeTab : ''}`}
          >
            {tab}
          </button>
        ))}
      </div>
      
      <div className={styles.metricsContainer}>
        {/* Lifetime Earnings */}
        <div className={`${styles.earningsBox} ${styles.lifetimeBox}`}>
          <div className={styles.textContent}>
            <span className={styles.label}>Lifetime Earnings</span>
            <h4 className={styles.value}>{earnings.lifetime}</h4>
          </div>
          <div className={`${styles.iconContainer} ${styles.lifetimeIcon}`}>
            {/* SVG icon remains same */}
          </div>
        </div>
        
        {/* Current Period Earnings */}
        <div className={`${styles.earningsBox} ${styles.monthlyBox}`}>
          <div className={styles.textContent}>
            <span className={styles.label}>{activeTimeFilter}</span>
            <h4 className={styles.value}>{earnings.currentPeriod}</h4>
            <div className={styles.growthIndicator}>
              <span className={styles.growthText}>{earnings.comparison}</span>
            </div>
          </div>
          <div className={`${styles.iconContainer} ${styles.monthlyIcon}`}>
            {/* SVG icon remains same */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningsSummary;