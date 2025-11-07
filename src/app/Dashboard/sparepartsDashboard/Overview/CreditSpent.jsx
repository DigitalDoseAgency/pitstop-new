"use client";
import React from "react";
import "./CreditSpent.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  Area,
} from "recharts";

const CreditSpent = () => {
  // Dummy line chart data (in 'k' units)
  const lineData = [
    { month: "Jan", value: 6 },
    { month: "Feb", value: 4 },
    { month: "Mar", value: 2 },
    { month: "Apr", value: 9 },
    { month: "May", value: 10 },
    { month: "Jun", value: 15 },
    { month: "Jul", value: 17 },
    { month: "Aug", value: 11 },
    { month: "Sep", value: 20 },
    { month: "Oct", value: 11 },
    { month: "Nov", value: 8 },
    { month: "Dec", value: 10 },
  ];

  // Dummy bar chart data (in 'k' units)
  const barData = [
    { type: "Standard", credits: 3.4, color: "#FBBF24" },
    { type: "Premium", credits: 2.0, color: "#60A5FA" },
    { type: "Featured", credits: 1.6, color: "#10B981" },
  ];

  return (
    <div className="credit-card">
      {/* Left section - Line Chart */}
      <div className="credit-left">
        <h3 className="credit-title">Credits Spent</h3>
        <p className="credit-subtext">
          View total credits used for publishing and upgrading listings within
          your selected period and filters.
        </p>

        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={lineData}
              margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
            >
              {/* --- Gradient Definition --- */}
              <defs>
                <linearGradient id="lineFillGradient" x1="0" y1="0" x2="0" y2="1">
                  {/* Darker top fill → lighter fade */}
                  <stop offset="0%" stopColor="#7C6AF1" stopOpacity={0.6} />
                  <stop offset="80%" stopColor="#AF9CED" stopOpacity={0.1} />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                stroke="#E5E7EB"
              />

              {/* X Axis: months */}
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#6B7280" }}
              />

              {/* Y Axis: 0k, 5k, 10k, 15k, 20k */}
              <YAxis
                tickFormatter={(tick) => `${tick}k`}
                ticks={[0, 5, 10, 15, 20]}
                tick={{ fontSize: 12, fill: "#6B7280" }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
                formatter={(value) => `${value}k`}
              />

              {/* --- Dark Gradient Fill Area --- */}
              <Area
                type="monotone"
                dataKey="value"
                stroke="none"
                fill="url(#lineFillGradient)"
                fillOpacity={1}
              />

              {/* --- Line --- */}
              <Line
                type="monotone"
                dataKey="value"
                stroke="#7C6AF1"
                strokeWidth={3}
                dot={false}
                activeDot={{
                  r: 6,
                  fill: "#7C6AF1",
                  stroke: "#fff",
                  strokeWidth: 2,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Right section - Bar Chart */}
      <div className="credit-right">
        <h4 className="breakdown-title">Credit Breakdown</h4>
        <ResponsiveContainer width="100%" height={280} style = {{marginTop:'5px'}}>
          <BarChart
            data={barData}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 30, bottom: 10 }}
          >
            <CartesianGrid horizontal={false} vertical={false} />

            {/* X Axis: 0k, 1k, 2k, 3k */}
            <XAxis
              type="number"
              ticks={[0, 1, 2, 3]}
              tickFormatter={(tick) => `${tick}k`}
              tick={{ fontSize: 12, fill: "#6B7280" }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              dataKey="type"
              type="category"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 13, fill: "#374151" }}
            />

            <Tooltip
              formatter={(value) => `${value}k`}
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "6px",
                fontSize: "12px",
              }}
            />

            <Bar dataKey="credits" radius={[0, 10, 10, 0]} barSize={18}>
              {barData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CreditSpent;
