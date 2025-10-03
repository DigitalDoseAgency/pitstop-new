// credits/components/PromotionTracking.js
"use client"
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import styles from './PromotionTracking.module.css';

const data = [
  { name: 'Premium', value: 58 },
  { name: 'Spotlight', value: 24 },
  { name: 'Boost', value: 18 },
];

const COLORS = ['#FCA311', '#4CAF50', '#5C6BC0']; // Gold, Green, Blue

export default function PromotionTracking() {
  return (
    <div className={styles.promoContainer}>
      <div className={styles.header}>
        <div className={styles.title}>Promotion Tracking</div>
        <div className={styles.dropdown}>Weekly</div>
      </div>
      
      <div className={styles.chartAndDetails}>
        <ResponsiveContainer width="45%" height={150}>
          <PieChart>
            <Pie
              data={data}
              innerRadius={50} // Creates the doughnut hole
              outerRadius={70}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className={styles.legend}>
          {data.map((entry, index) => (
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

/* PromotionTracking.module.css */
