// credits/page.js
import styles from './CreditDashboard.module.css';
import CreditStatsGrid from './components/CreditStatsGrid';
import CreditActivityChart from './components/CreditActivityChart';
import PromotionTracking from './components/PromotionTracking';
import TransactionDetailsTable from './components/TransactionDetailsTable';
import { CalendarIcon } from 'lucide-react'; // Example using a popular icon library

export default function CreditDashboardPage() {
  return (
    <div className={styles.mainContent}>
      {/* Admin Title/Header (if not part of the global Navbar) */}
      <h1 className={styles.adminTitle}>Admin</h1>
      
      <div className={styles.contentWrapper}>
        
        {/* --- Time Tabs Section --- */}
        <div className={styles.timeTabs}>
          <button className={styles.tabButton}>Today</button>
          <button className={styles.tabButton}>This Week</button>
          <button className={`${styles.tabButton} ${styles.activeTab}`}>This Month</button>
          <button className={styles.calendarButton}>
            <CalendarIcon size={18} />
          </button>
        </div>
        
        {/* --- Credit Stats Grid (5 Cards) --- */}
        <CreditStatsGrid /> 

        {/* --- Charts Section (Credit Activity & Promotion Tracking) --- */}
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