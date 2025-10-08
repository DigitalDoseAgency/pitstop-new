import React from "react";
import Overview from "./Overview.jsx"
import BookingOverview from "./BookingOverview.jsx";
import BookingStatus from "./BookingStatus.jsx";
import Booking from "./Booking.jsx";
export default function Page() {
  return (
    <>
    <div>
      <Overview/>
      </div>
      {/* Booking Overview */}
      <div>
        <BookingOverview />
      </div>

      <div>
        <BookingStatus />
      </div>
      <div>
        <Booking />
      </div>
    </>
  );
}
