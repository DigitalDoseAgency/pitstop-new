import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// import Navbar from "/src/components/Navbar/Navbar.jsx";
import "./home.css";
import Preloader from "/src/components/preloader/preloader.jsx";
import search from "./assets/Search.png";
import videoBg from "./assets/PitStopBg.mp4"; // Import video properly
import SlickSlider from "./components/slickslider/SlickSlider.jsx";
import CarSlider from "./components/carslider/carSlider.jsx";
import BuyRent from "./components/buyRent/buyrent.jsx";
import "./components/slickslider/slick.css";
import Garage from "./components/garage/Garage.jsx";
import Spareparts from "./components/spareparts/spareparts.jsx";
import Testimonials from "./components/testimonials/testimonials.jsx";
import MobileImageSlider from "./components/slickSliderMobile/slickSliderMobile.jsx";
import FAQ from "./components/faq/faq.jsx";
import { Search } from "lucide-react";
import { VscSettings } from "react-icons/vsc";

const HomePage = () => {
  const cardsData = [
    {
      id: 1,
      title: "Search spare parts for cars, Bike",
      description:
        "Easily find the right parts, vehicles, or rentals for your needs.",
    },
    {
      id: 2,
      title: "Select Services You Need",
      description:
        "Browse through inspection, garage services, and towing services based on your location and preferences.",
    },
    {
      id: 3,
      title: "Book or Buy Instantly",
      description:
        "Choose from a variety of options and book services or buy parts in just a few clicks.",
    },
    {
      id: 4,
      title: "Track Your Request",
      description:
        "Once your request is confirmed, track the progress of your service in real-time.",
    },
  ];

  return (
    <>
      <>
        <div className="video-container d-none d-md-block">
          <video autoPlay loop muted className="background-video">
            <source src={videoBg} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="content-overlay">
            <div className="search-card">
              <div className="hero-text">
                <h1>Auto Care, Simplified</h1>
                <h2 className="tagline">
                  Find <span>.</span> Fix <span>.</span> Drive <span>.</span>
                </h2>
              </div>
              <div className="search-container">
                <div className="search-input-container">
                  <input
                    type="text"
                    placeholder="Search Cars / Bikes / Spare Parts"
                    className="search-input"
                  />
                  <button className="search-button">
                    <img src={search} alt="search icon" />
                  </button>
                </div>
                <button className="explore-button">Explore Cars</button>
              </div>
            </div>
          </div>
        </div>
        {/* mobile section 1 */}

        <div className="mobile-section1 d-md-none">
          <h2 className="mobile-tagline mt-5 pt-5 text-center">
            Find <span>.</span> Fix <span>.</span> Drive <span>.</span>
          </h2>
          <div className="mobile-search-wrapper d-flex justify-content-center">
            <div className="mobile-search-container">
              <div className="search-input-container">
                <input
                  type="text"
                  placeholder="Search"
                  className="mobile-search-input"
                />
                <button className="search-button">
                  <Search size={18} color="#8C9199" />
                </button>
              </div>
              <div className="setting">
                <VscSettings color="white" size={25} />
              </div>
            </div>
          </div>
        </div>
      </>
      <div className="mobile-section2 my-4 d-md-none">
        {" "}
        <div className="hero-text2 text-center  ">
          <h1 className="p-2 p-md-0">
            One-stop hub for all automotive needs in the UAE
          </h1>
          <h2 className="tagline2">FAST, RELIABLE AND HASSLE-FREE</h2>
        </div>
        <MobileImageSlider/>
      </div>

      <div id="section2" className="section2 d-none d-md-block">
        <div className="hero-text2 text-center">
          <h1 className="p-2 p-md-0">
            One-stop hub for all automotive needs in the UAE
          </h1>
          <h2 className="tagline2">FAST, RELIABLE AND HASSLE-FREE</h2>
        </div>
        <SlickSlider />
      </div>
      <div id="section3" className="section3">
        <div className="hero-text3 text-center">
          <h1>
            How It <span>Works</span>
          </h1>
        </div>
        <div className="container">
          <div className="row">
            {/* First column with cards 1 and 2 */}
            <div className="col-md-6 col-12">
              {cardsData.slice(0, 2).map((card) => (
                <div key={card.id} className="mb-4">
                  <div className="custom-card d-flex align-items-center">
                    <h2 className="card-number me-3">0{card.id}</h2>
                    <div>
                      <h3 className="card-title">{card.title}</h3>
                      <p className="card-description my-2">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Second column with cards 3 and 4 */}
            <div className="col-md-6 col-12">
              {cardsData.slice(2, 4).map((card) => (
                <div key={card.id} className="mb-4">
                  <div className="custom-card d-flex align-items-center">
                    <h2 className="card-number me-3">0{card.id}</h2>
                    <div>
                      <h3 className="card-title">{card.title}</h3>
                      <p className="card-description my-2">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="section4">
        <div className="hero-text2 text-center">
          <h2 className="tagline3">Most Popular</h2>
          <h1>"Find Your Favorite Cars & Bikes Here"</h1>
        </div>

        <CarSlider />
      </div>

      <div className="section5">
        <div className="heading text-center">
          <h1 className="hero-text4">
            Top <span>Garages</span>
          </h1>
          <h1 className="tagline4">"Your Pit Stop for Smooth Journey"</h1>
        </div>
        <Garage />
      </div>
      <div className="section6">
        <BuyRent />
      </div>
      <div className="section7">
        <h2 className="tagline7">
          <span>Top Grade</span>
          <span>Verified</span>
          <span>Reliable</span>
        </h2>
        <Spareparts />
      </div>
      <div className="section8">
        <Testimonials />
      </div>
      <div className="9">
        <FAQ />
      </div>
    </>
  );
};

export default HomePage;
