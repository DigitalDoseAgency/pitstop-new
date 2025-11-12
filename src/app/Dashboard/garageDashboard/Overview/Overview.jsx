"use client";
import "./Overview.css";
import Image from "next/image";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import useGarageDashboardStore from "@/store/useGarageDashboardStore";

const Overview = () => {
  const {
    selectedPeriod,
    showCalendar,
    selectedDate,
    data,
    setSelectedPeriod,
    toggleCalendar,
    setSelectedDate,
  } = useGarageDashboardStore();

  const current = data[selectedPeriod];

  const metricCards = [
    {
      title: "Active Garages",
      valueKey: "activeGarages",
      color: "yellow",
      icon: "/GarageAssests/ArrowRise.png",
      smallIcon: "/GarageAssests/SArrow.png",
      change: "12.5% vs last month",
    },
    {
      title: "Total Impressions",
      valueKey: "impressions",
      color: "purple",
      icon: "/GarageAssests/ArrowRise.png",
      smallIcon: "/GarageAssests/SArrow.png",
      change: "8.5% vs last month",
    },
    {
      title: "Total Clicks",
      valueKey: "clicks",
      color: "green",
      icon: "/GarageAssests/ArrowRise.png",
      smallIcon: "/GarageAssests/SArrow.png",
      change: "12.5% vs last month",
    },
    {
      title: "Click-Through Rate",
      valueKey: "ctr",
      color: "red",
      icon: "/GarageAssests/ArrowRise.png",
      smallIcon: "/GarageAssests/SArrow.png",
      change: "0.5% vs last month",
    },
  ];

  const engagementCards = [
    {
      title: "Phone Calls",
      valueKey: "phoneCalls",
      color: "pink",
      icon: "/GarageAssests/Call.png",
      smallIcon: "/GarageAssests/PArrow.png",
      change: "12.5% vs last month",
    },
    {
      title: "WhatsApp Messages",
      valueKey: "whatsapp",
      color: "beige",
      icon: "/GarageAssests/Message.png",
      smallIcon: "/GarageAssests/WArrow.png",
      change: "14.5% vs last month",
    },
    {
      title: "Get Directions",
      valueKey: "directions",
      color: "light-red",
      icon: "/GarageAssests/Direction.png",
      smallIcon: "/GarageAssests/GArrow.png",
      change: "12.5% vs last month",
    },
  ];

  return (
    <div className="overview-container">
      {/* Header */}
      <div className="overview-header">
        <div className="Overview-title">
          <h2>Garage Overview</h2>
          <p>Monitor your garage performance and engagement</p>
        </div>

        <div className="overview-buttons">
          {["Today", "This Week", "This Month"].map((btn) => (
            <button
              key={btn}
              className={`btn ${selectedPeriod === btn ? "active" : ""}`}
              onClick={() => setSelectedPeriod(btn)}
            >
              {btn}
            </button>
          ))}
        </div>

        <div className="calendar-wrapper">
          <button className="calendar-btn" onClick={toggleCalendar}>
            <Image
              src="/GarageAssests/calender.png"
              alt="Calendar icon"
              width={24}
              height={24}
            />
          </button>

          {showCalendar && (
            <div className="calendar-popup">
              <Calendar onChange={setSelectedDate} value={selectedDate} />
            </div>
          )}
        </div>
      </div>

      {/* Metric Cards */}
      <div className="metric-card-container">
        {metricCards.map((card) => (
          <div className={`metric-card ${card.color}`} key={card.title}>
            <div className="card-top">
              <h3>{card.title}</h3>
              <Image
                src={card.icon}
                alt={card.title}
                width={24}
                height={24}
                className="card-icon"
              />
            </div>
            <h1 className="card-value">{current[card.valueKey]}</h1>
            <p className="card-change">
              <Image
                src={card.smallIcon}
                alt="Change icon"
                width={12}
                height={12}
              />
              {card.change}
            </p>
          </div>
        ))}
      </div>

      {/* Engagement Cards */}
      <h3 className="engagement-title">Engagement Metrics</h3>
      <div className="engagement-card-container">
        {engagementCards.map((card) => (
          <div className={`engagement-card ${card.color}`} key={card.title}>
            <div className="card-top">
              <h3>{card.title}</h3>
              <Image src={card.icon} alt={card.title} width={24} height={24} />
            </div>
            <h1 className="card-value">{current[card.valueKey]}</h1>
            <p className="card-change">
              <Image
                src={card.smallIcon}
                alt="Change icon"
                width={12}
                height={12}
              />
              {card.change}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Overview;
