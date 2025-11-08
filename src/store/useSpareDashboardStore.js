import { create } from "zustand";

export const useSpareDashboardStore = create((set) => ({
  // Overview Page State Managment
  /* ========================
     📊 Overview Card State
  ========================= */
  currentPeriod: "This Month",
  isCalendarOpen: false,
  calendarViewDate: new Date(),

  // --- Overview Actions ---
  setCurrentPeriod: (period) => set({ currentPeriod: period }),
  openCalendar: () => set({ isCalendarOpen: true }),
  closeCalendar: () => set({ isCalendarOpen: false }),
  setCalendarViewDate: (date) => set({ calendarViewDate: date }),

  /* ========================
     💳 Credit Spent Section
  ========================= */
  lineData: [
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
  ],

  barData: [
    { type: "Standard", credits: 3.4, color: "#FBBF24" },
    { type: "Premium", credits: 2.0, color: "#60A5FA" },
    { type: "Featured", credits: 1.6, color: "#10B981" },
  ],

  // --- Credit Spent Actions ---
  updateLineData: (newData) => set({ lineData: newData }),
  updateBarData: (newData) => set({ barData: newData }),

  // --- Metrics Data Page State Managment---
  metricsData: [
    {
      icon: "/SpareAssets/star.png",
      value: "97%",
      label: "Quality Score",
      ranking: "Top 5% in the segment",
      description:
        "Your average listing quality score ranks in the top 5% in your segment.",
      theme: "purple",
    },
    {
      icon: "/SpareAssets/verify.png",
      value: "100%",
      label: "Verified Listings",
      ranking: "Top 1% in the segment",
      description: "Your listings meet 100% of verification standards.",
      theme: "green",
    },
    {
      icon: "/SpareAssets/eye.png",
      value: "8%",
      label: "Exposure",
      ranking: "Top 1% in the segment",
      description: "Your listings get 8% more visibility.",
      theme: "yellow",
    },
    {
      icon: "/SpareAssets/listing.png",
      value: "2.97",
      label: "Leads per Listings",
      ranking: "Top 5% in the segment",
      description: "Your listings generate an average of 3 leads each.",
      theme: "blue",
    },
  ],

  // --- Actions ---
  setMetricsData: (newData) => set({ metricsData: newData }),

  /* -------------------- 🟠 Wallet Section State -------------------- */
  balanceData: [
    {
      currency: "AED",
      amount: 85200,
      change: 12.5,
      period: "last period",
      isPositive: true,
    },
    {
      currency: "USD",
      amount: 23150,
      change: 5.1,
      period: "last month",
      isPositive: false,
    },
    {
      currency: "EUR",
      amount: 75000,
      change: 0.0,
      period: "last week",
      isPositive: true,
    },
  ],

  actionButtons: [
    { title: "Top-Up Credits", icon: "/SpareAssets/TopUp.png" },
    { title: "Credits Calculator", icon: "/SpareAssets/Calculator.png" },
    { title: "Credits Consumption", icon: "/SpareAssets/Vector.png" },
  ],

  balanceIndex: 0,
  activeButton: "Top-Up Credits",

  setBalanceIndex: (index) => set({ balanceIndex: index }),
  setActiveButton: (title) => set({ activeButton: title }),
  nextBalance: () =>
    set((state) => ({
      balanceIndex: (state.balanceIndex + 1) % state.balanceData.length,
    })),

  // =================Listing Page State Managment ====================================
  /* ================= MyListings Section ================= */
  cars: [
    {
      id: 1,
      name: "Toyota Corolla - 2018",
      price: "AED 2,850",
      location: "Dubai",
      time: "7 hours ago",
      img: "/SpareAssets/Car.jpg",
    },
    {
      id: 2,
      name: "Nissan Sunny - 2020",
      price: "AED 3,200",
      location: "AbuDhabi",
      time: "7 hours ago",
      img: "/SpareAssets/Car.jpg",
    },
    {
      id: 3,
      name: "Honda Civic - 2019",
      price: "AED 3,500",
      location: "Sharjah",
      time: "7 hours ago",
      img: "/SpareAssets/Car.jpg",
    },
    {
      id: 4,
      name: "Kia Sportage - 2021",
      price: "AED 4,000",
      location: "Dubai",
      time: "7 hours ago",
      img: "/SpareAssets/Car.jpg",
    },
    {
      id: 5,
      name: "Hyundai Elantra - 2020",
      price: "AED 3,250",
      location: "Ajman",
      time: "7 hours ago",
      img: "/SpareAssets/Car.jpg",
    },
    {
      id: 6,
      name: "Mazda 6 - 2019",
      price: "AED 3,400",
      location: "Fujairah",
      time: "7 hours ago",
      img: "/SpareAssets/Car.jpg",
    },
  ],

  showCategory: false,
  showCondition: false,
  showDateRange: false,
  activeBtn: "promote",

  toggleCategory: () => set((state) => ({ showCategory: !state.showCategory })),
  toggleCondition: () =>
    set((state) => ({ showCondition: !state.showCondition })),
  toggleDateRange: () =>
    set((state) => ({ showDateRange: !state.showDateRange })),

  setActiveBtn: (btn) => set({ activeBtn: btn }),

  resetFilters: () =>
    set({
      showCategory: false,
      showCondition: false,
      showDateRange: false,
    }),

//===++++++++++++++========================= Report State Managment========++++++++++++++++====================
// Report Card
currentPeriod: "This Month",
  isCalendarOpen: false,
  calendarViewDate: new Date(),

  setCurrentPeriod: (period) => set({ currentPeriod: period }),
  openCalendar: () => set({ isCalendarOpen: true }),
  closeCalendar: () => set({ isCalendarOpen: false }),
  setCalendarViewDate: (date) => set({ calendarViewDate: date }),

  // --- Report Card ---
  reportPeriod: "Daily",
  allStatsData: {
    Daily: [
      {
        title: "Total views",
        value: "1,200",
        className: "yellow",
        icon: "/SpareAssets/eye.png",
      },
      {
        title: "Engagement Rate",
        value: "68.2%",
        className: "purple",
        icon: "/SpareAssets/Rate.png",
      },
      {
        title: "Inquiries",
        value: "1,222",
        className: "coral",
        icon: "/SpareAssets/Inquiries.png",
      },
      {
        title: "Conversation Rate",
        value: "14.8%",
        className: "green",
        icon: "/SpareAssets/Conversation.png",
      },
    ],
    Weekly: [
      {
        title: "Total views",
        value: "8,400",
        className: "yellow",
        icon: "/SpareAssets/eye.png",
      },
      {
        title: "Engagement Rate",
        value: "71.5%",
        className: "purple",
        icon: "/SpareAssets/Rate.png",
      },
      {
        title: "Inquiries",
        value: "5,500",
        className: "coral",
        icon: "/SpareAssets/Inquiries.png",
      },
      {
        title: "Conversation Rate",
        value: "16.1%",
        className: "green",
        icon: "/SpareAssets/Conversation.png",
      },
    ],
    Monthly: [
      {
        title: "Total views",
        value: "35,000",
        className: "yellow",
        icon: "/SpareAssets/eye.png",
      },
      {
        title: "Engagement Rate",
        value: "70.1%",
        className: "purple",
        icon: "/SpareAssets/Rate.png",
      },
      {
        title: "Inquiries",
        value: "21,000",
        className: "coral",
        icon: "/SpareAssets/Inquiries.png",
      },
      {
        title: "Conversation Rate",
        value: "15.5%",
        className: "green",
        icon: "/SpareAssets/Conversation.png",
      },
    ],
  },

  // --- Actions ---
  setReportPeriod: (period) => set({ reportPeriod: period }),
// Listing Performance Chart
/* ======================== 📈 Listing Performance Chart ======================== */
  activeToggle: "Views",
  chartDataSets: {
    Views: {
      label: "Total Views",
      color: "#876AFE",
      fillColor: "rgba(138, 43, 226, 0.15)",
      data: [80, 120, 95, 130, 110, 140, 125, 115, 135, 100, 145],
    },
    Engagement: {
      label: "Engagement Clicks",
      color: "rgba(255, 184, 0, 1)",
      fillColor: "rgba(255, 184, 0, 0.15)",
      data: [70, 85, 65, 80, 75, 95, 88, 79, 90, 72, 98],
    },
    Inquires: {
      label: "Total Inquiries",
      color: "rgba(56, 161, 105, 1)",
      fillColor: "rgba(56, 161, 105, 0.15)",
      data: [50, 60, 45, 65, 55, 75, 68, 58, 70, 52, 78],
    },
  },
  labels: [
    "20 Jun",
    "21 Jun",
    "22 Jun",
    "23 Jun",
    "24 Jun",
    "25 Jun",
    "26 Jun",
    "27 Jun",
    "28 Jun",
    "29 Jun",
    "30 Jun",
  ],
  setActiveToggle: (key) => set({ activeToggle: key }),

//   ====================Top Listing =======================
 // --- Existing States ---
  activeToggle: "Views",
  setActiveToggle: (toggle) => set({ activeToggle: toggle }),

  // --- 🆕 Top Listing Data ---
  listings: [
    {
      id: 1,
      title: "Toyota Corolla - 2018",
      location: "Dubai",
      price: "AED 8.5L",
      type: "Premium",
      impressions: "2,430",
      clicks: "89",
      leads: "12",
      status: "Active",
      image: "/SpareAssets/smallcar.png",
    },
    {
      id: 2,
      title: "Honda Civic - 2020",
      location: "Abu Dhabi",
      price: "AED 9.2L",
      type: "Standard",
      impressions: "1,980",
      clicks: "76",
      leads: "9",
      status: "Active",
      image: "/SpareAssets/smallcar.png",
    },
    {
      id: 3,
      title: "Hyundai Elantra - 2019",
      location: "Sharjah",
      price: "AED 7.8L",
      type: "Basic",
      impressions: "1,550",
      clicks: "54",
      leads: "7",
      status: "Inactive",
      image: "/SpareAssets/smallcar.png",
    },
    {
      id: 4,
      title: "Nissan Altima - 2021",
      location: "Dubai",
      price: "AED 10.2L",
      type: "Premium",
      impressions: "2,780",
      clicks: "102",
      leads: "14",
      status: "Active",
      image: "/SpareAssets/smallcar.png",
    },
  ],

  // --- 🆕 Promotion & ROI Data ---
  promotionData: {
    totalSpent: "AED 1555",
    dailyPromo: "On Daily Promotions",
    roiSummary: [
      {
        id: 1,
        title: "Extra Views",
        icon: "/SpareAssets/eye.png",
        barColor: "yellow",
        width: "78%",
        value: "+125",
        description: "78% increase from promoted listings",
      },
      {
        id: 2,
        title: "Extra Leads",
        icon: "/SpareAssets/Extraleads.png",
        barColor: "orange",
        width: "65%",
        value: "+342",
        description: "65% more inquiries than average",
      },
      {
        id: 3,
        title: "Engagement Boost",
        icon: "/SpareAssets/orange_arrow.png",
        barColor: "green",
        width: "100%",
        value: "+125%",
        description: "Significantly higher click-through rate",
      },
    ],
    estimatedROI: "286%",
    revenue: "$3,264",
  },

//   ===============================+++++++++Credit Page+++++++++++====================
// 🔹 Credit Page

  creditData: {
    totalCredits: 300,
    cost: "AED 999",
    billingCycle: "Every 3 Months",
    creditsRemaining: 175,
    creditsUsed: 125,
    plans: [
      { name: "Monthly Plan", credits: 300 },
      { name: "Quarterly Plan", credits: 500, active: true },
      { name: "Annual Plan", credits: 1200 },
    ],
  },

  // 🔹 Active Plan
  activePlan: "Quarterly Plan",

  // ✅ Actions
  setActivePlan: (plan) => set({ activePlan: plan }),

  updateCreditUsage: (used, remaining) =>
    set((state) => ({
      creditData: {
        ...state.creditData,
        creditsUsed: used,
        creditsRemaining: remaining,
      },
    })),

  setCreditPlans: (plans) =>
    set((state) => ({
      creditData: { ...state.creditData, plans },
    })),

//     Transaction 

  // --- Transactions state ---
  transactions: [
    { title: "Spare Parts", id: "123.456", credits: 200, status: "Complete", amount: "AED 200", payment: "Wallet" },
    { title: "Promotion", id: "123.789", credits: 180, status: "Pending", amount: "AED 180", payment: "Card" },
    { title: "Maintenance", id: "987.654", credits: 250, status: "Failed", amount: "AED 250", payment: "Wallet" },
    { title: "Accessories", id: "654.321", credits: 100, status: "Complete", amount: "AED 100", payment: "Cash" },
  ],

  // --- Actions ---
  setTransactions: (newTransactions) => set({ transactions: newTransactions }),
  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [...state.transactions, transaction],
    })),
// ======================Document Page=============================
// --- Document data ---
  documents: {
    tradeLicense: "XYZ",
    rtaApprovals: "XYZ",
    taxCertificate: "XYZ",
    insuranceCommercial: "XYZ",
    importExport: "XYZ",
    invoiceProof: "XYZ",
  },

  // --- Actions to update fields ---
  updateDocumentField: (field, value) =>
    set((state) => ({
      documents: {
        ...state.documents,
        [field]: value,
      },
    })),
}));
