import React from "react";

const page = () => {
  return (
    <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-dark text-white signup_page">
      <div class="row w-100 overflow-hidden p-5 ">
        <div class="col-lg-6 d-flex flex-column align-items-center justify-content-end left-panel text-center left-panel">
          <h1 class="fw-bold w-50 mb-5">Get Your Design Done</h1>
        </div>

        <div class="col-lg-6 bg-transparent text-white p-5 d-flex flex-column justify-content-center">
          <div class="text-left mb-4">
            <h3 class="fw-bold">Enter The Code</h3>
            <p class="text-secondary">
              Unlock your account and regain account control
            </p>
          </div>

          <div class="code-container d-flex justify-content-start gap-4 mb-4">
            <input type="text" maxlength="1" class="code-box" />
            <input type="text" maxlength="1" class="code-box" />
            <input type="text" maxlength="1" class="code-box" />
            <input type="text" maxlength="1" class="code-box" />
            <input type="text" maxlength="1" class="code-box" />
            <input type="text" maxlength="1" class="code-box" />
          </div>

          <button type="submit" class="btn btn-primary w-100 py-2 fw-bold">
            Verify Email
          </button>

          <p class="text-center mt-3 text-secondary">
            <a href="#" class="text-info text-decoration-none">
              <i class="bi bi-arrow-left"></i> Back to Login screen
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
