import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for weekly inquiry and confirmed bookings
const data = [
  { name: 'M', inquiry: 1500, confirmed: 1000 },
  { name: 'T', inquiry: 2200, confirmed: 1800 },
  { name: 'W', inquiry: 1800, confirmed: 1200 },
  { name: 'T', inquiry: 2500, confirmed: 2000 },
  { name: 'F', inquiry: 1900, confirmed: 1400 },
  { name: 'S', inquiry: 2800, confirmed: 2200 },
  { name: 'S', inquiry: 2000, confirmed: 1500 },
];

/**
 * Renders the Inquiry vs Confirmed Bookings Bar Chart using Recharts.
 */
export default function BarChartComponent() {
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