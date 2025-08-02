"use client"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import "./testimonials.css"
import left from "../../../../../public/HomeAssets/Testimonial/left.webp"
import right from "../../../../../public/HomeAssets/Testimonial/right.webp"
import centre from "../../../../../public/HomeAssets/Testimonial/centre.webp"
import prof1 from "../../../../../public/HomeAssets/Testimonial/profile1.webp"
import prof2 from "./assets/profile2.webp"
import prof3 from "./assets/profile3.webp"

import { ChevronLeft, ChevronRight } from 'lucide-react';

// Custom arrow components
const PrevArrow = (props) => {
  const { onClick } = props
  return (
    <div className="custom-arrow prev-arrow" onClick={onClick}>
      <ChevronLeft color="#525252" size={34} />
    </div>
  )
}

const NextArrow = (props) => {
  const { onClick } = props
  return (
    <div className="custom-arrow next-arrow" onClick={onClick}>
      <ChevronRight color="#525252" size={34} />
    </div>
  )
}

function Testimonials() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    swipeToSlide: true,

    centerMode: true,
    centerPadding: "0",
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          centerMode: true,
          centerPadding: "0",
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: "100px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: "50px",
        },
      },
      {
        breakpoint: 480,
        settings: {
          dots: false,

          slidesToShow: 1,
          centerMode: false,
          centerPadding: "0",
        },
      },
    ],
    customPaging: function(i) {
      return (
        <div className="custom-dot"></div>
      );
    },
  };

  const testimonials = [
    {
      id: 1,
      name: "Hannah Schmitt",
      backgroundImage: left,
      profileImage: prof1,
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim",
    },
    {
      id: 2,
      name: "Hannah Schmitt",
      backgroundImage: centre,
      profileImage: prof2,
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim",
    },
    {
      id: 3,
      name: "Hannah Schmitt",
      backgroundImage: right,
      profileImage: prof3,
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim",
    },
    // Duplicate testimonials to ensure infinite loop works smoothly
    {
      id: 4,
      name: "Hannah Schmitt",
      backgroundImage: left,
      profileImage: prof1,
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim",
    },
    {
      id: 5,
      name: "Hannah Schmitt",
      backgroundImage: centre,
      profileImage: prof2,
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim",
    },
    {
      id: 6,
      name: "Hannah Schmitt",
      backgroundImage: right,
      profileImage: prof3,
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cursus nibh mauris, nec turpis orci lectus maecenas. Suspendisse sed magna eget nibh in turpis. Consequat duis diam lacus arcu. Faucibus venenatis felis id augue sit cursus pellentesque enim",
    },
  ]

  return (
    <div className="testimonials-section">
      <div className="container">
        <h2 className="section-title text-center mb-9">
          What Our Clients Say <span className="highlight1">About Us</span>
        </h2>

        <div className="slider-container">
          <Slider {...settings}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-slide">
                <div className="testimonial-card">
                  <div className="card-content">
                    <div className="profile-image-wrapper">
                      <img 
                        src={testimonial.profileImage} 
                        alt={testimonial.name} 
                        className="profile-image"
                      />
                    </div>
                    
                    <div className="testimonial-background" style={{ backgroundImage: `url(${testimonial.backgroundImage})` }}>
                      <div className="testimonial-text-content">
                        <h3 className="client-name">{testimonial.name}</h3>
                        <div className="quote-marks">&ldquo;</div>
                        <p className="testimonial-text">{testimonial.text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  )
}

export default Testimonials