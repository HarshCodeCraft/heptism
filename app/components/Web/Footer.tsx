import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <div className="footer-logo">
            {/* <a
              className="navbar-brand d-flex align-items-center gap-2"
              href="#"
            > */}
              <img
                src="2.png"
                alt="logo"
                style={{
                  width: "50px",
                  height: "60px",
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
            {/* </a> */}
          </div>
          <p>
            We're a full-stack digital product agency specializing in design,
            strategy, and development for web and mobile applications.
          </p>
        </div>

        <div className="footer-right">
          <h1>
            Lets Connect <span>There</span>
          </h1>

          <div className="footer-columns">
            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                <li>Website Development</li>
                <li>UI/UX Design</li>
                <li>E-commerce</li>
                <li>Digital Marketing</li>
                <li>Marketing Automation</li>
                <li>Data Analytics</li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li>Website Development</li>
                <li>UI/UX Design</li>
                <li>E-commerce</li>
                <li>Digital Marketing</li>
                <li>Marketing Automation</li>
                <li>Data Analytics</li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Resources</h4>
              <ul>
                <li>Website Development</li>
                <li>UI/UX Design</li>
                <li>E-commerce</li>
                <li>Digital Marketing</li>
                <li>Marketing Automation</li>
                <li>Data Analytics</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2025 <span>Mystic Pegas.</span> All rights reserved.
        </p>
        <div className="footer-links">
          <a href="#">Users Terms & Conditions</a> |
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
