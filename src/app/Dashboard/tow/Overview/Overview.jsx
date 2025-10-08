"use client";
import React from "react";
import "./Overview.css";
const Overview = () => {
// Overview Data
  const boxesData = [
    { id: 1, count: 23, label: "Active Tow Requests", color: "blue" },
    { id: 2, count: 12, label: "Pending Requests", color: "yellow" },
    { id: 3, count: 89, label: "Completed Today", color: "green" },
    { id: 4, count: 5, label: "Cancelled", color: "red" },
    { id: 5, count: 19, label: "Providers Online", color: "lightblue" },
  ];
  return (
    <>
      {/* Overview count section */}
      <div className="small-box-container">
        {boxesData.map((box) => (
          <div key={box.id} className={`small-box ${box.color}`}>
            <h2>{box.count}</h2>
            <p>{box.label}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Overview;
