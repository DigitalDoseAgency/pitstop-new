// credits/components/CreditActivityChart.js
'use client'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './CreditActivityChart.module.css';

// Approximate data points to match the graph's visual peaks and troughs
const data = [
  { month: 'Jan', buy: 90, paid: 100 },
  { month: 'Feb', buy: 105, paid: 95 },
  { month: 'Mar', buy: 110, paid: 120 },
  { month: 'Apr', buy: 130, paid: 115 },
  { month: 'May', buy: 100, paid: 125 },
  { month: 'Jun', buy: 120, paid: 110 },
  { month: 'Jul', buy: 140, paid: 130 }, // Peak 1
  { month: 'Aug', buy: 115, paid: 110 },
  { month: 'Sep', buy: 135, paid: 120 }, // Peak 2 (Purple)
  { month: 'Oct', buy: 90, paid: 120 },
  { month: 'Nov', buy: 120, paid: 95 },
  { month: 'Dec', buy: 100, paid: 115 },
];

export default function CreditActivityChart() {
  return (
    <>
      <div className={styles.header}>
        <div className={styles.title}>Buy Credits | Amount Paid</div>
        <div className={styles.dateRange}>From 20 June | To 20 July</div>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
          {/* Blue/Purple Line: Buy Credits */}
          <Line type="monotone" dataKey="buy" stroke="#6D5BCD" strokeWidth={3} dot={{ stroke: '#6D5BCD', strokeWidth: 2, r: 4 }} activeDot={{ r: 8 }} />
          {/* Gold/Yellow Line: Amount Paid */}
          <Line type="monotone" dataKey="paid" stroke="#FCA311" strokeWidth={3} dot={{ stroke: '#FCA311', strokeWidth: 2, r: 4 }} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </>
  );
}

// CreditActivityChart.module.css: (Minimal styles)
// .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
// .title { font-size: 16px; font-weight: 600; }
// .dateRange { font-size: 14px; color: #777; }