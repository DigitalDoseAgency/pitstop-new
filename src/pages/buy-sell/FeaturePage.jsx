import React from 'react'
import LandingBanner from './components/landing-banner/LandingBanner'
import CarListing from './components/car-listing/CarListing'
import ListMyVehicle from './components/list-vehicle/ListMyVehicle'
import Listings from './components/all-type-listings/Listings'
import WhyUs from './components/why-choose-pitshop/WhyUs'
import HowItWorks from './components/how-it-works/HowItWorks'

const FeaturePage = () => {
  return (
    <>
      <LandingBanner/>
      <CarListing/>
      <ListMyVehicle/>
      <Listings/>
      <WhyUs/>
      <HowItWorks/>
    </>
  )
}

export default FeaturePage
