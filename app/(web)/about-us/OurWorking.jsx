import React from "react";

function OurWorking() {
  return (
    <section class="process-section text-center p-0 py-2">
      <div class="container p-5">
        <div className="d-flex justify-content-center">
          <div className="w-50">
            <h1 class="fw-bold ">Our Working Process</h1>
            <p class="mb-5 mt-3 text-light">
              Select from best plan, ensuring a perfect match. Need more or
              less? Customize your subscription for a seamless fit!
            </p>
          </div>
        </div>

        <div class="row g-4">
          <div class="col-12 col-md-4">
            <div class="process-item">
              <div class="process-icon">
                <i class="bi bi-lightbulb"></i>
              </div>
              <div class="step-badge">Step 1</div>
              <h3 className="fw-bold">Research & Discovery</h3>
              <p class="process-text">
                Select from best plan, ensuring a perfect match. Need more <br/> or
                less? Customize your subscription for a seamless fit!
              </p>
            </div>
          </div>

          <div class="col-12 col-md-4">
            <div class="process-item">
              <div class="process-icon">
                <i class="bi bi-lightbulb"></i>
              </div>
              <div class="step-badge">Step 2</div>
              <h3 className="fw-bold">Research & Discovery</h3>
              <p class="process-text">
                Select from best plan, ensuring a perfect match. Need more or
                less? Customize your subscription for a seamless fit!
              </p>
            </div>
          </div>

          <div class="col-12 col-md-4">
            <div class="process-item">
              <div class="process-icon">
                <i class="bi bi-lightbulb"></i>
              </div>
              <div class="step-badge">Step 3</div>
              <h3 className="fw-bold">Research & Discovery</h3>
              <p class="process-text">
                Select from best plan, ensuring a perfect match. Need more or
                less? Customize your subscription for a seamless fit!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurWorking;
