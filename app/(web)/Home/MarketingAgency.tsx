import Reat from "react";

const MarketingAgency = () => {
  return (
    <>
      <section className=" wow animate__animated animate__fadeInRight">
        <div className="container creative-section2">
          <div className="row d-flex flex-wrap  justify-content-between">
            <div className="col-md-12 d-flex flex-wrap justify-content-center gap-2 mt-3">
              <div className="col-lg-4 col-md-4 mb-4 mb-md-0 text-center">
                <img
                  src="img_office.png"
                  alt="Office Team"
                  className="img-fluid rounded-4 shadow-lg main-img"
                  style={{ height: "90%" }}
                />
              </div>

              <div className="col-lg-6 col-md-6 text-white px-3  text-md-start ">
                <div className="mb-5 w-100">
                  <h2 className="fw-bold lh-sm display-6 ">
                    We are Leading <br /> Digital Marketing <br /> Agency
                  </h2>
                </div>
                <p className="text-light mb-4 ml-5 pl-4 pr-4">
                  From traditional PR and thought leadership campaigns to
                  storytelling and creative social media management, we’ve got
                  you covered. Something is not your average order-taking
                  vendor. We are proud to be the go-to partner for some of the
                  world’s biggest agencies and brands because they trust our
                  expertise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className=" wow animate__animated animate__fadeInLeft">
        <div className="container creative-section3">
          <div className="row d-flex flex-wrap">
            <div className="col-md-12 d-flex flex-wrap justify-content-center align-items-center gap-5 mt-3">
              <div className="col-lg-6 col-md-6 text-white px-3  text-md-start ">
                <div className="d-flex">
                  <div className="mb-5 w-100">
                    <h1 className="fw-bold lh-sm display-6 ">25k</h1>
                    <p className="text-light mb-0">Projects <br />completed</p>
                  </div>
                  <div className="mb-5 w-100">
                    <h1 className="fw-bold lh-sm display-6 ">8k</h1>
                    <p className="text-light mb-0">Happy <br />Customers</p>
                  </div>
                </div>
                <div className="d-flex">
                  <div className="mb-5 w-100">
                    <h1 className="fw-bold lh-sm display-6 ">15+</h1>
                    <p className="text-light mb-0">Year <br />Experience</p>
                  </div>
                  <div className="mb-5 w-100">
                    <h1 className="fw-bold lh-sm display-6 ">98</h1>
                    <p className="text-light mb-0">Award <br />Achievements</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-4 mb-4 mb-md-0 ">
                <img
                  src="img_office.png"
                  alt="Office Team"
                  className="img-fluid rounded-4 shadow-lg main-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default MarketingAgency;
