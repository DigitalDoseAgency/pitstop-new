// Services/GarageDetails [id]/GarageDetails.jsx
import React from "react";
import Hero from "./Hero/hero";
import OurServices from "./OurServices/OurServices";
import SpecialistBrands from "./SpecialistBrands/SpecialistBrands";
import Gallery from "./Gallery/Gallery";
import Reviews from "./Reviews/Reviews";
import ServicePromo from "./ServicePromo/ServicePromo";

function GarageDetails({ id }) {
  return (
    <div className="w-full">
      <Hero />
      <h2>Currently viewing Garage ID: {id}</h2>
      <OurServices />
      <SpecialistBrands />
      <Gallery />
      <Reviews />
      <ServicePromo />
    </div>
  );
}

export default GarageDetails;
