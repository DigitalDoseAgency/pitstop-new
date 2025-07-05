import React, { useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import './rentalDetails.css'
import DownArrowSvg from '../spare-parts/assets/downArrow.svg'
import searchIcon from '../spare-parts/assets/searchIcon.svg'
import orangeIcon from './assets/ornageSvg.svg'
import RollsRoyce from './assets/RollsRoyce.png'
import dummyReview from './assets/dummyReview.png'
import locationSvg from './assets/locationIcon.svg'
import petrolIcon from './assets/petrolIcon.svg'
import automatic from './assets/automatic.svg'
import rightTick from './assets/rightTick.svg'
import timer from './assets/timer.svg'
import backgroundSvg from './assets/backgroundSvg.svg'
import carImage from './assets/carImage.svg'
import Arrowright from '../spare-parts/assets/Arrowright1.png'
import { FaRegHeart } from 'react-icons/fa'


const RentalDetails = () => {

    const [startDate, setStartDate] = useState(null)
    const [endDate, setEndDate] = useState(null)

    const [drivePreference, setDrivePreference] = useState(true);



    //card data 
    const [cars] = useState([
        {
            id: 1,
            title: "Rolls Royce Ghost - 2016",
            location: "UAE Dubai",
            fuel: "Petrol",
            transmission: "Automatic",
            perDay: "380 AED",
            perWeek: "2500 AED",
            carImage: carImage
        },
        {
            id: 2,
            title: "Lamborghini Huracan - 2022",
            location: "UAE Abu Dhabi",
            fuel: "Petrol",
            transmission: "Automatic",
            perDay: "600 AED",
            perWeek: "4000 AED",
            carImage: carImage
        },
        {
            id: 3,
            title: "Mercedes G-Wagon - 2021",
            location: "UAE Sharjah",
            fuel: "Petrol",
            transmission: "Automatic",
            perDay: "500 AED",
            perWeek: "3200 AED",
            carImage: carImage
        }
    ]);

    return (
        <>
            <header class="navbar">
                <ul className='secondary-nav'>
                    <li>
                        <div className="home">
                            <span>Home</span>
                            <img src={DownArrowSvg} alt="Arrow Icon" className="arrow-icon" />
                        </div>
                    </li>
                    <li>
                        <div className="rental">
                            <span>Rental</span>
                            <img src={DownArrowSvg} alt="Arrow Icon" className="arrow-icon" />
                        </div>
                    </li>
                    <li>
                        Book Now
                    </li>
                </ul>
            </header>

            <div class="breadcrumb">
                <span onClick={() => setDrivePreference(true)} className={`Self ${drivePreference ? 'orange' : 'white'}`}   ><p>Self</p></span>
                <span onClick={() => setDrivePreference(false)} className={`Driver ${!drivePreference ? 'orange' : 'white'}`}><p>Driver</p></span>
                <div className='input-container2'>
                    <img id='search-icon2' src={searchIcon} alt="searchIcon" />
                    <input
                        class='input2'
                        type="text"
                        placeholder='Location'
                    />
                </div>
                <DatePicker
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                    customInput={
                        <button className="start-btn">
                            {startDate ? startDate.toLocaleDateString() : 'Start Date'}
                            <img src={orangeIcon} alt="Arrow Icon" className="arrow-icon" />
                        </button>
                    }
                    dateFormat="dd/MM/yyyy"
                    minDate={new Date()}
                />


                <DatePicker
                    selected={endDate}
                    onChange={(date) => setEndDate(date)}
                    customInput={
                        <button className="end-btn">
                            {endDate ? endDate.toLocaleDateString() : 'End Date'}
                            <img src={orangeIcon} alt="Arrow Icon" className="arrow-icon " />
                        </button>
                    }
                    dateFormat="dd/MM/yyyy"
                    minDate={startDate || new Date()}
                />
            </div>

            <main class="container">


                <img id="car-section" src={RollsRoyce} alt="RollsRoyce" />


                <section class="car-info">
                    <div className="royce-ghost-info">
                        <h4>Host Name - Aadarsh Maurya </h4>
                        <h1>Rolls Royce Ghost</h1>
                        <ul className='royce-list'>
                            <li style={{ listStyle: "none" }}>
                                <img src={locationSvg} alt="locationSvg" />
                                <span>UAE Dubai</span>
                            </li>
                            <li>
                                <img src={petrolIcon} alt="petrolIcon" />
                                <span>Petrol</span>
                            </li>
                            <li>
                                <img src={automatic} alt="automatic" />
                                <span>Automatic</span>
                            </li>
                        </ul>
                        <section class="reviews-section">
                            <h2>Rating & Reviews</h2>

                            <div class="rating-box">
                                <div class="rating-score">
                                    <span class="score">5.0</span>
                                    <div class="stars">
                                        ⭐⭐⭐⭐⭐
                                        <p>Based On 2 Trips</p>
                                    </div>
                                </div>

                                <div class="reviews-list">
                                    <span className='dummy-user'>
                                        <img src={dummyReview} alt="dummyReview" />
                                    </span>
                                </div>
                            </div>
                        </section>

                    </div>

                    <div class="trip-price-card">
                        <div class="card-header">
                            <h3>Trip Price</h3>
                        </div>

                        <div class="price-item">
                            <span class="label">Trip Time</span>
                            <span class="value">4 Days</span>
                        </div>

                        <div class="price-item">
                            <span class="label">Trip Protection <span class="link">Change Fee</span></span>
                            <span class="value">₹ 409</span>
                        </div>

                        <div class="total-section">
                            <div class="total-text">
                                <h2>Total Price</h2>
                                <p>Inclusive Of all taxes</p>
                            </div>
                            <div class="total-amount">
                                <span class="amount">₹ 2,399</span>
                                <span class="link">View Details</span>
                            </div>
                        </div>

                        <div class="pay-btn">
                            <button>Proceed To Pay</button>
                        </div>
                    </div>
                </section>




                <div className="details-container">

                    <div style={{ display: "flex", gap: "20px" }}>
                        <div className="features">
                            <h4>FEATURES & SPECS</h4>
                            <ul>
                                <li><img src={rightTick} alt="tick" /> Spare Tyre</li>
                                <li><img src={rightTick} alt="tick" /> ADAS</li>
                                <li><img src={rightTick} alt="tick" /> 2 Front Airbags</li>
                                <li><img src={rightTick} alt="tick" /> Tool kits</li>
                                <li><img src={rightTick} alt="tick" /> Anti-Lock Braking Systems</li>
                                <li><img src={rightTick} alt="tick" /> 2 Side Airbags</li>
                                <li><img src={rightTick} alt="tick" /> Reverse Camera</li>
                                <li><img src={rightTick} alt="tick" /> Traction Control</li>
                            </ul>
                        </div>

                        <div className="car-location">
                            <h4>CAR LOCATION</h4>
                            <p>
                                ORIX Auto Infrastructure No 01, Bandappa colony, new Byappanahali, Old Madras Rd,
                                Krishnamurti Nagar, Old india 421002
                            </p>
                            <button className="distance-btn">1.7 KM Away</button>
                            <button className="direction-btn">Get Direction</button>
                        </div>
                    </div>

                    <div className="insurance-box">
                        <h4>TRAVEL INSRAUANCE</h4>
                    </div>

                    <div className="bottom-section">
                        <div className="cancellation-process">
                            <h4>Cancellation process</h4>
                            <div className="cancellation-text">
                                <p> <img src={timer} alt="timer" /> Cancellation Fee: <strong>50%</strong> of the trip amount or INR 4000 (whichever is lower)</p>
                                <p> <strong>Valid Until: 22 Mar 2025, 02:00 AM</strong></p>
                                <p>Post Deadline: Full booking amount will be charged for cancellations</p>
                                <p>Important: Cancellations must be made before the cutoff to qualify for a partial refund</p>
                            </div>
                        </div>

                        <div className="policies-box">
                            <h4>Policies & Agreement</h4>
                            <label className='Policies-text'>
                                <p> <input type="checkbox" /> I hereby agree to the terms and conditions of the Lease</p><p> Agreement with Host</p>
                            </label>
                            <button className="view-details-btn">View Details</button>
                        </div>
                    </div>

                    <div class="shaped-btn">
                        <button class="fancy-btn">Proceed To Book</button>
                    </div>
                </div>


                <h1 className='Similar-Listings'>Similar Listings</h1>
                <div className="container-for-card">



                    {cars.map((car) => (
                        <div className="car-card" key={car.id}>
                            <div className="card-img-design">
                                <img src={backgroundSvg} alt="decor" className="background-svg" />
                                <FaRegHeart id='heart' size={25} color='#696969' />
                                <button className="heart-btn"></button>
                                <img src={car.carImage} alt="Car" className="car-image" />
                            </div>

                            <div className="card-content">
                                <h3 className="title">{car.title}</h3>

                                <div className="details">
                                    <ul className='royce-list'>
                                        <li style={{ listStyle: "none" }}>
                                            <img src={locationSvg} alt="locationSvg" />
                                            <span>{car.location}</span>
                                        </li>
                                        <li>
                                            <img src={petrolIcon} alt="petrolIcon" />
                                            <span>{car.fuel}</span>
                                        </li>
                                        <li>
                                            <img src={automatic} alt="automatic" />
                                            <span>{car.transmission}</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="pricing">
                                    <div className="price">
                                        <span className="label">Per Day</span>
                                        <span className="amount">{car.perDay}</span>
                                    </div>
                                    <div className="price">
                                        <span className="label">Per Week</span>
                                        <span className="amount">{car.perWeek}</span>
                                    </div>
                                </div>

                                <button className="book-btn">
                                    <span>Book Now</span>
                                    <img src={Arrowright} alt="Arrow Icon" className="arrow-icon" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

        </>
    )
}

export default RentalDetails
