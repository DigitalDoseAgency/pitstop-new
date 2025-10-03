"use client";

import styles from './ReportContent.module.css';
import LineGraph from './LineGraph';
import BarChartComponent from './BarChartComponent';
import UtilGraph from './UtilGraph';

import { 
  ChevronDown, 
  Download, 
  Upload, 
  Share2, 
  Star,
  DollarSign, 
  History, 
  BarChart4, 
  Percent,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'; 

// Recharts imports for the pie chart
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

// --- New Data for Booking Status Breakdown (from image) ---
const bookingStatusData = [
  // Confirmed (Light Green)
  { name: 'Confirmed', value: 197, color: '#A9F3C6' }, 
  // Completed (Yellow)
  { name: 'Completed', value: 98, color: '#FFEC99' }, 
  // Pending (Light Blue)
  { name: 'Pending', value: 50, color: '#97D5ED' },   
  // Cancelled (Pink/Red)
  { name: 'Cancelled', value: 50, color: '#FA93A2' }, 
];
const TOTAL_BOOKINGS = bookingStatusData.reduce((sum, entry) => sum + entry.value, 0); // 395 (Close to 394 in image)

// Chart segment colors (used for both chart cells and legend dots)
const CHART_COLORS = ['#A9F3C6', '#FFEC99', '#97D5ED', '#FA93A2']; 

// Booking Chart Component (Customized Pie Chart)
const BookingChart = ({ data, total }) => {
    return (
        <div className={styles.bookingChartContainer}>
            <div className={styles.chartArea}>
                <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={90}
                            paddingAngle={5}
                            dataKey="value"
                            startAngle={90}
                            endAngle={450}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} stroke="white" strokeWidth={3} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                {/* Custom Center Text */}
                <div className={styles.chartCenterText}>
                    <div className={styles.centerValue}>{total}</div>
                    <div className={styles.centerLabel}>Bookings</div>
                </div>
            </div>

            {/* Legend (to match the image layout) */}
            <div className={styles.chartLegendCustom}>
                {data.map((entry, index) => (
                    <div key={`legend-${index}`} className={styles.legendItemCustom}>
                        {/* Dot uses the light shade from CHART_COLORS */}
                        <div className={styles.legendDot} style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}></div>
                        {/* Label uses the light shade which is styled by CSS to be darker */}
                        <span className={styles.legendLabel} style={{ color: CHART_COLORS[index % CHART_COLORS.length] }}>{entry.name}</span>
                        {/* Value is the booking count */}
                        <span className={styles.legendValue}>{entry.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};


// --- Existing Mock Data (Kept for completeness) ---

const topStatsData = [
    { title: "Total Active Listings", value: "90", change: "-12%", isPositive: false, color: "blue", icon: <TrendingDown size={16} /> },
    { title: "Conversion Rate (%)", value: "78%", change: "+12%", isPositive: true, color: "yellow", icon: <TrendingUp size={16} /> },
    { title: "Total Clicks / Engagements", value: "165", change: "+12%", isPositive: true, color: "green", icon: <TrendingUp size={16} /> },
    { title: "Average Booking Duration", value: "4", change: "-12%", isPositive: false, color: "red", icon: <TrendingDown size={16} /> },
];

const financialData = [
  { 
    title: "Total Earnings", 
    value: "AED 98520", 
    change: "+12 % from last month", 
    isPositive: true, 
    detail: <DollarSign size={20} />, 
    detailDesc: ""
  },
  { 
    title: "Pending payouts", 
    value: "AED 8520", 
    change: "Next Payout in 3 days", 
    isPositive: false, 
    detail: <History size={20} />, 
    detailDesc: ""
  },
  { 
    title: "Average earning per booking", 
    value: "AED 267", 
    change: "+5% improvement", 
    isPositive: true, 
    detail: <BarChart4 size={20} />, 
    detailDesc: ""
  },
  { 
    title: "Commission Paid", 
    value: "AED 5520", 
    change: "+15 % platform fee", 
    isPositive: false, 
    detail: <Percent size={20} />, 
    detailDesc: ""
  },
];

const quickStats = [
  { label: "Average Booking Duration", value: "4.2 days", isPositive: true },
  { label: "Average Response Time", value: "2h 18m", isPositive: false },
  { label: "Cancellation Rate", value: "6.1%", isPositive: false },
  { label: "Repeat Customers", value: "34%", isPositive: true },
];

const earningsTableData = [
  { vehicle: "Sedan", bookings: 206, revenue: "AED 4000", ratings: 4.8 },
  { vehicle: "Toyota", bookings: 490, revenue: "AED 3200", ratings: 4.9 },
  { vehicle: "Honda", bookings: 128, revenue: "AED 1300", ratings: 4.4 },
  { vehicle: "SUV-700", bookings: 76, revenue: "AED 990", ratings: 4.0 },
  { vehicle: "Kia", bookings: 55, revenue: "AED 800", ratings: 4.1 },
  { vehicle: "Ford", bookings: 40, revenue: "AED 750", ratings: 4.5 },
];

const ratingsData = [
  { label: '5+', count: 270, percent: 50 },
  { label: '4+', count: 180, percent: 35 },
  { label: '3+', count: 50, percent: 10 },
  { label: '2+', count: 20, percent: 3 },
  { label: '1+', count: 10, percent: 2 },
];

const utilizationData = [
  { vehicle: "BMW", percentage: 90 },
  { vehicle: "AUDI", percentage: 75 },
  { vehicle: "JAZZ", percentage: 60 },
  { vehicle: "Tesla", percentage: 40 },
  { vehicle: "AUDI A4", percentage: 90 },
  { vehicle: "BMW", percentage: 75 },
  { vehicle: "Tesla", percentage: 60 },
  { vehicle: "Nano", percentage: 10 },
];

// --- Other Sub Components (Kept for completeness) ---

const StatCard = ({ title, value, change, isPositive, color, icon }) => (
  <div className={`${styles.statCard} ${styles[`statCard-${color}`]}`}>
    <div className={styles.statHeader}>
      <span className={styles.statChange}>
        {icon}
        {change}
      </span>
      <span className={styles.statTitle}>{title}</span>
    </div>
    <div className={styles.statValue}>{value}</div>
  </div>
);

const QuickStatItem = ({ label, value, isPositive }) => (
  <div className={styles.quickStatItem}>
    <div className={styles.quickStatLabel}>{label}</div>
    <div className={`${styles.quickStatValue} ${isPositive ? styles.positiveText : styles.negativeText}`}>
      {value}
    </div>
  </div>
);

const ReviewItem = ({ name, review, rating, time }) => (
  <div className={styles.reviewItem}>
    {/* Use the first initial of the name for the avatar */}
    <div className={styles.reviewAvatar}>{name[0]}</div> 
    <div className={styles.reviewContent}>
      <div className={styles.reviewHeader}>
        <div className={styles.userName}>{name}</div>
        <div className={styles.reviewRating}>
          {Array(5).fill(0).map((_, i) => (
            <Star key={i} size={14} fill={i < rating ? '#FFC700' : '#E0E0E0'} strokeWidth={0} />
          ))}
        </div>
      </div>
      <div className={styles.userReview}>{review}</div>
    </div>
    <div className={styles.reviewTime}>{time} ago</div>
  </div>
);

// --- Main Component ---

export default function ReportContent() {
  return (
    <div className={styles.reportContainer}>
      {/* Report Header */}
      <header className={styles.reportHeader}>
        <h1 className={styles.headerTitle}>Report</h1>
        <div className={styles.headerControls}>
          <button className={styles.controlButton}>
            Monthly <ChevronDown size={16} />
          </button>
          <button className={styles.controlButton}>
            Export PDF <Download size={16} />
          </button>
          <button className={styles.controlButton}>
            Export Excel <Upload size={16} />
          </button>
          <button className={`${styles.controlButton} ${styles.shareButton}`}>
            Share <Share2 size={16} />
          </button>
        </div>
      </header>

      {/* Top 4 Stats Row */}
      <section className={styles.topStatsGrid}>
        {topStatsData.map((data, index) => (
          <StatCard key={index} {...data} />
        ))}
      </section>

      {/* Main Content Grid */}
      <div className={styles.mainGrid}>

        {/* Financial Overview (Row 1, Col 1) */}
        <div className={styles.financialSection}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Financial Overview</h2>
          </div>
          <div className={styles.financialGrid}>
            {financialData.map((data, index) => (
              <div 
                key={index} 
                className={`${styles.financialCard} ${styles[`financialCard-${index}`]}`} 
              >
                <div className={styles.financialTop}>
                  <div className={data.isPositive ? styles.positiveText : styles.negativeText}>{data.title}</div>
                  <div className={`${data.isPositive ? styles.positiveIcon : styles.negativeIcon}`}>{data.detail}</div>
                </div>
                <div className={styles.financialValue}>{data.value}</div>
                <div className={styles.financialBottom}>
                  <div className={data.isPositive ? styles.positiveSubText : styles.negativeSubText}>
                    {data.change}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Status Breakdown (Row 1, Col 2) - UPDATED */}
        <div className={styles.bookingStatusSection}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Booking Status Breakdown</h2>
          </div>
          {/* Using the new BookingChart component */}
          <BookingChart data={bookingStatusData} total={TOTAL_BOOKINGS} />
        </div>

        {/* Total Bookings Chart (Row 2, Col 1) */}
        <div className={styles.chartSection}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Total Bookings</h2>
          </div>
          <div className={styles.lineGraph}>
            <LineGraph />
          </div>
        </div>

        {/* Quick Stats (Row 2, Col 2) */}
        <div className={styles.quickStatsSection}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Quick stats</h2>
          </div>
          <div className={styles.quickStatsList}>
            {quickStats.map((stat, index) => (
              <QuickStatItem key={index} {...stat} />
            ))}
          </div>
        </div>

        {/* Earnings per Vehicle (Row 3, Col 1) */}
        <div className={styles.earningsSection}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Earnings per vehicle</h2>
          </div>
          <div className={styles.earningsTable}>
            <div className={styles.tableHeader}>
              <span>Vehicle</span>
              <span>Bookings</span>
              <span>Revenue</span>
              <span>Ratings</span>
            </div>
            {earningsTableData.map((item, index) => (
              <div key={index} className={styles.tableRow}>
                <span className={styles.vehicleName}>{item.vehicle}</span>
                <span>{item.bookings}</span>
                <span className={styles.revenueValue}>{item.revenue}</span>
                <span className={styles.ratingValue}>
                  <Star size={14} fill='#FFC700' strokeWidth={0} />
                  {item.ratings}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bar Chart (Row 3, Col 2) */}
        <div className={styles.barChartSection}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}></h2> 
            <div className={styles.chartLegend}>
              <span className={styles.legendItem}><i className={styles.legendColorBox} style={{backgroundColor: '#50E3C2'}}></i> Inquiry</span>
              <span className={styles.legendItem}><i className={styles.legendColorBox} style={{backgroundColor: '#4A90E2'}}></i> Confirmed Bookings</span>
            </div>
            <div className={styles.chartPeriod}>Weekly <ChevronDown size={16} /></div>
          </div>
          <div className={styles.barGraph}>
            <BarChartComponent />
          </div>
        </div>

        {/* Ratings & Reviews (Row 4, Col 1) */}
<div className={styles.ratingsSection}>
  <div className={styles.cardHeader}>
    <h2 className={styles.cardTitle}>Ratings and reviews</h2>
  </div>
  <div className={styles.ratingSummary}>
    <div className={styles.averageRating}>4.5 <Star size={20} fill='#FFC700' strokeWidth={0} /></div>
    <div className={styles.reviewCount}>270 Reviews</div>
  </div>
  <div className={styles.ratingBreakdown}>
    {/* Manual Progress Bars for Ratings */}
    <div className={styles.manualRatingBars}>
      {/* 5+ Rating */}
      <div className={styles.manualRatingRow}>
        <span className={styles.manualRatingLabel}>5+</span>
        <div className={styles.manualRatingTrack}>
          <div 
            className={styles.manualRatingFill}
            style={{ 
              width: '50%', // 270 out of 540 total = 50%
              backgroundColor: '#FFC947'
            }}
          ></div>
        </div>
        <span className={styles.manualRatingCount}>270</span>
      </div>
      
      {/* 4+ Rating */}
      <div className={styles.manualRatingRow}>
        <span className={styles.manualRatingLabel}>4+</span>
        <div className={styles.manualRatingTrack}>
          <div 
            className={styles.manualRatingFill}
            style={{ 
              width: '35%', // 180 out of 540 total = 33.3% (rounded to 35% for visual)
              backgroundColor: '#FFC947'
            }}
          ></div>
        </div>
        <span className={styles.manualRatingCount}>180</span>
      </div>
      
      {/* 3+ Rating */}
      <div className={styles.manualRatingRow}>
        <span className={styles.manualRatingLabel}>3+</span>
        <div className={styles.manualRatingTrack}>
          <div 
            className={styles.manualRatingFill}
            style={{ 
              width: '10%', // 50 out of 540 total = 9.3% (rounded to 10%)
              backgroundColor: '#FFC947'
            }}
          ></div>
        </div>
        <span className={styles.manualRatingCount}>50</span>
      </div>
      
      {/* 2+ Rating */}
      <div className={styles.manualRatingRow}>
        <span className={styles.manualRatingLabel}>2+</span>
        <div className={styles.manualRatingTrack}>
          <div 
            className={styles.manualRatingFill}
            style={{ 
              width: '3%', // 20 out of 540 total = 3.7% (rounded to 3%)
              backgroundColor: '#FFC947'
            }}
          ></div>
        </div>
        <span className={styles.manualRatingCount}>20</span>
      </div>
      
      {/* 1+ Rating */}
      <div className={styles.manualRatingRow}>
        <span className={styles.manualRatingLabel}>1+</span>
        <div className={styles.manualRatingTrack}>
          <div 
            className={styles.manualRatingFill}
            style={{ 
              width: '2%', // 10 out of 540 total = 1.9% (rounded to 2%)
              backgroundColor: '#FFC947'
            }}
          ></div>
        </div>
        <span className={styles.manualRatingCount}>10</span>
      </div>
    </div>
  </div>

  <h3 className={styles.recentReviewsTitle}>Recent Reviews</h3>
  <div className={styles.recentReviewsList}>
    <ReviewItem 
      name="R John Doe" 
      review="Excellent service and comfortable" 
      rating={5} 
      time="2 hours" 
    />
    <ReviewItem 
      name="R Rahul Sharma" 
      review="great experience highly recommended" 
      rating={5} 
      time="9 hours" 
    />
  </div>
</div>

        {/* Utilization % per vehicle (Row 4, Col 2) */}
        <div className={styles.utilizationSection}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Utilization % per vehicle</h2>
          </div>
          <UtilGraph data={utilizationData} />
        </div>

      </div>
    </div>
  );
}
