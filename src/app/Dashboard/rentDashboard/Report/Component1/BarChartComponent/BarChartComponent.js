import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

/**
 * Renders the Inquiry vs Confirmed Bookings Bar Chart using Recharts.
 * @param {Array<Object>} data - The chart data.
 */
export default function BarChartComponent({ data }) {
  if (!data || data.length === 0) return null; // Handle loading/empty state

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E0E0" />
        <XAxis 
          dataKey="name" 
          stroke="#9E9E9E" 
          tickLine={false} 
          axisLine={false}
          style={{ fontSize: '10px' }}
        />
        <YAxis 
          stroke="#9E9E9E" 
          tickLine={false} 
          axisLine={false}
          tickFormatter={(value) => `${value / 1000}k`}
          style={{ fontSize: '10px' }}
        />
        <Tooltip />
        <Bar dataKey="inquiry" fill="#50E3C2" radius={[4, 4, 0, 0]} /> 
        <Bar dataKey="confirmed" fill="#4A90E2" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}