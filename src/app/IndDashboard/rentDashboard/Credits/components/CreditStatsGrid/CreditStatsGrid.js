import styles from './CreditStatsGrid.module.css';
import { useCreditsStore } from '../../../../../../store/rentDashboard/creditsStore';

export default function CreditStatsGrid() {
  const { creditStats, loading } = useCreditsStore();

  if (loading) {
    return <div className={styles.loading}>Loading stats...</div>;
  }

  return (
    <div className={styles.statsGrid}>
      {creditStats.map(stat => (
        <div 
          key={stat.label} 
          className={styles.statCard} 
          style={{ backgroundColor: stat.color }}
        >
          <p className={styles.value}>{stat.value.toLocaleString()}</p>
          <p className={styles.label}>{stat.label}</p>
        </div>
      ))}
    </div>
  );
}