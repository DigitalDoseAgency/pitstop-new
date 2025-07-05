// ServiceForm.jsx
import React, { useState, useEffect } from 'react';
import './serviceForm.css';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaRegCalendarAlt, FaChevronUp, FaChevronDown, FaClock } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import nextArrow from '../assets/nextArrow.svg';

const ServiceForm = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [timezone, setTimezone] = useState('utc');
  const [currentTime, setCurrentTime] = useState(getTime('local'));
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedCarType, setSelectedCarType] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [selectedDateTime, setSelectedDateTime] = useState(null);
  const [timeSlot, setTimeSlot] = useState(0);

  const [formData, setFormData] = useState({
    vehicleNumber: '',
    make: '',
    model: '',
    specialInstructions: '',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    zip: ''
  });

  const carTypes = ['sedan', 'Sports Car', 'Hatchback', 'Sport Utility Vehicle (SUV)', 'Pickup Truck',
    'Coupe', 'Wagon', 'Convertible', 'Minivan', 'Hybrid/Electric', 'Other'];

  const handleNext = () => {
    setTimeSlot(prev => (prev < 1 ? prev + 1 : prev));
  };

  const handlePrev = () => {
    setTimeSlot(prev => (prev > 0 ? prev - 1 : prev));
  };


  function getTime(zone) {
    const now = new Date();
    return zone === 'utc'
      ? now.toUTCString().slice(17, 25) + ' UTC'
      : now.toLocaleTimeString();
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(getTime(timezone));
    }, 1000);
    return () => clearInterval(timer);
  }, [timezone]);

  const handleCarTypeChange = (e) => {
    setSelectedCarType(e.target.value);
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  const handleTimeSlotSelect = (slot) => {
    setSelectedTimeSlot(slot);
    const combinedDateTime = new Date(`${startDate.toDateString()} ${slot}`);
    setSelectedDateTime(combinedDateTime);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const {
      vehicleNumber,
      make,
      model,
      firstName,
      lastName,
      phone,
      email,
      address1,
      city,
      state,
      zip
    } = formData;

    if (
      !selectedCarType ||
      !selectedTimeSlot ||
      !vehicleNumber ||
      !make ||
      !model ||
      !firstName ||
      !lastName ||
      !phone ||
      !email ||
      !address1 ||
      !city ||
      !state ||
      !zip
    ) {
      toast.error('Please fill in all required fields', {
        className: "toast-custom-error",
      });
      return;
    }

    toast.success('Booking submitted successfully!', {
      className: "toast-custom-success",
    });

    console.log({
      ...formData,
      selectedCarType,
      selectedTimeSlot,
      selectedDate: startDate.toDateString(),
      selectedDateTime: selectedDateTime?.toString()
    });
  };

  return (
    <div className="booking-page">
      <ToastContainer position="top-center" />
      <div className="booking-heading">
        <h1>Car Service Booking Form</h1>
      </div>

      <h4 className="appointment-date-heading">Select an Appointment Date</h4>
      <div className="calender-timeSlot-section">
        <div className="appointment-date">
          <div className="calendar-ui">
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              inline
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
              calendarClassName="custom-calendar"
              renderCustomHeader={({ date, changeYear, changeMonth }) => {
                const months = Array.from({ length: 12 }, (_, i) =>
                  new Date(0, i).toLocaleString('default', { month: 'long' })
                );
                const handleMonthChange = (direction) => {
                  const currentMonth = date.getMonth();
                  const newMonth = (currentMonth + direction + 12) % 12;
                  changeMonth(newMonth);
                };
                const handleYearChange = (direction) => {
                  const currentYear = date.getFullYear();
                  changeYear(currentYear + direction);
                };

                return (
                  <div>
                    <div className="selected-date-bar">
                      <span>{startDate.toLocaleDateString('en-US')}</span>
                      <FaRegCalendarAlt className="calendar-icon" />
                    </div>

                    <div className="dropdown-header">
                      <div className="custom-dropdown">
                        <span>{months[date.getMonth()]}</span>
                        <span className='month-change-arrows'>
                          <button onClick={() => handleMonthChange(-1)}><FaChevronUp /></button>
                          <button onClick={() => handleMonthChange(1)}><FaChevronDown /></button>
                        </span>
                      </div>

                      <div className="custom-dropdown">
                        <span>{date.getFullYear()}</span>
                        <span className='month-change-arrows'>
                          <button onClick={() => handleYearChange(1)}><FaChevronUp /></button>
                          <button onClick={() => handleYearChange(-1)}><FaChevronDown /></button>
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }}
            />
          </div>

          <div className="time-slots">
            <div className="select-time-slot">
              <h6>{startDate.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric'
              })}</h6>
              <div className="prevAndNext">
                <span id='prevArrow'>
                  <img src={nextArrow} alt="prevArrow" onClick={handlePrev} />
                </span>
                <span id='NextArrow'>
                  <img src={nextArrow} alt="nextArrow" onClick={handleNext} />
                </span>
              </div>
            </div>

            <div className="slots-wrapper">
              <div className={`slots  slots-page ${timeSlot === 0 ? 'visible slide-in-left' : 'hidden slide-out-left'}`}>
                {['10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '05:00 PM', '06:00 PM'].map((slot, i) => (
                  <button
                    key={i}
                    className={selectedTimeSlot === slot ? 'active-slot' : ''}
                    onClick={() => handleTimeSlotSelect(slot)}
                    type="button"
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <div className={`slots slots-page ${timeSlot === 1 ? 'visible slide-in-right' : 'hidden slide-out-right'}`}>
                {['07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM', '11:00 PM', '12:00 AM', '01:00 PM', '02:00 PM'].map((slot, i) => (
                  <button
                    key={i}
                    className={selectedTimeSlot === slot ? 'active-slot' : ''}
                    onClick={() => handleTimeSlotSelect(slot)}
                    type="button"
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {selectedTimeSlot && (
              <div className="slot-confirmation">
                <p><strong>Selected Time:</strong> {selectedDateTime?.toLocaleString()}</p>
              </div>
            )}

            <div className="utc-time">
              <div className="custom-timezone-container">
                <div className="selected-timezone" onClick={() => setDropdownOpen(!dropdownOpen)}>
                  <FaClock className="clock-icon" />
                  <span>
                    {timezone.toUpperCase()} ({getTime(timezone)})
                  </span>
                  <FaChevronDown className="dropdown-arrow" />
                </div>

                {dropdownOpen && (
                  <div className="timezone-options">
                    {timezone !== 'local' && (
                      <div className="timezone-option" onClick={() => { setTimezone('local'); setDropdownOpen(false); }}>
                        Local ({getTime('local')})
                      </div>
                    )}
                    {timezone !== 'utc' && (
                      <div className="timezone-option" onClick={() => { setTimezone('utc'); setDropdownOpen(false); }}>
                        UTC ({getTime('utc')})
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="vehicle-type-section">
          <h4 id='vehicle-type-heading'>Vehicle Type  </h4>
          <div className="car-types">
            {carTypes.map((type) => (
              <label key={type} className='car-typ-options'>
                <input
                  type="radio"
                  id={type}
                  name="car_type"
                  value={type}  
                  checked={selectedCarType === type}
                  onChange={handleCarTypeChange}
                  className="radio-input"
                />
                <span className="checkmark"></span>
                {type}
              </label>
            ))}
          </div>
        </div>

        <div className="vehicle-form">
          {['vehicleNumber', 'make', 'model'].map(field => (
            <div className="form-group" key={field}>
              <label htmlFor={field}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              <input type="text" id={field} value={formData[field]} onChange={handleInputChange} />
            </div>
          ))}
          <div className="form-group">
            <label htmlFor="specialInstructions">Any Special Instructions</label>
            <textarea id="specialInstructions" rows="6" value={formData.specialInstructions} onChange={handleInputChange}></textarea>
          </div>
        </div>

        <div className="customer-form">
          <h2>Customer Information</h2>

          <div className="row">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input type="text" id="firstName" value={formData.firstName} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input type="text" id="lastName" value={formData.lastName} onChange={handleInputChange} />
            </div>
          </div>

          <div className="row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="text" id="phone" value={formData.phone} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" value={formData.email} onChange={handleInputChange} />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="address1">Address</label>
            <input type="text" id="address1" value={formData.address1} onChange={handleInputChange} />
            <label htmlFor="address1" style={{ color: "#2C2C2C", fontSize: "12px", fontWeight: "400" }}>Street Address</label>
          </div>

          <div className="form-group">
            <input type="text" id="address2" value={formData.address2} onChange={handleInputChange} />
            <label htmlFor="address2" style={{ color: "#2C2C2C", fontSize: "12px", fontWeight: "400" }}>Street Address Line 2</label>
          </div>

          <div className="row">
            <div className="form-group">
              <input type="text" id="city" value={formData.city} onChange={handleInputChange} />
              <label htmlFor="city" style={{ color: "#2C2C2C", fontSize: "12px", fontWeight: "400" }}>City</label>
            </div>
            <div className="form-group">
              <input type="text" id="state" value={formData.state} onChange={handleInputChange} />
              <label htmlFor="state" style={{ color: "#2C2C2C", fontSize: "12px", fontWeight: "400" }}>State / Province</label>
            </div>
          </div>

          <div className="form-group">
            <input type="text" id="zip" value={formData.zip} onChange={handleInputChange} />
            <label htmlFor="zip" style={{ color: "#2C2C2C", fontSize: "12px", fontWeight: "400" }}>Postal / Zip Code</label>
          </div>

          <button type="submit" className="submit-btn">Book Now</button>
        </div>
      </form>
    </div>
  );
};

export default ServiceForm;
