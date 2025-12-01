import Hero from "./pageSections/Hero/Hero";
import PromoBanner from "./pageSections/PromoBanner/PromoBanner";
import SpareMain from "./pageSections/sparePartsMain/SpareMain";
import ProductCarousel from "./pageSections/ProductCarousel/ProductCarousel"
import HeroBanner from "./pageSections/HeroBanner/HeroBanner";
import CustomerReviews from "./pageSections/CustomerReviews/CustomerReviews"
import ProductSection from "./pageSections/ProductSection/ProductSection"

export default function SpareParts() {
  return (
    <>
      <Hero />
      <SpareMain />
      <PromoBanner/>
      <ProductCarousel/>
      <HeroBanner/>
      <CustomerReviews/>
      {/* <ProductSection/> */}
    </>
  );
}
