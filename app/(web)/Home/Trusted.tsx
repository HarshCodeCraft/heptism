import React from "react";

const Trusted = () => {
  return (
    <section className="trusted-section wow animate__animated animate__fadeInLeft text-white">
      <div className="trusted-container d-flex justify-content-between align-items-center">
        <div className="trusted-left col-5">
          <div className="">
            <div>
              <h3>
                Trusted by fast-moving brands
                <br />& agencies worldwide
              </h3>
            </div>
          </div>

          <div className="trusted-stats">
            <div className="stat">
              <h2>8,000+</h2>
              <p>Tasks Delivered</p>
            </div>
            <div className="stat">
              <h2>300+</h2>
              <p>Brands</p>
            </div>
          </div>
        </div>

        <div className="trusted-right col-7">
          <div className="">
            <img className="mb-5" src="Logo_python3.png" alt="brand" />
            <img className="" src="Logo_python3.png" alt="brand" />
          </div>
        </div>
      </div>
    </section>
  );
};
export default Trusted;
