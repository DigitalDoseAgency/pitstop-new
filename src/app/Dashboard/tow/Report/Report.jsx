import React from "react";
import "./Report.css";

const boxesData = [
  { id: 1, text: "Total Tow Request Completed", number: 23, color: "#DFB419" },
  { id: 2, text: "Completion Rate", number: "78%", color: "#697ACE" },
  { id: 3, text: "Average Service Value(AED)", number: 165, color: "#66B98B" },
  { id: 4, text: "Total Bookings (This Month)", number: 89, color: "#DFB419" },
  { id: 5, text: "Cancellation Rate", number: "4%", color: "#697ACE" },
];

export default function Page() {
  return (
    <div className="report-page"> {/* Wrap everything in one parent */}
      <div className="header">
        <h1>Report</h1>
      </div>

      <div className="report-container">
        {boxesData.map((box) => (
          <div
            key={box.id}
            className="report-box"
            style={{ backgroundColor: box.color }}
          >
            <h2>{box.number}</h2>
            <p>{box.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
