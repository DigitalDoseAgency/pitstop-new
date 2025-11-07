"use client";
import React, { useState, useMemo, useCallback } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from "lucide-react";
import "./Overview.css";

// --- CARD DATA (Clouds from public folder) ---
const cardData = [
  { id: 1, title: "Credits Spent", iconUrl: "/SpareAssets/Leads1.png", cloudUrl: "/SpareAssets/SkyCloud.png", colorClass: "card-1" },
  { id: 2, title: "Published Listings", iconUrl: "/SpareAssets/PublishedListings.png", cloudUrl: "/SpareAssets/OrCloud.png", colorClass: "card-2" },
  { id: 3, title: "Live Listings", iconUrl: "/SpareAssets/LiveListings.png", colorClass: "card-3" },
  { id: 4, title: "Leads per Listing", iconUrl: "/SpareAssets/LiveListings.png", cloudUrl: "/SpareAssets/BrownC.png", colorClass: "card-4" },
  { id: 5, title: "Leads per Listing", iconUrl: "/SpareAssets/Leads.png", cloudUrl: "/SpareAssets/BrownC.png", colorClass: "card-5" },
  { id: 6, title: "Listings Clicks", iconUrl: "/SpareAssets/clicks.png", cloudUrl: "/SpareAssets/SkyCloud.png", colorClass: "card-6" },
  { id: 7, title: "Leads", iconUrl: "/SpareAssets/Leads.png", cloudUrl: "/SpareAssets/OrCloud.png", colorClass: "card-7" },
];

// --- METRIC DATA (safe length) ---
const periodData = {
  Today: [
    { value: 125, change: 1.2, isPositive: true },
    { value: 5, change: 0.5, isPositive: false },
    { value: 47, change: 2.1, isPositive: true },
    { value: 1, change: 0.2, isPositive: true },
    { value: 78, change: 1.5, isPositive: false },
    { value: 95, change: 0.8, isPositive: true },
    { value: 50, change: 0.9, isPositive: true },
  ],
  "This Week": [
    { value: 2500, change: 5.4, isPositive: false },
    { value: 87, change: 8.5, isPositive: true },
    { value: 473, change: 2.1, isPositive: false },
    { value: 12, change: 0.5, isPositive: true },
    { value: 1675, change: 8.4, isPositive: true },
    { value: 1902, change: 3.5, isPositive: false },
    { value: 520, change: 2.3, isPositive: true },
  ],
  "This Month": [
    { value: 12908, change: 5.4, isPositive: false },
    { value: 870, change: 8.5, isPositive: true },
    { value: 1678, change: 12.5, isPositive: false },
    { value: 120, change: 0.5, isPositive: true },
    { value: 16750, change: 8.4, isPositive: false },
    { value: 19020, change: 3.5, isPositive: true },
    { value: 7000, change: 1.2, isPositive: true },
  ],
};

// --- Calendar Component ---
const Calendar = ({ isOpen, onClose, currentViewDate, setCurrentViewDate }) => {
  const calendarDays = useMemo(() => {
    const year = currentViewDate.getFullYear();
    const month = currentViewDate.getMonth();
    const days = [];
    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startingDayOfWeek = firstDayOfMonth.getDay();

    for (let i = 0; i < startingDayOfWeek; i++) days.push(<div key={`empty-${i}`}></div>);

    const today = new Date().toDateString();
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isToday = today === date.toDateString();
      const dayClass = isToday ? "calendar-day today" : "calendar-day";
      days.push(<div key={day} className={dayClass}>{day}</div>);
    }
    return days;
  }, [currentViewDate]);

  const monthYearText = currentViewDate.toLocaleString("default", { month: "long", year: "numeric" });

  const navigateMonth = useCallback((dir) => {
    const newDate = new Date(currentViewDate.getTime());
    newDate.setMonth(currentViewDate.getMonth() + dir);
    setCurrentViewDate(newDate);
  }, [currentViewDate, setCurrentViewDate]);

  if (!isOpen) return null;

  return (
    <div className="calendar-overlay" onClick={onClose}>
      <div className="calendar-modal" onClick={(e) => e.stopPropagation()}>
        <div className="calendar-header">
          <button onClick={() => navigateMonth(-1)}><ChevronLeft /></button>
          <h3>{monthYearText}</h3>
          <button onClick={() => navigateMonth(1)}><ChevronRight /></button>
        </div>
        <div className="calendar-weekdays">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="calendar-grid">{calendarDays}</div>
        <div className="calendar-footer">
          <button className="close-btn" onClick={onClose}>
            <X /> Close
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Dashboard Card Component ---
const DashboardCard = ({ data = { value: 0, change: 0, isPositive: true }, card }) => {
  const arrowIcon = data.isPositive
    ? "/SpareAssets/ArrowRiseO.png"
    : "/SpareAssets/ArrowRiseO.png";

  const textClass = data.isPositive ? "positive" : "negative";

  return (
    <div className={`card ${card.colorClass}`}>
      {card.cloudUrl && <img src={card.cloudUrl} alt="cloud" className="cloud-img" />}
      <div className="card-header">
        <p>{card.title}</p>
        <div className="icon-circle">
          <img src={card.iconUrl} alt={card.title} className="icon-img" />
        </div>
      </div>
      <div className="card-value">{data.value.toLocaleString()}</div>
      <div className={`card-change ${textClass}`}>
        <img src={arrowIcon} alt="change-arrow" className="arrow-icon" />
        {data.change}%
        <span style={{ opacity: 0.7 }}> vs last period</span>
      </div>
    </div>
  );
};

// --- Main Component ---
const Overview = () => {
  const [currentPeriod, setCurrentPeriod] = useState("This Month");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [calendarViewDate, setCalendarViewDate] = useState(new Date());

  const metrics = useMemo(
    () => periodData[currentPeriod] || periodData["This Month"],
    [currentPeriod]
  );

  return (
    <div className="app-container">
      <header className="header">
        <h1>Overview</h1>
        <div className="filters">
          <div className="filter-buttons">
            {["Today", "This Week", "This Month"].map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPeriod(p)}
                className={currentPeriod === p ? "active" : ""}
              >
                {p}
              </button>
            ))}
          </div>
          <button
            className="calendar-button"
            onClick={() => setIsCalendarOpen(true)}
          >
            <CalendarIcon />
          </button>
        </div>
      </header>

      <div className="cards-grid">
        {cardData.map((card, i) => (
          <DashboardCard
            key={card.id}
            card={card}
            data={metrics[i] || { value: 0, change: 0, isPositive: true }}
          />
        ))}
      </div>

      <Calendar
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        currentViewDate={calendarViewDate}
        setCurrentViewDate={setCalendarViewDate}
      />
    </div>
  );
};

export default Overview;
