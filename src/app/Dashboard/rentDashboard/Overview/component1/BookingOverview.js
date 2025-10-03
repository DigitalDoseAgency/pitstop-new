import React, { useState, useMemo } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from './BookingOverview.module.css';
import CardStyles from './Card.module.css';

const getDaysInMonth = (date) => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
};

const getFirstDayOfMonth = (date) => {
  return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
};

const CalendarView = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 8, 1));
  const [selectedDay, setSelectedDay] = useState(14);

  const BOOKED_DAYS = [12, 13, 14, 15, 24, 25, 26];
  const isBooked = (day) => BOOKED_DAYS.includes(day);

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

  const navigateMonth = (direction) => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setMonth(prevDate.getMonth() + direction);
      return newDate;
    });
    setSelectedDay(null);
  };

  const handleDayClick = (day) => {
    if (day) {
      setSelectedDay(day);
      console.log(`Selected date: ${day} ${monthName} ${year}`);
    }
  };

  return (
    <div className={styles.calendarContainer}>
      <div className={styles.calendarHeader}>
        <button onClick={() => navigateMonth(-1)}>
          <FiChevronLeft size={16} />
        </button>
        <span>{monthName} {year}</span>
        <button onClick={() => navigateMonth(1)}>
          <FiChevronRight size={16} />
        </button>
      </div>

      <div className={styles.weekdays}>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
          <span key={day}>{day}</span>
        ))}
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
  const BOOKING_DATA = [
    { 
      car: 'Honda City - 2020', 
      bookingId: 'XXX1234', 
      amount: 'AED 450', 
      location: 'Abu Dhabi', 
      date: '13 Sep - 14 Sep', 
      customer: 'John Doe', 
      status: 'Confirmed' 
    },
    { 
      car: 'Suzuki Swift - 2022', 
      bookingId: 'XXX5678', 
      amount: 'AED 380', 
      location: 'Dubai', 
      date: '24 Sep - 26 Sep', 
      customer: 'Jane Smith', 
      status: 'Confirmed' 
    },
    { 
      car: 'Toyota Corolla - 2021', 
      bookingId: 'XXX9012', 
      amount: 'AED 500', 
      location: 'Sharjah', 
      date: '12 Sep - 15 Sep', 
      customer: 'David Lee', 
      status: 'Confirmed' 
    },
  ];

  return (
    <div className={styles.bookingListContainer}>
      <h4 className={styles.bookingListTitle}>Recent Bookings</h4>
      <div className={styles.bookingList}>
        {BOOKING_DATA.map((booking, index) => (
          <div key={index} className={styles.listItem}>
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
        ))}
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