"use client";

// Import Zustand hook
import { useReportStore } from '../../../../../../store/rentDashboard/creditsStore';
import { TIME_PERIODS } from '../../../../../../store/rentDashboard/utils/constants';

import styles from './ReportContent.module.css';
// Import child components
import LineGraph from '../LineGraph/LineGraph';
import BarChartComponent from '../BarChartComponent/BarChartComponent';
import UtilGraph from '../UtilGraph/UtilGraph';

// Import Export Libraries
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import * as XLSX from 'xlsx';

// Import Icons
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
  Loader2, // Icon for loading state
} from 'lucide-react'; 

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useState } from 'react';

// Mapping for Lucide icons used in financial/top stats data
const IconMap = {
    DollarSign, History, BarChart4, Percent, TrendingUp, TrendingDown
};

// --- Booking Chart Component (Customized Pie Chart) ---
const BookingChart = ({ data, total }) => {
    // Chart segment colors (used for both chart cells and legend dots)
    const CHART_COLORS = data.map(entry => entry.color);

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
                                <Cell 
                                    key={`cell-${index}`} 
                                    fill={CHART_COLORS[index % CHART_COLORS.length]} 
                                    stroke="white" 
                                    strokeWidth={3} 
                                />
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
                        <div className={styles.legendDot} style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }}></div>
                        <span className={styles.legendLabel} style={{ color: CHART_COLORS[index % CHART_COLORS.length] }}>{entry.name}</span>
                        <span className={styles.legendValue}>{entry.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};


// --- Other Sub Components (Prop-driven and uses dynamic data) ---

const StatCard = ({ title, value, change, isPositive, color, icon: IconName }) => {
    const Icon = IconMap[IconName]; // Get icon component from map
    return (
        <div className={`${styles.statCard} ${styles[`statCard-${color}`]}`}>
            <div className={styles.statHeader}>
                <span className={styles.statChange}>
                    {Icon && <Icon size={16} />}
                    {change}
                </span>
                <span className={styles.statTitle}>{title}</span>
            </div>
            <div className={styles.statValue}>{value}</div>
        </div>
    );
};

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
        <div className={styles.reviewAvatar}>{name[0]}</div> 
        <div className={styles.reviewContent}>
            <div className={styles.reviewHeader}>
                <div className={styles.userName}>{name.replace('R ', '')}</div> {/* Clean up 'R ' from mock data */}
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
    // 1. Hook into the Zustand store
    const { 
        currentPeriod, 
        reportData, 
        isLoading, 
        setPeriod,
        error 
    } = useReportStore();

    // State for export loading states
    const [exportLoading, setExportLoading] = useState({
        pdf: false,
        excel: false
    });

    // Destructure data for cleaner usage
    const {
        topStatsData,
        financialData,
        bookingStatusData,
        totalBookingsLine,
        earningsTableData,
        inquiryVsConfirmedBar,
        quickStats,
        ratingsSummary,
        utilizationData,
        recentReviews,
    } = reportData;

    // Calculate total bookings for the Pie Chart center text
    const TOTAL_BOOKINGS = bookingStatusData.reduce((sum, entry) => sum + entry.value, 0);

    // Dynamic Financial Card styling and icon
    const getFinancialIcon = (iconName) => {
        const Icon = IconMap[iconName];
        return Icon ? <Icon size={20} /> : null;
    };

    // PDF Export Function
    const exportToPDF = async () => {
        try {
            // Get the main container element
            const element = document.querySelector(`.${styles.reportContainer}`);
            
            if (!element) {
                console.error('Report container not found');
                return;
            }

            // Show loading state
            setExportLoading(prev => ({ ...prev, pdf: true }));

            // Create canvas from HTML element
            const canvas = await html2canvas(element, {
                scale: 2, // Higher quality
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                logging: false,
            });

            // Calculate PDF dimensions
            const imgWidth = 210; // A4 width in mm
            const pageHeight = 297; // A4 height in mm
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            
            let heightLeft = imgHeight;
            let position = 0;

            // Create PDF
            const pdf = new jsPDF('p', 'mm', 'a4');
            
            // Add first page
            pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            // Add additional pages if content is too long
            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            // Save the PDF
            pdf.save(`report-${currentPeriod}-${new Date().toISOString().split('T')[0]}.pdf`);

        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Failed to generate PDF. Please try again.');
        } finally {
            // Restore button state
            setExportLoading(prev => ({ ...prev, pdf: false }));
        }
    };

    // Excel Export Function
    const exportToExcel = () => {
        try {
            // Prepare data for Excel export
            const workbook = XLSX.utils.book_new();
            
            // 1. Top Stats Data
            const topStatsSheet = XLSX.utils.json_to_sheet(
                topStatsData.map((stat, index) => ({
                    'Metric': stat.title,
                    'Value': stat.value,
                    'Change': stat.change
                }))
            );
            XLSX.utils.book_append_sheet(workbook, topStatsSheet, 'Top Stats');

            // 2. Financial Overview
            const financialSheet = XLSX.utils.json_to_sheet(
                financialData.map((item, index) => ({
                    'Category': item.title,
                    'Value': item.value,
                    'Change': item.change,
                    'Trend': item.isPositive ? 'Positive' : 'Negative'
                }))
            );
            XLSX.utils.book_append_sheet(workbook, financialSheet, 'Financial Overview');

            // 3. Booking Status
            const bookingSheet = XLSX.utils.json_to_sheet(
                bookingStatusData.map((item, index) => ({
                    'Status': item.name,
                    'Count': item.value,
                    'Percentage': `${((item.value / TOTAL_BOOKINGS) * 100).toFixed(1)}%`
                }))
            );
            XLSX.utils.book_append_sheet(workbook, bookingSheet, 'Booking Status');

            // 4. Earnings per Vehicle
            const earningsSheet = XLSX.utils.json_to_sheet(
                earningsTableData.map((item, index) => ({
                    'Vehicle': item.vehicle,
                    'Bookings': item.bookings,
                    'Revenue': item.revenue,
                    'Ratings': item.ratings
                }))
            );
            XLSX.utils.book_append_sheet(workbook, earningsSheet, 'Earnings');

            // 5. Quick Stats
            const quickStatsSheet = XLSX.utils.json_to_sheet(
                quickStats.map((stat, index) => ({
                    'Metric': stat.label,
                    'Value': stat.value
                }))
            );
            XLSX.utils.book_append_sheet(workbook, quickStatsSheet, 'Quick Stats');

            // 6. Ratings Data
            const ratingsSheet = XLSX.utils.json_to_sheet([
                { 'Average Rating': ratingsSummary.average, 'Total Reviews': ratingsSummary.totalReviews },
                ...(reportData.ratingsBreakdown || []).map((item, index) => ({
                    'Rating': item.label,
                    'Count': item.count,
                    'Percentage': `${((item.count / ratingsSummary.totalReviews) * 100).toFixed(1)}%`
                }))
            ]);
            XLSX.utils.book_append_sheet(workbook, ratingsSheet, 'Ratings');

            // 7. Recent Reviews
            const reviewsSheet = XLSX.utils.json_to_sheet(
                recentReviews.map((review, index) => ({
                    'User': review.name,
                    'Rating': review.rating,
                    'Review': review.review,
                    'Time': `${review.time} ago`
                }))
            );
            XLSX.utils.book_append_sheet(workbook, reviewsSheet, 'Recent Reviews');

            // Generate and download Excel file
            XLSX.writeFile(workbook, `report-${currentPeriod}-${new Date().toISOString().split('T')[0]}.xlsx`);

        } catch (error) {
            console.error('Error generating Excel:', error);
            alert('Failed to generate Excel file. Please try again.');
        }
    };

    // Handler functions for buttons
    const handlePDFExport = async () => {
        await exportToPDF();
    };

    const handleExcelExport = async () => {
        setExportLoading(prev => ({ ...prev, excel: true }));
        try {
            await exportToExcel();
        } finally {
            setExportLoading(prev => ({ ...prev, excel: false }));
        }
    };

    if (error) {
        return <div className={styles.errorContainer}>Error: {error}</div>;
    }
    
    // Optional: Render a loading overlay/spinner
   const LoadingOverlay = ({ period }) => (
    // The CSS for styles.loadingOverlay ensures absolute positioning (the fix for shifting)
    <div className={styles.loadingOverlay}>
        <Loader2 className={styles.loadingSpinner} size={48} />
        {/* Dynamic message based on the loading data */}
        <p className={styles.loadingMessage}>Loading **{period}** data...</p>
    </div>
);


    return (
        <div className={styles.reportContainer}>

            {/* Loading Overlay */}
            {isLoading && <LoadingOverlay />}

            {/* Report Header */}
            <header className={styles.reportHeader}>
                <h1 className={styles.headerTitle}>Report</h1>
                <div className={styles.headerControls}>
                    
                    {/* Time Period Dropdown - Controlled by Zustand */}
                    <div className={styles.periodDropdown}>
                        <button className={styles.controlButton}>
                            {currentPeriod} <ChevronDown size={16} />
                        </button>
                        <div className={styles.dropdownContent}>
                            {TIME_PERIODS.map((period) => (
                                <a 
                                    key={period} 
                                    href="#"
                                    className={currentPeriod === period ? styles.activePeriod : ''}
                                    onClick={() => setPeriod(period)}
                                >
                                    {period}
                                </a>
                            ))}
                        </div>
                    </div>
                    
                    {/* Updated Export Buttons */}
                    <button 
                        className={styles.controlButton}
                        onClick={handlePDFExport}
                        disabled={exportLoading.pdf}
                    >
                        {exportLoading.pdf ? (
                            <>Generating PDF <Loader2 size={16} className={styles.spinner} /></>
                        ) : (
                            <>Export PDF <Download size={16} /></>
                        )}
                    </button>
                    <button 
                        className={styles.controlButton}
                        onClick={handleExcelExport}
                        disabled={exportLoading.excel}
                    >
                        {exportLoading.excel ? (
                            <>Generating Excel <Loader2 size={16} className={styles.spinner} /></>
                        ) : (
                            <>Export Excel <Upload size={16} /></>
                        )}
                    </button>
                    <button className={`${styles.controlButton} ${styles.shareButton}`}>
                        Share <Share2 size={16} />
                    </button>
                </div>
            </header>

            {/* Top 4 Stats Row (Uses data from store) */}
            <section className={styles.topStatsGrid}>
                {topStatsData.map((data, index) => (
                    <StatCard key={index} {...data} />
                ))}
            </section>

            {/* Main Content Grid */}
            <div className={styles.mainGrid}>

                {/* Financial Overview (Row 1, Col 1) (Uses data from store) */}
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
                                    <div className={`${data.isPositive ? styles.positiveIcon : styles.negativeIcon}`}>{getFinancialIcon(data.icon)}</div>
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

                {/* Booking Status Breakdown (Row 1, Col 2) (Uses data from store) */}
                <div className={styles.bookingStatusSection}>
                    <div className={styles.cardHeader}>
                        <h2 className={styles.cardTitle}>Booking Status Breakdown</h2>
                    </div>
                    <BookingChart data={bookingStatusData} total={TOTAL_BOOKINGS} />
                </div>

                {/* Total Bookings Chart (Row 2, Col 1) (Passes data from store) */}
                <div className={styles.chartSection}>
                    <div className={styles.cardHeader}>
                        <h2 className={styles.cardTitle}>Total Bookings</h2>
                    </div>
                    <div className={styles.lineGraph}>
                        <LineGraph data={totalBookingsLine} />
                    </div>
                </div>

                {/* Quick Stats (Row 2, Col 2) (Uses data from store) */}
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

                {/* Earnings per Vehicle (Row 3, Col 1) (Uses data from store) */}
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

                {/* Bar Chart (Row 3, Col 2) (Passes data from store) */}
                <div className={styles.barChartSection}>
                    <div className={styles.cardHeader}>
                        <h2 className={styles.cardTitle}>Inquiry vs Confirmed Bookings</h2> 
                        <div className={styles.chartLegend}>
                            <span className={styles.legendItem}><i className={styles.legendColorBox} style={{backgroundColor: '#50E3C2'}}></i> Inquiry</span>
                            <span className={styles.legendItem}><i className={styles.legendColorBox} style={{backgroundColor: '#4A90E2'}}></i> Confirmed Bookings</span>
                        </div>
                        <div className={styles.chartPeriod}>{/* Removed duplicate period control here */}</div>
                    </div>
                    <div className={styles.barGraph}>
                        <BarChartComponent data={inquiryVsConfirmedBar} />
                    </div>
                </div>

                {/* Ratings & Reviews (Row 4, Col 1) (Uses data from store) */}
                <div className={styles.ratingsSection}>
                    <div className={styles.cardHeader}>
                        <h2 className={styles.cardTitle}>Ratings and reviews</h2>
                    </div>
                    <div className={styles.ratingSummary}>
                        <div className={styles.averageRating}>{ratingsSummary.average} <Star size={20} fill='#FFC700' strokeWidth={0} /></div>
                        <div className={styles.reviewCount}>{ratingsSummary.totalReviews} Reviews</div>
                    </div>
                    <div className={styles.ratingBreakdown}>
                        <div className={styles.manualRatingBars}>
                            {ratingsSummary.totalReviews > 0 && reportData.ratingsBreakdown.map((item, index) => (
                                <div key={index} className={styles.manualRatingRow}>
                                    <span className={styles.manualRatingLabel}>{item.label}</span>
                                    <div className={styles.manualRatingTrack}>
                                        <div 
                                            className={styles.manualRatingFill}
                                            style={{ 
                                                width: `${(item.count / ratingsSummary.totalReviews) * 100}%`,
                                                backgroundColor: '#FFC947'
                                            }}
                                        ></div>
                                    </div>
                                    <span className={styles.manualRatingCount}>{item.count}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <h3 className={styles.recentReviewsTitle}>Recent Reviews</h3>
                    <div className={styles.recentReviewsList}>
                        {recentReviews.map((review, index) => (
                            <ReviewItem key={index} {...review} />
                        ))}
                    </div>
                </div>

                {/* Utilization % per vehicle (Row 4, Col 2) (Passes data from store) */}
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