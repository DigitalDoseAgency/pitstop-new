'use client'
import EstimatePrice from "./FormFlow/EstimatePrice";
import Listings from "./PageSections/all-type-listings/Listings";
import CarListing from "./PageSections/car-listing/CarListing";
import HowItWorks from "./PageSections/how-it-works/HowItWorks";
import LandingBanner from "./PageSections/landing-banner/LandingBanner";
// import ListMyVehicle from "./PageSections/list-vehicle/ListMyVehicle";
import WhyUs from "./PageSections/why-choose-pitshop/WhyUs";



export default function BuyAndSell() {
    return (
        <>
        <LandingBanner/>
        <CarListing />
        <EstimatePrice/>
        <Listings/>
        <WhyUs/>
        <HowItWorks/>
        
       
        </>
    );
}
