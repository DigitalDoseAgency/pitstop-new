'use client';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './CreditActivityChart.module.css';
import { useCreditsStore } from '../../../../../../store/rentDashboard/creditsStore';

export default function CreditActivityChart() {
  const { chartData, dateRange, loading } = useCreditsStore();

  if (loading) {
    return <div className={styles.loading}>Loading chart...</div>;
  }

  return (
    <>
      <div className={styles.header}>
        <div className={styles.title}>Buy Credits | Amount Paid</div>
        <div className={styles.dateRange}>{dateRange}</div>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" axisLine={false} tickLine={false} style={{ fontSize: '12px' }} />
          <YAxis 
            domain={[80, 140]} 
            tickFormatter={(value) => `${value}M`} 
            axisLine={false} 
            tickLine={false}
            style={{ fontSize: '12px' }}
          />
          <Tooltip />
          <Line type="monotone" dataKey="buy" stroke="#6D5BCD" strokeWidth={3} dot={{ stroke: '#6D5BCD', strokeWidth: 2, r: 4 }} activeDot={{ r: 8 }} />
          <Line type="monotone" dataKey="paid" stroke="#FCA311" strokeWidth={3} dot={{ stroke: '#FCA311', strokeWidth: 2, r: 4 }} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </>
  );
}