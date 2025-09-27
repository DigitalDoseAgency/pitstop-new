'use client'
import React, { useState } from 'react'
import style from './myAds.module.css'
import Activity from './Tabs/Activity/Activity';
import Transaction from './Tabs/Transaction/Transaction';

const MyAds = () => {
  const [activeTab, setActiveTab] = useState(1);

  const tabs = [
    { id: 1, label: "Activity" },
    { id: 2, label: "Transaction" }
  ];

  // single stats object (summary + listings)
  const stats = {
    summary: [
      { id: 1, title: "Total Listings", value: "12", change: "+8%" },
      { id: 2, title: "Total Impressions", value: "4.2K", change: "+12%" },
      { id: 3, title: "Total Clicks", value: "1,247", change: "-5%" },
      { id: 4, title: "Total Leads", value: "89", change: "+15%" }
    ],
    listings: [
      {
        id: 101,
        title: "Toyota Corolla",
        year: 2018,
        location: "Dubai",
        price: "AED 8.5 L.",
        variant: "Premium",
        impressions: 2430,
        clicks: 89,
        leads: 12,
        lastViewed: "2h ago",
        badges: ["New Lead", "Featured"],
        image: "/images/toyota-corolla-2018.jpg"
      },
      {
        id: 102,
        title: "Honda City",
        year: 2020,
        location: "Abu Dhabi",
        price: "AED 10.2 L.",
        variant: "Basic",
        impressions: 1847,
        clicks: 52,
        leads: 8,
        lastViewed: "5h ago",
        badges: ["New Lead", "Featured"],
        image: "/images/honda-city-2020-red.jpg"
      },
      {
        id: 103,
        title: "Honda City",
        year: 2020,
        location: "Abu Dhabi",
        price: "AED 10.2 L.",
        variant: "Basic",
        impressions: 1847,
        clicks: 52,
        leads: 8,
        lastViewed: "5h ago",
        badges: ["Expiring Soon"],
        image: "/images/honda-city-2020-silver.jpg"
      },
      {
        id: 104,
        title: "Honda City",
        year: 2020,
        location: "Abu Dhabi",
        price: "AED 10.2 L.",
        variant: "Basic",
        impressions: 1847,
        clicks: 52,
        leads: 8,
        lastViewed: "5h ago",
        badges: ["Expiring Soon"],
        image: "/images/honda-city-2020-silver.jpg"
      }
    ]
  };

  // data/transactionStats.js
  const transactionStats = {
    summary: [
      { id: 1, title: "Total Paid", value: "AED 12,400", amount: 12400, change: "+8%" },
      { id: 2, title: "Total Transaction", value: "23", amount: 23, change: "+12%" },
      { id: 3, title: "Pending Refunds", value: "1", amount: 1, change: "1%" }
    ],

    transactions: [
      {
        id: "tx_001",
        dateISO: "2025-08-11T14:30:00Z",
        dateLabel: "11 Aug 2025",
        timeLabel: "14:30",
        transactionId: "xxx123",
        descriptionTitle: "Toyota Corolla",
        descriptionSub: "BK-00324",
        promotionType: "Premium",
        amount: 789,
        displayAmount: "AED 789",
        status: "Completed"
      },
      {
        id: "tx_002",
        dateISO: "2025-08-11T13:15:00Z",
        dateLabel: "11 Aug 2025",
        timeLabel: "13:15",
        transactionId: "xxx124",
        descriptionTitle: "Honda City",
        descriptionSub: "BK-00721",
        promotionType: "Featured",
        amount: 650,
        displayAmount: "AED 650",
        status: "Completed"
      },
      {
        id: "tx_003",
        dateISO: "2025-08-10T10:05:00Z",
        dateLabel: "10 Aug 2025",
        timeLabel: "10:05",
        transactionId: "xxx125",
        descriptionTitle: "Nissan Sunny",
        descriptionSub: "BK-00111",
        promotionType: "Sponsored",
        amount: 420,
        displayAmount: "AED 420",
        status: "Refunded"
      },
      {
        id: "tx_004",
        dateISO: "2025-08-09T09:45:00Z",
        dateLabel: "09 Aug 2025",
        timeLabel: "09:45",
        transactionId: "xxx126",
        descriptionTitle: "Toyota Corolla",
        descriptionSub: "BK-00324",
        promotionType: "Premium",
        amount: 789,
        displayAmount: "AED 789",
        status: "Completed"
      },
      {
        id: "tx_005",
        dateISO: "2025-08-08T16:20:00Z",
        dateLabel: "08 Aug 2025",
        timeLabel: "16:20",
        transactionId: "xxx127",
        descriptionTitle: "Honda City",
        descriptionSub: "BK-00999",
        promotionType: "Premium",
        amount: 789,
        displayAmount: "AED 789",
        status: "Pending"
      },
      {
        id: "tx_006",
        dateISO: "2025-08-07T11:00:00Z",
        dateLabel: "07 Aug 2025",
        timeLabel: "11:00",
        transactionId: "xxx128",
        descriptionTitle: "Toyota Corolla",
        descriptionSub: "BK-00456",
        promotionType: "Featured",
        amount: 560,
        displayAmount: "AED 560",
        status: "Completed"
      },
      {
        id: "tx_007",
        dateISO: "2025-08-06T09:30:00Z",
        dateLabel: "06 Aug 2025",
        timeLabel: "09:30",
        transactionId: "xxx129",
        descriptionTitle: "Honda Civic",
        descriptionSub: "BK-00888",
        promotionType: "Sponsored",
        amount: 1200,
        displayAmount: "AED 1,200",
        status: "Completed"
      },
      {
        id: "tx_008",
        dateISO: "2025-08-05T15:10:00Z",
        dateLabel: "05 Aug 2025",
        timeLabel: "15:10",
        transactionId: "xxx130",
        descriptionTitle: "Suzuki Swift",
        descriptionSub: "BK-00555",
        promotionType: "Premium",
        amount: 300,
        displayAmount: "AED 300",
        status: "Refunded"
      }
    ]
  };


  return (
    <main className={style.myAdsSection}>
      <h1>My Ads</h1>

      <ul className={style.tabList}>
        {tabs.map((e) => (
          <li
            key={e.id}
            onClick={() => setActiveTab(e.id)}
            className={`${style.tabItem} ${activeTab === e.id ? style.active : ''}`}
          >
            {e.label}
          </li>
        ))}
      </ul>

      <div className={style.tabsSection}>
        {activeTab === 1 && <Activity data={stats} />}
        {activeTab === 2 && <Transaction data={transactionStats} />}
      </div>
    </main>
  );
}

export default MyAds;
