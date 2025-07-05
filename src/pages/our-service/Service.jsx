import React, { useState } from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import './service.css'
import carzillaPoster from './assets/carzillaPoster.svg'
import stars from './assets/4stars.svg'
import Arrowright from '../spare-parts/assets/Arrowright1.png'
import orangeArrow from './assets/orangeArrow.svg'
import serviceImg1 from './assets/serviceImg1.svg'
import serviceImg2 from './assets/serviceImg2.png'
import serviceImg3 from './assets/serviceImg3.svg'
import serviceImg4 from './assets/serviceImg4.svg'
import backArrow from './assets/backArrow.svg'
import nextArrow from './assets/nextArrow.svg'
import image from './assets/image.svg'
import image1 from './assets/image-2.svg'
import image2 from './assets/image-3.svg'
import image3 from './assets/image-4.svg'
import image4 from './assets/image-6.svg'
import image5 from './assets/image-5.svg'
import image6 from './assets/image-1.svg'
import image7 from './assets/image-7.svg'
import image8 from './assets/image-8.svg'
import image9 from './assets/image-9.svg'
import image10 from './assets/image-10.svg'
import image11 from './assets/image-11.svg'
import image12 from './assets/image-12.svg'
import image13 from './assets/image-13.svg'
import mobileCarImage1 from './assets/mobileCarImage1.svg'
import mobileCarImage2 from './assets/mobileCarImage2.svg'
import mobileCarImage3 from './assets/mobileCarImage3.svg'
import mobileCarImage4 from './assets/mobileCarImage4.svg'
import mobileCarImage5 from './assets/mobileCarImage5.svg'
import profilePhoto from './assets/profilePhoto.svg'
import ourGallaryMainImg from './assets/ourGallaryMainImg.svg'
import yellowBckground from './assets/yellowBckground.svg'
import farrariImg from './assets/farrariImg.svg'
import callmeBanner from './assets/callmeBanner.png'
import { Link } from 'react-router-dom';



const servicesData = [
    {
        id: 1,
        image: serviceImg1,
        title: 'Basic Services',
    },
    {
        id: 2,
        image: serviceImg2,
        title: 'Maintenance & Repairs',
    },
    {
        id: 3,
        image: serviceImg3,
        title: 'Electrical & Advanced Services',
    },
    {
        id: 4,
        image: serviceImg4,
        title: 'Body & Paint Services',
    },
];



const testimonials = [
    {
        id: 1,
        name: "Emma Johnson",
        image: profilePhoto,
        review:
            "Capable has truly transformed my social life. I've connected with amazing people and discovered new interests. Highly recommended!",
        rating: 5,
    },
    {
        id: 2,
        name: "Liam Smith",
        image: profilePhoto,
        review:
            "The experience has been fantastic! So many opportunities to grow and meet new people.",
        rating: 5,
    },
    {
        id: 3,
        name: "Olivia Brown",
        image: profilePhoto,
        review:
            "One of the best decisions I've made. The platform is intuitive and the community is amazing.",
        rating: 5,
    },
    {
        id: 4,
        name: "Olivia Brown",
        image: profilePhoto,
        review:
            "One of the best decisions I've made. The platform is intuitive and the community is amazing.",
        rating: 5,
    },
    {
        id: 5,
        name: "Olivia Brown",
        image: profilePhoto,
        review:
            "One of the best decisions I've made. The platform is intuitive and the community is amazing.",
        rating: 5,
    }
];

const Service = () => {

    const [startIndex, setStartIndex] = useState(0);
    const cardsPerPage = 4;

    const handleNext = () => {
        setStartIndex((prevIndex) => (prevIndex + 1) % servicesData.length);
    };

    const handlePrev = () => {
        setStartIndex((prevIndex) =>
            (prevIndex - 1 + servicesData.length) % servicesData.length
        );
    };

    const getVisibleCards = () => {
        const visible = [];
        for (let i = 0; i < cardsPerPage; i++) {
            const index = (startIndex + i) % servicesData.length;
            visible.push(servicesData[index]);
        }
        return visible;
    };


    return (
        <>

            <div className="poster-service">

                <img id='carzillaPoster' src={carzillaPoster} alt="carzillaPoster" />

                <div className='auto-service'>
                    <div className='Carzilla-heading'>
                        <h1><span style={{ color: "#f4b520" }}>Carzilla</span> Auto Service</h1>
                        <img src={stars} alt="stars" />
                    </div>

                    <div className='about-text'>
                        <h3>About Us</h3>
                        <p>Carzilla Auto Service, serving since January 2000, offers</p>
                        <p>expert maintenance and repairs for all car brands with 100%</p>
                        <p>quality service.</p>
                    </div>

                    <div className='location-time'>
                        <div className="location-time-text">
                            <span id='location-text'>
                                <h3>Location</h3>
                                <p>36 20C St - Al Quoz -</p>
                                <p>Al Quoz Industrial Area</p>
                                <p>2 - Dubai - United Arab </p>
                                <p>Emirates</p>
                            </span>
                            <span id='time-text'>
                                <h3>Time</h3>
                                <p>8 AM -11PM Ramadan</p>
                                <p>Timings - Monday to</p>
                                <p>Saturday - 8 AM to 4 PM</p>
                                <p>( Sunday Closed ) </p>
                            </span>
                        </div>

                        {/* <div className="booking-btns">
                            <Link to="/contact">
                                <button className="location-book-btn">
                                    <span>Contact Us</span>
                                    <img src={Arrowright} alt="Arrow Icon" className="arrow-icon" />
                                </button>
                            </Link>
                            <Link to="/bookingForm">
                                <button className="time-book-btn">
                                    <span>Book Appointment</span>
                                    <img src={orangeArrow} alt="Arrow Icon" className="arrow-icon" />
                                </button>
                            </Link>
                        </div> */}
                    </div>

                </div>
            </div>

            <div className="our-service-section">
                <div className="our-service-text">
                    <h1 className='our-service-heading'><span style={{ color: "black" }}>Our </span>Service</h1>
                    <p>Carzilla Auto Service is a professional car service center dedicated to delivering top-quality automotive care. We specialize in a wide</p>
                    <p>range of services, including maintenance, repairs, diagnostics, detailing, and doorstep car servicing. With expert technicians and modern</p>
                    <p>equipment, we ensure that every vehicle receives premium treatment. Our commitment is to provide reliable, efficient, and customer-</p>
                    <p>centric solutions, making car care hassle-free and seamless. At Carzilla Auto Service, your car gets the best—because we do 100% car!</p>
                </div>
            </div>

            {/* slider----------------------- */}
            <div className="slider-container">
                <button className="nav-button" onClick={handlePrev}>
                    <img src={backArrow} alt="backArrow" />
                </button>

                <div className="scroll-wrapper">
                    <div className="cards-wrapper">
                        {getVisibleCards().map((item) => (
                            <div className="service-card" key={item.id}>
                                <img src={item.image} alt={item.title} className="service-image" />
                                <div className="service-title">{item.title}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <button className="nav-button" onClick={handleNext}>
                    <img src={nextArrow} alt="nextArrow" />
                </button>
            </div>

            {/* //logos section */}

            <div className="logos-section">

                <h1 className="heading-logo">We are <span style={{ color: "#F4B520" }}>Specialist</span> of</h1>

                <div className="car-logos">
                    <img id="logo1" className="logo-svg" src={image} alt="logos" />
                    <img id="logo2" className="logo-svg" src={image1} alt="logos" />
                    <img id="logo3" className="logo-svg" src={image2} alt="logos" />
                    <img id="logo4" className="logo-svg" src={image3} alt="logos" />
                    <img id="logo5" className="logo-svg" src={image4} alt="logos" />
                    <img id="logo6" className="logo-svg" src={image5} alt="logos" />
                    <img id="logo7" className="logo-svg" src={image6} alt="logos" />
                    <img id="logo8" className="logo-svg" src={image7} alt="logos" />
                    <img id="logo9" className="logo-svg" src={image8} alt="logos" />
                    <img id="logo10" className="logo-svg" src={image9} alt="logos" />
                    <img id="logo11" className="logo-svg" src={image10} alt="logos" />
                    <img id="logo12" className="logo-svg" src={image11} alt="logos" />
                    <img id="logo13" className="logo-svg" src={image12} alt="logos" />
                    <img id="logo14" className="logo-svg" src={image13} alt="logos" />
                </div>

            </div>
            {/* our gallery----------------------- */}


            <div className="our-gallery">
                <h1 className='gallery-heading'><span style={{ color: "black" }}>Our </span>Gallery</h1>
                <img src={ourGallaryMainImg} alt="ourGallaryMainImg" />
            </div>

            {/* our gallery mobile----------------------- */}

            <div className="our-gallery-mobile">
                <h1 className='gallery-heading'><span style={{ color: "black" }}>Our </span>Gallery</h1>
                <div id='first-layer-section'>
                    <span><img src={mobileCarImage1} alt="mobileCarImage1" /></span>
                    <span><img src={mobileCarImage2} alt="mobileCarImage2" /></span>
                </div>

                <img id='middle-layer-section' src={mobileCarImage3} alt="mobileCarImage3" />

                <div id='last-layer-section'>
                    <span>
                        <img src={mobileCarImage4} alt="mobileCarImage4" />
                    </span>
                    <span>
                        <img src={mobileCarImage5} alt="mobileCarImage5" />
                    </span>
                </div>
            </div>

            {/* Garage Reviews----------------------- */}

            <div className="Garage-Reviews">
                <h1>Garage <span style={{ color: "#F4B520" }}>Reviews</span></h1>

                <div className="testimonial-slider-container">
                    <Swiper
                        modules={[FreeMode]}
                        grabCursor={true}
                        freeMode={true}
                        spaceBetween={15}
                        slidesPerView={1.1}
                        breakpoints={{
                            390: {
                                slidesPerView: 1.3,
                                spaceBetween: 10,
                            },
                            400: {
                                slidesPerView: 1.4,
                                spaceBetween: 15,
                            },
                            640: {
                                slidesPerView: 1.5,
                                spaceBetween: 20,
                            },
                            768: {
                                slidesPerView: 2.2,
                                spaceBetween: 25,

                            },
                            1024: {
                                slidesPerView: 4,
                            },
                        }}
                    >
                        {testimonials.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="testimonial-card">
                                    <div className="testimonial-header">
                                        <img src={item.image} alt={item.name} className="profile-img" />
                                        <div className="testimonial-name-rating">
                                            <h3>{item.name}</h3>
                                            <div className="stars">
                                                {Array(item.rating)
                                                    .fill()
                                                    .map((_, index) => (
                                                        <span key={index}>⭐</span>
                                                    ))}
                                            </div>
                                        </div>
                                    </div>
                                    <hr />
                                    <p className="testimonial-text">{item.review}</p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>

            <div className="car-banner-conatiner">

                <div className="banner-container">
                    <div className="text-section">
                        <h3 className="sub-heading">Mechanic at Your Door</h3>
                        <h2 className="main-heading">Fast, Professional, and 24/7</h2>
                        <button className="call-btn"><span>Call now</span></button>
                    </div>

                    <div className="image-section">
                        <div id='box'></div>
                        <h2 className="img-heading">Your Car,<br />Our Care</h2>
                        <img src={farrariImg} alt="Ferrari" className="car-img" />
                    </div>
                </div>
            </div>

        </>
    )
}

export default Service
