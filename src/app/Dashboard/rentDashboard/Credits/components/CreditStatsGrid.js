// credits/components/CreditStatsGrid.js
import styles from './CreditStatsGrid.module.css';

const statsData = [
  { label: 'Credit Used', value: 147, color: 'rgba(105, 122, 206, 1)' }, // Blue-Purple
  { label: 'Balance Credits', value: 1548, color: 'rgba(223, 180, 25, 1)' }, // Gold/Yellow
  { label: 'Premium', value: 27, color: 'rgba(102, 185, 139, 1)' }, // Green
  { label: 'Spotlight', value: 15, color: 'rgba(253, 141, 110, 1)' }, // Red-Orange
  { label: 'Boost', value: 37, color: 'rgba(105, 122, 206, 1)' }, // Medium Blue
];

export default function CreditStatsGrid() {
  return (
    <div className={styles.statsGrid}>
      {statsData.map(stat => (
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