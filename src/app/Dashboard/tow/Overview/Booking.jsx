"use client";
import React from "react";
import "./Booking.css";

const Booking = () => {
  const bookings = [
    {
      bookingId: "#1024",
      vehicleType: "Sedan",
      dateTime: "24 June 5:45 PM",
      clientDetails: ["AI Mansoori", "754515619"],
      towType: "Flatbed",
      pickupDropoff: "Marina → AI QUOZ",
      providerAssigned: "Ahmed(DUB-3421)",
      status: "Ongoing",
    },
    {
      bookingId: "#1025",
      vehicleType: "SUV",
      dateTime: "24 June 5:45 PM",
      clientDetails: ["AI Mansoori", "754515619"],
      towType: "MotorCycle",
      pickupDropoff: "AI QUOZ → Deira",
      providerAssigned: "- Not Assigned -",
      status: "Pending",
    },
    {
      bookingId: "#1026",
      vehicleType: "MotorCycle",
      dateTime: "24 June 5:45 PM",
      clientDetails: ["AI Mansoori", "754515619"],
      towType: "Regular",
      pickupDropoff: "Blur Dubai → Karama",
      providerAssigned: "Faisal - (DXB - 1187)",
      status: "Ongoing",
    },
    {
      bookingId: "#1027",
      vehicleType: "Hatchback",
      dateTime: "24 June 5:45 PM",
      clientDetails: ["AI Mansoori", "754515619"],
      towType: "Regular",
      pickupDropoff: "Blur Dubai → Karama",
      providerAssigned: "Faisal - (DXB - 1187)",
      status: "Ongoing",
    },
    {
      bookingId: "#1028",
      vehicleType: "LuxuryCar",
      dateTime: "24 June 5:45 PM",
      clientDetails: ["AI Mansoori", "754515619"],
      towType: "Regular",
      pickupDropoff: "Dubai Hills → DownTown",
      providerAssigned: "Ahmed - (DXB-5529)",
      status: "Completed",
    },
  ];

  return (
    <div className="booking-container">
      <h1 className="booking-title">Bookings</h1>
      <div className="table-wrapper">
        <table className="booking-table">
          <thead>
            <tr>
              <th>Booking Id</th>
              <th>Vehicle Type</th>
              <th>Date & Time</th>
              <th>Client Details</th>
              <th>Tow Type</th>
              <th>Pickup - Drop-off</th>
              <th>Provider Assigned</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr key={index}>
                <td data-label="Booking Id">{booking.bookingId}</td>
                <td data-label="Vehicle Type">{booking.vehicleType}</td>
                <td data-label="Date & Time">{booking.dateTime}</td>
                <td data-label="Client Details">
                  {booking.clientDetails.map((detail, i) => (
                    <div key={i}>{detail}</div>
                  ))}
                </td>
                <td data-label="Tow Type">{booking.towType}</td>
                <td data-label="Pickup - Drop-off">{booking.pickupDropoff}</td>
                <td data-label="Provider Assigned">
                  {booking.providerAssigned}
                </td>
                <td
                  data-label="Status"
                  className={`status ${booking.status.toLowerCase()}`}
                >
                  {booking.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Booking;
