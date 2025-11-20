"use client";
import React from "react";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Testimonial = () => {
  const reviews = [
    {
      text: "We're a full-stack digital product agency specializing in design, strategy, and development.",
      name: "Genny 303",
      date: "Jul 09, 2023",
      img: "/Ellipse.png",
    },
    {
      text: "Startups, nonprofits, and enterprises count on us to launch beautiful apps.",
      name: "Genny 303",
      date: "Jul 09, 2023",
      img: "/Ellipse.png",
    },
    {
      text: "We bring ideas to life with strong UI/UX, solid development, and clean execution.",
      name: "Genny 303",
      date: "Jul 09, 2023",
      img: "/Ellipse.png",
    },
    {
      text: "We bring ideas to life with strong UI/UX, solid development, and clean execution.",
      name: "Genny 303",
      date: "Jul 09, 2023",
      img: "/Ellipse.png",
    },
    {
      text: "We bring ideas to life with strong UI/UX, solid development, and clean execution.",
      name: "Genny 303",
      date: "Jul 09, 2023",
      img: "/Ellipse.png",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 0,
    cssEase: "linear",
    slidesToShow: 4,
    slidesToScroll: 1,
    pauseOnHover: false,
    swipeToSlide: true,
    responsive: [
      {
        breakpoint: 1024, // tablet
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600, // mobile
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="testimonial">
      <div className="container mb-5">
        <strong className="text-white justify-content-center d-flex fs-3 pt-2">
          Testimonials
        </strong>
      </div>

      {/* SLIDER WRAPPER */}
      <div className="testimonial-marquee">
        <div className="">
          <Slider {...settings}>
            {[...reviews, ...reviews].map((review, i) => (
              <div className="px-2" key={i}>
                <div className="review-card">
                  <div className="stars">
                    ★★★★★ <span className="rating">5.0</span>
                  </div>

                  <p className="review-text">{review.text}</p>

                  <div className="review-footer">
                    <img src={review.img} alt="Profile" className="avatar" />
                    <div className="reviewer-info">
                      <h4>{review.name}</h4>
                      <p>{review.date}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
