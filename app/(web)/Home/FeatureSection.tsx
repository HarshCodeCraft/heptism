import React from "react";

const FeatureSection = () => {
  return (
    <section className=" wow animate__animated animate__fadeInLeft">
      <div className="container creative-section">
        <div className="mt-5 px-0">
          <div className="text-center mb-0 w-100">
            <h2 className="fw-bold lh-sm display-6 d-flex justify-content-center align-items-center">
              We unlock the potential of
              <br /> your business with creative design
            </h2>
          </div>
          <div className="row d-flex flex-wrap  justify-content-between mt-1">
            <div className="col-md-12 d-flex flex-wrap justify-content-center justify-content-md-between mt-3">
              <div className="col-lg-4 col-md-4 mb-4 mb-md-0 text-center">
                <img
                  src="/img_office.png"
                  alt="Office Team"
                  className="img-fluid rounded-4 shadow-lg main-img"
                  style={{ height: "90%" }}
                />
              </div>

              <div className="col-lg-6 col-md-6 text-white px-3 text-center text-md-start mt-5">
                <p className="text-light mb-4 pl-4 pr-4">
                  From traditional PR and thought leadership campaigns to
                  storytelling and creative social media management, we’ve got
                  you covered. Something is not your average order-taking
                  vendor. We are proud to be the go-to partner for some of the
                  world’s biggest agencies and brands because they trust our
                  expertise.
                </p>
                <button className="btn btn-primary rounded-pill px-4 py-2 ml-4 fw-semibold explore-btn">
                  Explore Now →
                </button>
              </div>

              <div className="small-img-container col-md-2 col-lg-2">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80"
                  alt="Teamwork"
                  className="img-fluid rounded-4 shadow-lg small-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default FeatureSection;
