"use client";
import React from "react";
type ChildProps = {
  heading: string;
};
const Hero = ({ heading }: ChildProps) => {
  console.log("Heading from props:", heading);
  return (
    <>
      <main
        className="grid-bg wow animate__animated animate__fadeInUp"
        role="main"
        aria-labelledby="hero-heading"
      >
        <div className="hero-inner">
          <div className="lead-top">Get your design done</div>
          <h1 id="hero-heading" className="hero-title">
            {heading}x Faster
          </h1>
          <div
            className="underline"
            role="presentation"
            aria-hidden="true"
          ></div>
          <p className="hero-sub">
            We’re a full-stack digital product agency specializing in design,
            strategy, and development for web and mobile applications. Startups,
            nonprofits, and enterprises count on us to launch.
          </p>
          <div className="cta-row" aria-hidden="false">
            <div className="bg-cta rounded-pill custom-cta-width">
              <div className="border border-2 rounded-pill justify-content-md-between  d-flex align-items-center">
                <div className="col-md-7">
                  <div className="stat-box p-0 d-flex col-12 align-items-center">
                    <div className="avatar-group ml-0 col-6" aria-hidden="true">
                      <img
                        className="avatar"
                        src="https://randomuser.me/api/portraits/women/44.jpg"
                        alt=""
                      />
                      <img
                        className="avatar"
                        src="https://randomuser.me/api/portraits/men/46.jpg"
                        alt=""
                      />
                      <img
                        className="avatar"
                        src="https://randomuser.me/api/portraits/women/65.jpg"
                        alt=""
                      />
                      <img
                        className="avatar"
                        src="https://randomuser.me/api/portraits/men/18.jpg"
                        alt=""
                      />
                    </div>

                    <div className="stat-text ms-1 d-flex flex-column align-items-center w-100">
                      <div className="mb-1 d-flex align-items-center">
                        <strong>232k+ </strong>
                        <span style={{ opacity: 0.85 }}>
                          {" "}
                          &nbsp; Users use <br />
                          &nbsp; the web
                        </span>
                      </div>

                      <div className="mb-1 d-flex align-items-center">
                        <strong style={{ fontSize: "0.95rem" }}>511k+ </strong>
                        <span style={{ opacity: 0.85 }}>
                          {" "}
                          &nbsp; Users the <br />
                          &nbsp; website
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row col-md-5 m-0">
                  <button
                    className=" rounded-pill border-0 custom-cta p-2 text-white fw-bolder"
                    id="get-started-"
                    type="button"
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
export default Hero;
