"use client";
import Report from "./Report";
import Activity from "./Activity.jsx";
import RequestAnalysis from "./RequestAnalysis.jsx";
import BookingPerformance from "./BookingPerformance.jsx";
export default function Page() {
  return (
    <>
      <div>
        <div>
          <Report />
        </div>
        <div>
          <Activity />
        </div>
        <div>
          <RequestAnalysis />
        </div>
        <div>
          <BookingPerformance/>
        </div>
      </div>
    </>
  );
}
