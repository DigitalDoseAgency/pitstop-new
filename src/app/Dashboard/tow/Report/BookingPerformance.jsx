"use client";
import React from "react";
import "./BookingPerformance.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export default function BookingPerformance() {
  const data = [
    { name: "Daily", earnings: 10 },
    { name: "Weekly", earnings: 15 },
    { name: "Monthly", earnings: 20 },
  ];
  const colors = ["#66B98B", "#697ACE", "#F9DA8F"];

  return (
    <div className="dashboard">
      {/* Booking Performance */}
      <div className="card booking-card">
        <h3 className="card-title">Booking Performance</h3>
        <p className="subtitle">Popular Bookings</p>
        <div className="progress-list">
          {[
            { label: "Regular", color: "yellow", width: "95%" },
            { label: "Flatbed", color: "green", width: "70%" },
            { label: "Covered", color: "blue", width: "50%" },
            { label: "Motorcycle", color: "navy", width: "30%" },
          ].map((item, i) => (
            <div className="progress-item" key={i}>
              <span>{item.label}</span>
              <div className="progress-bar">
                <div
                  className={`progress-fill ${item.color}`}
                  style={{ width: item.width }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Insights */}
      <div className="card revenue-card">
        <h3 className="card-title">Revenue Insights</h3>
        <p className="subtitle">Earnings</p>
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={data}
              margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="earnings" radius={[5, 5, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
