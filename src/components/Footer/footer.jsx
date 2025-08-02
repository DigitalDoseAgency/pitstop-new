import React from "react";
import "./footer.css";
import footerLogo from "../../../public/NavAssets/PitStopLog.webp";
import facebook from "./assets/facebook.svg";
import instagram from "./assets/instagram.svg";
import pinterest from "./assets/pinterest.svg";
import twitter from "./assets/twitter.svg";
import youtube from "./assets/youtube.svg";
import appstore from "./assets/appstore.svg";
import playstore from "./assets/playstore.svg";

const Footer = () => {
  return (
    <footer className="footer-container bg-black p-2 text-white">
      {/* Section: Links  */}
      <section>
        <div className="container text-md-start mt-5">
          {/* Grid row */}
          <div className="row mt-3">
            {/* Grid column */}
            <div className="col-md-3 col-lg-4 col-xl-3 mx-2 mb-4">
              {/* Content */}
              <div className="d-flex align-items-center">
                <div className="me-3">
                  <img
                    src={footerLogo}
                    height={44}
                    alt="PitStop Logo"
                  />
                </div>
                <h6 className="logo-text mb-0 d-md-none">
                  | Find. Fix. Drive.
                </h6>
              </div>
              <p className="d-none d-md-block mt-3">
                "Your one-stop destination for all things automotive! Rent, buy, sell cars,
                find spare parts, and connect with top garages—all in one place. Experience
                seamless car services with trusted dealers and hassle-free transactions!"
              </p>
            </div>
            {/* Grid column */}

            {/* Company and Useful links in one row */}
            <div className="col-md-6 col-lg-4 col-xl-4 mx-auto mb-4 row">
              {/* Company Links */}
              <div className="col-6">
                <h6 className="text-uppercase footer-title fw-bold mb-4">
                  Company
                </h6>
                <p>
                  <a href="#!" className="text-reset text-decoration-none">
                    About
                  </a>
                </p>
                <p>
                  <a href="#!" className="text-reset text-decoration-none">
                    Services
                  </a>
                </p>
                <p>
                  <a href="#!" className="text-reset text-decoration-none">
                    Refund Policy
                  </a>
                </p>
                <p>
                  <a href="#!" className="text-reset text-decoration-none">
                    How it Works
                  </a>
                </p>
              </div>

              {/* Useful Links */}
              <div className="col-6">
                <h6 className="text-uppercase fw-bold mb-4 footer-title">
                  Useful links
                </h6>
                <p>
                  <a href="#!" className="text-reset text-decoration-none">
                    Car selling in Dubai
                  </a>
                </p>
                <p>
                  <a href="#!" className="text-reset text-decoration-none">
                    Car selling in Abu Dhabi
                  </a>
                </p>
              </div>
            </div>

            {/* Help section aligned with company section */}
            <div className="col-md-3 col-lg-3 col-xl-3 mx-2 mb-md-0 mb-4 text-md-start">
              <h6 className="text-uppercase fw-bold mb-4 footer-title">Help</h6>
              <a href="" className="text-decoration-none text-white">
                <p>Customer Support</p>
              </a>

              <a href="" className="text-decoration-none text-white">
                <p>Terms & Conditions</p>
              </a>
              <a href="" className="text-decoration-none text-white">
                <p>Privacy Policy</p>
              </a>
              <a href="" className="text-decoration-none text-white">
                <p>FAQs</p>
              </a>
            </div>
            {/* Grid column */}
          </div>

          {/* Social and Download App Section - Desktop */}
          <div className="row d-none d-md-flex mb-2">
            <div className="col-12">
              <div className="d-flex justify-content-between align-items-center">
                {/* Social icons on the left */}
                <div className="socials d-flex gap-3 py-4">
                  <a href="https://in.pinterest.com/" className="href">
                    <img src={pinterest} alt="Pinterest" />
                  </a>
                  <a href="https://www.facebook.com/" className="href">
                    <img src={facebook} alt="Facebook" />
                  </a>
                  <a href="https://x.com/" className="href">
                    <img src={twitter} alt="Twitter" />
                  </a>
                  <a href="https://www.youtube.com/" className="href">
                    <img src={youtube} alt="YouTube" />
                  </a>
                  <a href="https://www.instagram.com/" className="href">
                    <img src={instagram} alt="Instagram" />
                  </a>
                </div>

                {/* Download section on the right */}
                <div className="download-section d-flex align-items-center gap-3">
                  <h6 className="text-uppercase fw-bold mb-0 text-warning">
                    DOWNLOAD PITSTOP APP
                  </h6>
                  <div className="d-flex gap-3">
                    <a href="#">
                      <img src={appstore} alt="App Store" />
                    </a>
                    <a href="#">
                      <img src={playstore} alt="Play Store" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social media section centered below - visible only on mobile */}
          <div className="row d-md-none">
            <div className="col-12 mx-2 mb-4">
              {/* Socials Text */}
              <h6 className="text-uppercase footer-title fw-bold mb-1">
                Socials
              </h6>

              {/* Social Icons */}
              <div className="socials d-flex justify-content-start gap-4 py-4">
                <a href="https://in.pinterest.com/" className="href">
                  <img src={pinterest} alt="Pinterest" />
                </a>
                <a href="https://www.facebook.com/" className="href">
                  <img src={facebook} alt="Facebook" />
                </a>
                <a href="https://x.com/" className="href">
                  <img src={twitter} alt="Twitter" />
                </a>
                <a href="https://www.youtube.com/" className="href">
                  <img src={youtube} alt="YouTube" />
                </a>
                <a href="https://www.instagram.com/" className="href">
                  <img src={instagram} alt="Instagram" />
                </a>
              </div>

              {/* Download Section mobile */}
              <h6 className="text-uppercase footer-title fw-bold mb-1">
                DOWNLOAD PITSTOP APP
              </h6>
              <div className="download d-flex justify-content-start gap-4 py-4">
                <a href="#">
                  <img src={appstore} alt="App Store" />
                </a>
                <a href="#">
                  <img src={playstore} alt="Play Store" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-bottom border-secondary d-md-block d-none my-2"></div>

          {/* Copyright with consistent spacing */}
          <div className="d-md-block d-none py-2">
            &#169; 2025 PITSTOP All Right Reserved
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;