// component1/BookingOverview/BookingOverview.js

import React, { useState, useMemo } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useRentDashboardStore } from '../../../../../../store/rentDashboard/creditsStore'; // Adjust path
import styles from './BookingOverview.module.css';
import CardStyles from '../../css/Card.module.css';

const getDaysInMonth = (date) => { /* ... (unchanged) ... */ };
const getFirstDayOfMonth = (date) => { /* ... (unchanged) ... */ };

const CalendarView = () => {
    // Get booked days from the global store (only data is external, logic remains local)
    const BOOKED_DAYS = useRentDashboardStore(state => state.calendarBookedDays); 
    const isBooked = (day) => BOOKED_DAYS.includes(day);

    const [currentDate, setCurrentDate] = useState(new Date(2025, 8, 1)); // Local state for calendar nav
    const [selectedDay, setSelectedDay] = useState(14); // Local state for selected day

    // ... (rest of CalendarView logic remains unchanged) ...
    const { monthName, year, daysArray } = useMemo(() => {
        const daysInMonth = getDaysInMonth(currentDate);
        const firstDay = getFirstDayOfMonth(currentDate);

        const tempDaysArray = [];
        for (let i = 0; i < firstDay; i++) {
            tempDaysArray.push(null);
        }
        for (let day = 1; day <= daysInMonth; day++) {
            tempDaysArray.push(day);
        }

        const monthName = currentDate.toLocaleString('default', { month: 'long' });
        const year = currentDate.getFullYear();

        return { monthName, year, daysArray: tempDaysArray };
    }, [currentDate]);

    const navigateMonth = (direction) => { /* ... (unchanged) ... */ };
    const handleDayClick = (day) => { /* ... (unchanged) ... */ };

    return (
        // ... (rest of CalendarView JSX remains unchanged) ...
        <div className={styles.calendarContainer}>
             <div className={styles.calendarHeader}>
                <button onClick={() => navigateMonth(-1)}><FiChevronLeft size={16} /></button>
                <span>{monthName} {year}</span>
                <button onClick={() => navigateMonth(1)}><FiChevronRight size={16} /></button>
            </div>
            <div className={styles.weekdays}>
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (<span key={day}>{day}</span>))}
            </div>
            <div className={styles.daysGrid}>
                {daysArray.map((day, index) => (
                    <div 
                        key={index} 
                        className={`
                            ${styles.dayCell} 
                            ${day ? '' : styles.empty} 
                            ${day && isBooked(day) ? styles.booked : ''} 
                            ${day === selectedDay ? styles.selected : ''}
                        `}
                        onClick={() => handleDayClick(day)}
                    >
                        {day}
                    </div>
                ))}
            </div>
            <p className={styles.calendarNote}>Days highlighted in gray have active bookings.</p>
        </div>
    );
};

const BookingList = () => {
    // Get the time-filtered booking data from the store
    const BOOKING_DATA = useRentDashboardStore(state => state.recentBookings);

    return (
        <div className={styles.bookingListContainer}>
            <h4 className={styles.bookingListTitle}>Recent Bookings</h4>
            <div className={styles.bookingList}>
                {BOOKING_DATA.length > 0 ? (
                    BOOKING_DATA.map((booking, index) => (
                        <div key={index} className={styles.listItem}>
                             {/* ... (Booking list item JSX remains largely unchanged, just uses store data) ... */}
                            <div className={styles.carImage}></div>
                            <div className={styles.bookingDetails}>
                                <p><strong>Car:</strong> {booking.car}</p>
                                <p><strong>Booking ID:</strong> {booking.bookingId}</p>
                                <p><strong>Amount:</strong> <span className={styles.amount}>{booking.amount}</span></p>
                            </div>
                            <div className={styles.bookingDetails}>
                                <p><strong>Location:</strong> {booking.location}</p>
                                <p><strong>Date:</strong> {booking.date}</p>
                                <p><strong>Customer:</strong> {booking.customer}</p>
                            </div>
                            <div className={styles.statusSection}>
                                <span className={styles.confirmedStatus}>{booking.status}</span>
                                <button className={styles.viewButton}>View</button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No recent bookings for this period.</p>
                )}
            </div>
        </div>
    );
};

const BookingOverview = () => {
    return (
        <div className={`${CardStyles.card} ${styles.bookingOverviewCard}`}>
            <div className={styles.contentGrid}>
                <CalendarView />
                <BookingList />
            </div>
        </div>
    );
};

export default BookingOverview;