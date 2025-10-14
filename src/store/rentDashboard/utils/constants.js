// All dummy data for Credits dashboard
export const STATS_DATA = [
  { label: 'Credit Used', value: 147, color: 'rgba(105, 122, 206, 1)' },
  { label: 'Balance Credits', value: 1548, color: 'rgba(223, 180, 25, 1)' },
  { label: 'Premium', value: 27, color: 'rgba(102, 185, 139, 1)' },
  { label: 'Spotlight', value: 15, color: 'rgba(253, 141, 110, 1)' },
  { label: 'Boost', value: 37, color: 'rgba(105, 122, 206, 1)' },
];

export const CHART_DATA = {
  monthly: [
    { month: 'Jan', buy: 90, paid: 100 },
    { month: 'Feb', buy: 105, paid: 95 },
    { month: 'Mar', buy: 110, paid: 120 },
    { month: 'Apr', buy: 130, paid: 115 },
    { month: 'May', buy: 100, paid: 125 },
    { month: 'Jun', buy: 120, paid: 110 },
    { month: 'Jul', buy: 140, paid: 130 },
    { month: 'Aug', buy: 115, paid: 110 },
    { month: 'Sep', buy: 135, paid: 120 },
    { month: 'Oct', buy: 90, paid: 120 },
    { month: 'Nov', buy: 120, paid: 95 },
    { month: 'Dec', buy: 100, paid: 115 },
  ],
  weekly: [
    { month: 'Week 1', buy: 95, paid: 105 },
    { month: 'Week 2', buy: 110, paid: 100 },
    { month: 'Week 3', buy: 125, paid: 115 },
    { month: 'Week 4', buy: 140, paid: 130 },
  ],
  today: [
    { month: 'Morning', buy: 45, paid: 50 },
    { month: 'Afternoon', buy: 65, paid: 60 },
    { month: 'Evening', buy: 30, paid: 40 },
  ]
};

export const PROMOTION_DATA = {
  weekly: [
    { name: 'Premium', value: 58 },
    { name: 'Spotlight', value: 24 },
    { name: 'Boost', value: 18 },
  ],
  monthly: [
    { name: 'Premium', value: 65 },
    { name: 'Spotlight', value: 20 },
    { name: 'Boost', value: 15 },
  ],
  today: [
    { name: 'Premium', value: 45 },
    { name: 'Spotlight', value: 35 },
    { name: 'Boost', value: 20 },
  ]
};

export const TRANSACTIONS_DATA = {
  monthly: [
    { id: 1, type: 'Promotion', transactionId: '123456', deducted: 200, balance: 1340, status: 'Complete', payment: 'Wallet' },
    { id: 2, type: 'Car Listing', transactionId: '123457', deducted: 150, balance: 1190, status: 'Complete', payment: 'Wallet' },
    { id: 3, type: 'Bike listing', transactionId: '123458', deducted: 100, balance: 1090, status: 'Complete', payment: 'Wallet' },
  ],
  weekly: [
    { id: 1, type: 'Promotion', transactionId: '123459', deducted: 50, balance: 1490, status: 'Complete', payment: 'Wallet' },
    { id: 2, type: 'Car Listing', transactionId: '123460', deducted: 75, balance: 1415, status: 'Complete', payment: 'Wallet' },
  ],
  today: [
    { id: 1, type: 'Promotion', transactionId: '123461', deducted: 25, balance: 1523, status: 'Complete', payment: 'Wallet' },
  ]
};

export const DATE_RANGES = {
  today: 'From Today | To Today',
  weekly: 'From 20 June | To 27 June',
  monthly: 'From 20 June | To 20 July'
};

// utils/constants.js

// --- Time Period Definitions ---
export const TIME_PERIODS = ['Monthly', 'Quarterly', 'Yearly'];

// --- SHARED MOCK DATA (Doesn't change by period) ---
export const SHARED_DATA = {
    // Top Stats (Example, values are kept static for simplicity unless backend changes them)
    topStatsData: [
        { title: "Total Active Listings", value: "90", change: "-12%", isPositive: false, color: "blue", icon: "TrendingDown" },
        { title: "Conversion Rate (%)", value: "78%", change: "+12%", isPositive: true, color: "yellow", icon: "TrendingUp" },
        { title: "Total Clicks / Engagements", value: "165", change: "+12%", isPositive: true, color: "green", icon: "TrendingUp" },
        { title: "Average Booking Duration", value: "4", change: "-12%", isPositive: false, color: "red", icon: "TrendingDown" },
    ],
    // Quick Stats (Static)
    quickStats: [
        { label: "Average Booking Duration", value: "4.2 days", isPositive: true },
        { label: "Average Response Time", value: "2h 18m", isPositive: false },
        { label: "Cancellation Rate", value: "6.1%", isPositive: false },
        { label: "Repeat Customers", value: "34%", isPositive: true },
    ],
    // Ratings and Reviews (Static)
    ratingsSummary: { average: 4.5, totalReviews: 270 },
    ratingsBreakdown: [
        { label: '5+', count: 270, percent: 50 },
        { label: '4+', count: 180, percent: 35 },
        { label: '3+', count: 50, percent: 10 },
        { label: '2+', count: 20, percent: 3 },
        { label: '1+', count: 10, percent: 2 },
    ],
    recentReviews: [
        { name: "R John Doe", review: "Excellent service and comfortable", rating: 5, time: "2 hours" },
        { name: "R Rahul Sharma", review: "great experience highly recommended", rating: 5, time: "9 hours" },
    ],
};


// --- TIME-PERIOD SPECIFIC MOCK DATA (Will change on button click) ---

// Mapped to TIME_PERIODS[0]: 'Monthly'
const MONTHLY_DATA = {
    // Total Bookings (Line Chart) - Monthly
    totalBookingsLine: [
        { name: 'Jan', bookings: 240 }, { name: 'Feb', bookings: 139 }, { name: 'Mar', bookings: 980 },
        { name: 'Apr', bookings: 390 }, { name: 'May', bookings: 480 }, { name: 'Jun', bookings: 380 },
        { name: 'Jul', bookings: 430 }, { name: 'Aug', bookings: 540 }, { name: 'Sep', bookings: 400 },
        { name: 'Oct', bookings: 650 }, { name: 'Nov', bookings: 500 }, { name: 'Dec', bookings: 750 },
    ],
    // Inquiry vs Confirmed (Bar Chart) - Weekly
    inquiryVsConfirmedBar: [
        { name: 'M', inquiry: 1500, confirmed: 1000 }, { name: 'T', inquiry: 2200, confirmed: 1800 },
        { name: 'W', inquiry: 1800, confirmed: 1200 }, { name: 'T', inquiry: 2500, confirmed: 2000 },
        { name: 'F', inquiry: 1900, confirmed: 1400 }, { name: 'S', inquiry: 2800, confirmed: 2200 },
        { name: 'S', inquiry: 2000, confirmed: 1500 },
    ],
    // Booking Status Breakdown (Pie Chart)
    bookingStatusData: [
        { name: 'Confirmed', value: 197, color: '#A9F3C6' }, { name: 'Completed', value: 98, color: '#FFEC99' },
        { name: 'Pending', value: 50, color: '#97D5ED' }, { name: 'Cancelled', value: 50, color: '#FA93A2' },
    ],
    // Financial Overview
    financialData: [
        { title: "Total Earnings", value: "AED 98520", change: "+12 % from last month", isPositive: true, icon: "DollarSign" },
        { title: "Pending payouts", value: "AED 8520", change: "Next Payout in 3 days", isPositive: false, icon: "History" },
        { title: "Average earning per booking", value: "AED 267", change: "+5% improvement", isPositive: true, icon: "BarChart4" },
        { title: "Commission Paid", value: "AED 5520", change: "+15 % platform fee", isPositive: false, icon: "Percent" },
    ],
    // Earnings per Vehicle (Table Data)
    earningsTableData: [
        { vehicle: "Sedan", bookings: 206, revenue: "AED 4000", ratings: 4.8 },
        { vehicle: "Toyota", bookings: 490, revenue: "AED 3200", ratings: 4.9 },
        { vehicle: "Honda", bookings: 128, revenue: "AED 1300", ratings: 4.4 },
        { vehicle: "SUV-700", bookings: 76, revenue: "AED 990", ratings: 4.0 },
    ],
    // Utilization % (Bar List)
    utilizationData: [
        { vehicle: "BMW", percentage: 90 }, { vehicle: "AUDI", percentage: 75 },
        { vehicle: "MERCEDES", percentage: 60 }, { vehicle: "TOYOTA", percentage: 45 },
    ],
};

// Mapped to TIME_PERIODS[1]: 'Quarterly'
const QUARTERLY_DATA = {
    totalBookingsLine: [
        { name: 'Q1', bookings: 1200 }, { name: 'Q2', bookings: 1500 },
        { name: 'Q3', bookings: 1800 }, { name: 'Q4', bookings: 2100 },
    ],
    inquiryVsConfirmedBar: [
        { name: 'W1', inquiry: 5000, confirmed: 3500 }, { name: 'W2', inquiry: 6000, confirmed: 4500 },
        { name: 'W3', inquiry: 7000, confirmed: 5000 }, { name: 'W4', inquiry: 8000, confirmed: 6500 },
    ],
    bookingStatusData: [
        { name: 'Confirmed', value: 550, color: '#A9F3C6' }, { name: 'Completed', value: 200, color: '#FFEC99' },
        { name: 'Pending', value: 100, color: '#97D5ED' }, { name: 'Cancelled', value: 80, color: '#FA93A2' },
    ],
    financialData: [
        { title: "Total Earnings", value: "AED 250k", change: "+5 % from last quarter", isPositive: true, icon: "DollarSign" },
        { title: "Pending payouts", value: "AED 15k", change: "Next Payout in 15 days", isPositive: false, icon: "History" },
        { title: "Average earning per booking", value: "AED 280", change: "+2% improvement", isPositive: true, icon: "BarChart4" },
        { title: "Commission Paid", value: "AED 10k", change: "+10 % platform fee", isPositive: false, icon: "Percent" },
    ],
    earningsTableData: [
        { vehicle: "Sedan", bookings: 600, revenue: "AED 12k", ratings: 4.7 },
        { vehicle: "Toyota", bookings: 800, revenue: "AED 10k", ratings: 4.8 },
        { vehicle: "Honda", bookings: 400, revenue: "AED 6k", ratings: 4.5 },
        { vehicle: "SUV-700", bookings: 250, revenue: "AED 4k", ratings: 4.1 },
    ],
    utilizationData: [
        { vehicle: "BMW", percentage: 80 }, { vehicle: "AUDI", percentage: 70 },
        { vehicle: "MERCEDES", percentage: 95 }, { vehicle: "TOYOTA", percentage: 50 },
    ],
};

// Mapped to TIME_PERIODS[2]: 'Yearly'
const YEARLY_DATA = {
    totalBookingsLine: [
        { name: '2022', bookings: 8000 }, { name: '2023', bookings: 12000 },
        { name: '2024', bookings: 15000 },
    ],
    inquiryVsConfirmedBar: [
        { name: 'Q1', inquiry: 20000, confirmed: 15000 }, { name: 'Q2', inquiry: 25000, confirmed: 18000 },
        { name: 'Q3', inquiry: 30000, confirmed: 22000 }, { name: 'Q4', inquiry: 35000, confirmed: 28000 },
    ],
    bookingStatusData: [
        { name: 'Confirmed', value: 8000, color: '#A9F3C6' }, { name: 'Completed', value: 4000, color: '#FFEC99' },
        { name: 'Pending', value: 1500, color: '#97D5ED' }, { name: 'Cancelled', value: 1000, color: '#FA93A2' },
    ],
    financialData: [
        { title: "Total Earnings", value: "AED 1.2M", change: "+25 % from last year", isPositive: true, icon: "DollarSign" },
        { title: "Pending payouts", value: "AED 50k", change: "Payout every month", isPositive: false, icon: "History" },
        { title: "Average earning per booking", value: "AED 300", change: "+10% improvement", isPositive: true, icon: "BarChart4" },
        { title: "Commission Paid", value: "AED 80k", change: "+8 % platform fee", isPositive: false, icon: "Percent" },
    ],
    earningsTableData: [
        { vehicle: "Sedan", bookings: 2500, revenue: "AED 80k", ratings: 4.6 },
        { vehicle: "Toyota", bookings: 4000, revenue: "AED 75k", ratings: 4.9 },
        { vehicle: "Honda", bookings: 1500, revenue: "AED 40k", ratings: 4.4 },
        { vehicle: "SUV-700", bookings: 1000, revenue: "AED 30k", ratings: 4.0 },
    ],
    utilizationData: [
        { vehicle: "BMW", percentage: 95 }, { vehicle: "AUDI", percentage: 85 },
        { vehicle: "MERCEDES", percentage: 70 }, { vehicle: "TOYOTA", percentage: 60 },
    ],
};

export const PERIOD_MAPPING = {
    'monthly': MONTHLY_DATA,
    'quarterly': QUARTERLY_DATA,
    'yearly': YEARLY_DATA,
};



//MyListings Table

/**
 * --- MOCK DATA for the Dashboard Store ---
 * This data structure mirrors what you would typically receive from a REST API endpoint.
 * When integrating the backend, these constants will be replaced by actual API fetch calls.
 */

// Full list of listings for the table view
export const MOCK_LISTINGS_DATA = [
    { id: 'L001', title: '2022 Mercedes Benz G63 AMG', type: 'Rentals', views: 589, status: 'Active', leads: 147 },
    { id: 'L002', title: '2020 Rolls Royce Ghost', type: 'Rentals', views: 168, status: 'Active', leads: 31 },
    { id: 'L003', title: '2019 Ferrari 488 GTB', type: 'Sales', views: 210, status: 'Pending', leads: 25 },
    { id: 'L004', title: '2023 Porsche 911 Turbo S', type: 'Rentals', views: 59, status: 'Pending', leads: 12 },
    { id: 'L005', title: '2024 Lamborghini Urus', type: 'Sales', views: 46, status: 'Active', leads: 9 },
    { id: 'L006', title: '2016 Bentley Continental GT', type: 'Rentals', views: 187, status: 'Expired', leads: 40 },
    { id: 'L007', title: '2021 BMW M4 Competition', type: 'Sales', views: 270, status: 'Pending', leads: 55 },
    { id: 'L008', title: '2018 Aston Martin DB11', type: 'Rentals', views: 328, status: 'Expired', leads: 70 },
];

// Detailed data for a specific listing (used in ListingDetails component)
export const MOCK_LISTING_DETAILS = {
    id: 'L001', 
    title: '2022 Mercedes Benz G63 AMG', 
    model: 'G63 AMG',
    year: 2022,
    price: 'AED 12,500 / month', // Example price format
    status: 'Active',
    statusDate: '2024-04-25',
    daysActive: 40,
    views: 589,
    inquiries: 147,
    engagement: 59,
    bookings: 23,
    imageUrl: "https://placehold.co/400x250/1a237e/FFFFFF/png?text=Mercedes+G63+Image",
    isInspected: true, // Example of boolean flag
    availableCredits: 450,
    
    // Key-Value specifications
    specs: { 
        mileage: '7,000 Km', 
        fuel: 'Petrol', 
        owner: '1st Owner', 
        transmission: 'Automatic', 
        seats: '5 Seats' 
    },
    
    // Data for the Gauge Charts
    gaugeData: [
        { label: 'Energy', percent: 85, color: '#fca311', text: '45%' },
        { label: 'Range', percent: 60, text: '157K%', color: '#fca311' }, 
        { label: 'Break fluid', percent: 9, color: '#5C6BC0', text: 'Low' },
        { label: 'Tire Wear', percent: 25, color: '#fca311', text: 'OK' },
    ],

    // Mock trend percentages for display (static, but could come from a details endpoint)
    mockTrend: {
        views: "+11.01%",
        inquiries: "+6.08%",
        engagement: "+2.67%",
        bookings: "+6.08%",
    },

    // Placeholder data for Pie Chart/Graphs mentioned in the prompt (not rendered yet)
    // This demonstrates where to put related data.
    analytics: {
        pieChartData: [
            { name: 'Mobile', value: 400 },
            { name: 'Desktop', value: 300 },
            { name: 'Tablet', value: 300 },
        ],
        viewsHistory: [/* time series data */]
    }
};




//overview
// All dummy data for the dashboard
export const DASHBOARD_CONSTANTS = {
  // Time period data
  TIME_PERIODS: ['Today', 'This Week', 'This Month'],
  
  // Stats Cards Data
  STATS_CARDS: [
    { number: "23", title: "Active Listings", color: "var(--pitstop-blue)" },
    { number: "680", title: "Total Impressions", color: "var(--pitstop-yellow)" },
    { number: "1,230", title: "Total Clicks", color: "var(--pitstop-green)" },
    { number: "15", title: "Shared", color: "var(--pitstop-red)" },
    { number: "37", title: "Saved", color: "var(--pitstop-purple)" }
  ],

  // Quality Metrics Data
  QUALITY_METRICS: [
    {
      value: "97%",
      label: "Quality Score",
      details: [
        { label: "Top 5 in the segment", value: "98%", color: "blue" },
        { label: "What great looks like", value: "100%", color: "green" },
      ],
    },
    {
      value: "100%",
      label: "Verified Listings",
      details: [
        { label: "Top 5 in the segment", value: "100%", color: "blue" },
        { label: "What great looks like", value: "100%", color: "green" },
      ],
    },
    {
      value: "8%",
      label: "Exposure",
      details: [
        { label: "Top 5 in the segment", value: "1%", color: "blue" },
        { label: "What great looks like", value: "27%", color: "green" },
      ],
    },
    {
      value: "2.9",
      label: "Leads per Listings",
      details: [
        { label: "Top 5 in the segment", value: "1.24", color: "blue" },
        { label: "What great looks like", value: "4.93", color: "green" },
      ],
    },
  ],

  // Reminders Data
  REMINDERS: [
    'Rental booking #2481 ends today at 6 PM.',
    'Insurance for Nissan Patrol rental expires Sep 28.',
    'Toyota Corolla rental listing ends in 4 days.',
    'Vehicle registration for SUV D-98213 due in 5 days.',
    'Scheduled maintenance for Kia Sportage rental on Sep 22.',
  ],

  // Calendar Data
  CALENDAR_BOOKED_DAYS: [12, 13, 14, 15, 24, 25, 26],
};

// Time-based data that changes with period selection
export const TIME_PERIOD_DATA = {
  'Today': {
    earnings: {
      lifetime: 'AED 71,908',
      currentPeriod: 'AED 950',
      comparison: '+15.2% vs yesterday',
    },
    recentBookings: [
      { car: 'Hyundai Verna - 2023', bookingId: 'XXX1444', amount: 'AED 500', location: 'Abu Dhabi', date: 'Oct 9 - Oct 9', customer: 'Alice Johnson', status: 'Confirmed' },
    ],
    pendingBookings: [
      { id: 1, car: 'Hyundai Verna', departure: 'Sunny Apartment', date: '13 Sep - 14 Sep' },
    ],
  },
  'This Week': {
    earnings: {
      lifetime: 'AED 71,908',
      currentPeriod: 'AED 4,120',
      comparison: '-5.1% vs last week',
    },
    recentBookings: [
      { car: 'Honda City - 2020', bookingId: 'XXX1234', amount: 'AED 450', location: 'Abu Dhabi', date: '13 Sep - 14 Sep', customer: 'John Doe', status: 'Confirmed' },
      { car: 'Suzuki Swift - 2022', bookingId: 'XXX5678', amount: 'AED 380', location: 'Dubai', date: '24 Sep - 26 Sep', customer: 'Jane Smith', status: 'Confirmed' },
    ],
    pendingBookings: [
      { id: 1, car: 'Hyundai Verna', departure: 'Sunny Apartment', date: '13 Sep - 14 Sep' },
      { id: 2, car: 'Kia Sportage', departure: 'City Center', date: '15 Sep - 16 Sep' },
    ],
  },
  'This Month': {
    earnings: {
      lifetime: 'AED 71,908',
      currentPeriod: 'AED 8,302',
      comparison: '+2.5% vs last month',
    },
    recentBookings: [
      { car: 'Honda City - 2020', bookingId: 'XXX1234', amount: 'AED 450', location: 'Abu Dhabi', date: '13 Sep - 14 Sep', customer: 'John Doe', status: 'Confirmed' },
      { car: 'Suzuki Swift - 2022', bookingId: 'XXX5678', amount: 'AED 380', location: 'Dubai', date: '24 Sep - 26 Sep', customer: 'Jane Smith', status: 'Confirmed' },
      { car: 'Toyota Corolla - 2021', bookingId: 'XXX9012', amount: 'AED 500', location: 'Sharjah', date: '12 Sep - 15 Sep', customer: 'David Lee', status: 'Confirmed' },
    ],
    pendingBookings: [
      { id: 1, car: 'Hyundai Verna', departure: 'Sunny Apartment', date: '13 Sep - 14 Sep' },
      { id: 2, car: 'Hyundai Verna', departure: 'Sunny Apartment', date: '13 Sep - 14 Sep' },
    ],
  },
};