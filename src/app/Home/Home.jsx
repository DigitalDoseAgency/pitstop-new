import React from 'react'
import Hero from './PageSections/Hero/Hero'
import OneStep from './PageSections/One-Stop-Hub/OneStep'
import HowItWorks from './PageSections/How-it-Works/HowItWorks'
import CarSlider from './PageSections/CarSlider/CarSlider'
import Garage from './PageSections/Garage/Garage'
import Testimonials from './PageSections/testimonials/testimonials'
import TopGrade from './PageSections/TopGrade/TopGrade'

const Home = () => {
    return (
        <>
        <Hero/>
        <OneStep/>
        <HowItWorks/>
        <CarSlider/>
        <Garage/>
        <TopGrade/>
        {/* <Testimonials/> */}
        </>
    )
}

export default Home
