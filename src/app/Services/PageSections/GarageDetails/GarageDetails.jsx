import React from 'react'
import Hero from './Hero/hero'
import OurServices from './OurServices/OurServices'
import SpecialistBrands from './SpecialistBrands/SpecialistBrands'
import Gallery from './Gallery/Gallery'
import Reviews from './Reviews/Reviews'
import ServicePromo from './ServicePromo/ServicePromo'
function GarageDetails() {
  return (
    <div className="100% w-full pr-[-20p]">


        <Hero/>
        <OurServices/>
        <SpecialistBrands/>
        <Gallery/>
        <Reviews/>
        <ServicePromo/>
    </div>
  )
}

export default GarageDetails