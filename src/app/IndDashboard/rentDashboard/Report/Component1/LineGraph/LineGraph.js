import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

/**
 * Renders the Total Bookings Line Graph using Recharts.
 * @param {Array<Object>} data - The chart data.
 */
export default function LineGraph({ data }) {
  if (!data || data.length === 0) return null; // Handle loading/empty state

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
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
          tickFormatter={(value) => `${value}`}
          style={{ fontSize: '10px' }}
        />
        <Tooltip />
        <Line 
          type="monotone" 
          dataKey="bookings" 
          stroke="#5C6BC0" // Primary blue color
          strokeWidth={3}
          dot={false}
          activeDot={{ r: 6, fill: '#5C6BC0', stroke: '#fff', strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}