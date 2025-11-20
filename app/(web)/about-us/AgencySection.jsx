import React from "react";

function AgencySection() {
  return (
    <>
      <section class="agency-section ">
        <div class="container p-5 py-0">
          <div class="row align-items-center">
            <div class="col-lg-6 mb-0 mb-lg-0 ">
              <img src="/img_office.png" alt="Office" class="left-img h-25" />
            </div>

            <div class="col-lg-6 content">
              <h2>We are Award Winning Digital Agency.</h2>
              <p>
                We’re a full-stack digital product agency specializing in
                design, strategy, and development for web and mobile.
              </p>

              <ul>
                <li>
                  <i class="fa-solid fa-check-circle"></i>1 Shared Project
                </li>
                <li>
                  <i class="fa-solid fa-check-circle"></i>5 Concurrent
                  Executions
                </li>
                <li>
                  <i class="fa-solid fa-check-circle"></i>Unlimited Users
                </li>
                <li>
                  <i class="fa-solid fa-check-circle"></i>Forum Support
                </li>
              </ul>

              <a href="#" class="btn btn-primary">
                View More <i class="fa-solid fa-arrow-right ms-2"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div class="main-image py-0 container p-5 rounded">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80"
          alt="Office Team"
          class="rounded"
        />
      </div>
    </>
  );
}

export default AgencySection;
