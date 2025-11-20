"use client";
import React from "react";
import Link from "next/link";

import { useRouter } from "next/navigation";

const Header = () => {
  const router = useRouter();
  const goToSignup = () => {
    router.push("/web-auth/signup");
  };
  return (
    <nav className="navbar px-3">
      <div className="container d-flex justify-content-between align-items-center">
        <a className="navbar-brand d-flex align-items-center gap-2" href="/">
          <img
            src="2.png"
            alt="logo"
            style={{
              width: "30px",
              height: "40px",
              objectFit: "cover",
            }}
          />
          <img
            src="1.png"
            alt="logo"
            style={{
              width: "155px",
              height: "55px",
              objectFit: "cover",
            }}
          />
        </a>

        <div className="menu-toggle d-lg-none">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="nav-links d-flex align-items-center" id="mainNav">
          <ul className="d-flex justify-content-around align-items-center gap-4 mb-0 list-unstyled">
            <li className="nav-item">
              <a className="nav-link" href="/">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/OurServices">
                Services
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/OurWork">
                Our Work
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/PricingPlan">
                Pricing
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Company
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/Resources">
                Resources
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/contact-us">
                Contact
              </a>
            </li>
          </ul>

          <div className="d-flex align-items-center ms-lg-5 mt-3 mt-lg-0">
            {/* <link rel="stylesheet" href="/web-auth/signup"> */}
            <button
              onClick={goToSignup}
              className="btn btn-accent rounded-pill px-4 py-2 me-2 text-white"
            >
              Sign in
            </button>
            {/* </link> */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
