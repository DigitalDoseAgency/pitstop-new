import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for Total Bookings (monthly)
const data = [
  { name: 'Jan', bookings: 240 },
  { name: 'Feb', bookings: 139 },
  { name: 'Mar', bookings: 980 },
  { name: 'Apr', bookings: 390 },
  { name: 'May', bookings: 480 },
  { name: 'Jun', bookings: 380 },
  { name: 'Jul', bookings: 430 },
  { name: 'Aug', bookings: 540 },
  { name: 'Sep', bookings: 400 },
  { name: 'Oct', bookings: 650 },
  { name: 'Nov', bookings: 500 },
  { name: 'Dec', bookings: 750 },
];

/**
 * Renders the Total Bookings Line Graph using Recharts.
 */
export default function LineGraph() {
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