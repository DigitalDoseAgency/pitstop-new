import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import styles from './ReportContent.module.css';

// Mock data for booking statuses
const data = [
  { name: 'Confirmed', value: 197, color: '#4A90E2' }, // Blue
  { name: 'Pending', value: 98, color: '#FFC107' }, // Yellow
  { name: 'Cancelled', value: 50, color: '#E040FB' }, // Purple
];

const totalBookings = data.reduce((sum, entry) => sum + entry.value, 0);

const CustomLegend = () => (
    <div className={styles.pieLegendContainer}>
        {/* Total Bookings label centered over the donut hole area */}
        <div className={styles.pieTotalBookings}>
            <span className={styles.pieTotalValue}>{totalBookings}</span>
            <span className={styles.pieTotalLabel}>Bookings</span>
        </div>
        
        {/* Status list on the right */}
        <div className={styles.pieLegendList}>
            {data.map((entry, index) => (
                <div key={`item-${index}`} className={styles.pieLegendItem}>
                    <i className={styles.pieLegendColorBox} style={{ backgroundColor: entry.color }}></i>
                    <span className={styles.pieLegendName}>{entry.name}</span>
                    <span className={styles.pieLegendCount}>{entry.value}</span>
                </div>
            ))}
        </div>
    </div>
);

/**
 * Renders the Booking Status Breakdown Pie Chart and the custom legend layout.
 */
export default function PieChartComponent() {
  return (
    <div className={styles.pieChartWrapper}>
      {/* Chart container (50% width) */}
      <ResponsiveContainer width="50%" height="100%">
        <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            startAngle={90}
            endAngle={450}
            isAnimationActive={false}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="#fff" strokeWidth={2} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      
      {/* Legend container (50% width) */}
      <div style={{ width: '50%', height: '100%' }}>
          <CustomLegend />
      </div>
    </div>
  );
}