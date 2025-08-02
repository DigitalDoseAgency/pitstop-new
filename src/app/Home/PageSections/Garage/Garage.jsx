'use client';

import React, { useRef, useState, useEffect } from 'react';
import { FaLocationDot } from "react-icons/fa6";
import { GoClockFill } from "react-icons/go";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa"; // You can replace with phone icon if you want
import { MdArrowOutward } from "react-icons/md";
import Image from 'next/image';

import './garage.css';

const Garage = () => {
    const sliderRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    useEffect(() => {
        const preventSelection = (e) => {
            if (isDragging) e.preventDefault();
        };

        document.addEventListener('selectstart', preventSelection);
        return () => document.removeEventListener('selectstart', preventSelection);
    }, [isDragging]);

    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartX(e.pageX - sliderRef.current.offsetLeft);
        setScrollLeft(sliderRef.current.scrollLeft);
        if (sliderRef.current) {
            sliderRef.current.style.cursor = 'grabbing';
            sliderRef.current.style.userSelect = 'none';
        }
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
        if (sliderRef.current) {
            sliderRef.current.style.cursor = 'grab';
            sliderRef.current.style.userSelect = '';
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        if (sliderRef.current) {
            sliderRef.current.style.cursor = 'grab';
            sliderRef.current.style.userSelect = '';
        }
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - sliderRef.current.offsetLeft;
        const walk = x - startX;
        sliderRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleTouchStart = (e) => {
        setIsDragging(true);
        setStartX(e.touches[0].clientX - sliderRef.current.offsetLeft);
        setScrollLeft(sliderRef.current.scrollLeft);
    };

    const handleTouchMove = (e) => {
        if (!isDragging) return;
        const x = e.touches[0].clientX - sliderRef.current.offsetLeft;
        const walk = x - startX;
        sliderRef.current.scrollLeft = scrollLeft - walk;
    };

    const garagesData = [
        {
            title: "Carzilla Auto Service",
            image: "/HomeAssets/garage/image 78.png",
            location: "36 20C St - Al Quoz - Al Quoz Industrial Area 2 - Dubai - UAE",
            hours: "8 AM - 11 PM",
            contact: "Mr. Owais: 04-2858346",
            services: ["Body Paint", "Engine Service", "AC Repair", "Wheel Alignment"],
            rating: 4.6,
        },
        {
            title: "Speed Motors Garage",
            image: "/HomeAssets/garage/image 78.png",
            location: "Al Quoz Industrial Area 3 - Dubai - UAE",
            hours: "8 AM - 10 PM",
            contact: "Mr. Irfan: 04-2947390",
            services: ["Oil Change", "Maintenance", "Brake Service", "Battery Replacement"],
            rating: 4.2,
        },
        {
            title: "Premium Auto Repair",
            image: "/HomeAssets/garage/image 78.png",
            location: "Sheikh Zayed Road - Dubai - UAE",
            hours: "7 AM - 10 PM",
            contact: "Mr. Owais: 04-2858346",
            services: ["Service History", "Transmission Repair", "Suspension Work"],
            rating: 4.0,
        },
        {
            title: "Luxury Car Service",
            image: "/HomeAssets/garage/image 78.png",
            location: "Jumeirah - Dubai - UAE",
            hours: "9 AM - 9 PM",
            contact: "Mr. Owais: 04-2858346",
            services: ["Detailing", "Body Paint", "Interior Cleaning", "Engine Diagnostics"],
            rating: 4.8,
        },
    ];



    const StarRating = ({ rating }) => {
        const stars = [];

        for (let i = 1; i <= 5; i++) {
            if (rating >= i) {
                stars.push(<FaStar key={i} className="star-icon filled" />);
            } else if (rating >= i - 0.5) {
                stars.push(<FaStarHalfAlt key={i} className="star-icon half" />);
            } else {
                stars.push(<FaRegStar key={i} className="star-icon empty" />);
            }
        }

        return <div className="star-rating">{stars}</div>;
    };

    return (
        <div className="garage-container">
            <h1 className='garage-heading'><span style={{color:"white"}}>Top</span> Garages</h1>
            <h2 className='garage-sub-heading'>"Your Pit Stop for Smooth Journeys”</h2>
            <div className="card-slider-container">
                <div
                    className={`card-slider ${isDragging ? 'dragging' : ''}`}
                    ref={sliderRef}
                    onMouseDown={handleMouseDown}
                    onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleMouseUp}
                >
                    {garagesData.map((garage, index) => (
                        <div key={index} className="card-item mb-2">
                            <div className="garage-card  m-lg-3 m-0">
                                <div className="garage-card-inner">
                                    <div className="garage-card-img">
                                        <Image
                                            src={garage.image}
                                            alt={garage.title}
                                            width={400}
                                            height={250}
                                            className="garage-main-img"
                                        />
                                    </div>
                                    <div className="garage-card-content">
                                        <h5 className="garage-title">{garage.title}</h5>

                                        <div className="star-rating">
                                            <StarRating rating={garage.rating} />
                                        </div>


                                        <div className='garage-location'>
                                            <span >
                                                <FaLocationDot className='garage-icons' />
                                            </span>
                                            <h3>
                                                {garage.location}
                                            </h3>
                                        </div>
                                        <div className='garage-time'>
                                            <span >
                                                <GoClockFill className='garage-icons' />
                                            </span>
                                            <h3>
                                                {garage.hours}
                                            </h3>
                                        </div>

                                        <div className="servicesGrid">
                                            {garage.services.map((service, index) => (
                                                <div key={index} className="serviceBox">
                                                    {service}
                                                </div>
                                            ))}
                                        </div>


                                        <button className='viewG-btn'>
                                            <h3>View Profile</h3>
                                            <span className='arrow-container'><MdArrowOutward className='upperArrow' /></span>
                                        </button>

                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Garage;
