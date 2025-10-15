'use client';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import styles from './PromotionTracking.module.css';
import { useCreditsStore } from '../../../../../../store/rentDashboard/creditsStore';

const COLORS = ['#FCA311', '#4CAF50', '#5C6BC0'];

export default function PromotionTracking() {
  const { promotionData, timeRange, loading } = useCreditsStore();

  if (loading) {
    return <div className={styles.loading}>Loading promotions...</div>;
  }

  return (
    <div className={styles.promoContainer}>
      <div className={styles.header}>
        <div className={styles.title}>Promotion Tracking</div>
        <div className={styles.dropdown}>
          {timeRange === 'today' ? 'Today' : timeRange === 'weekly' ? 'Weekly' : 'Monthly'}
        </div>
      </div>
      
      <div className={styles.chartAndDetails}>
        <ResponsiveContainer width="45%" height={150}>
          <PieChart>
            <Pie
              data={promotionData}
              innerRadius={50}
              outerRadius={70}
              paddingAngle={2}
              dataKey="value"
            >
              {promotionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className={styles.legend}>
          {promotionData.map((entry, index) => (
            <div key={entry.name} className={styles.legendItem}>
              <span className={styles.colorDot} style={{ backgroundColor: COLORS[index] }}></span>
              <span className={styles.label}>{entry.name}</span>
              <span className={styles.percentage}>{entry.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}