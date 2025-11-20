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
            <h3 class="fw-bold">Create Your Account</h3>
            <p class="text-secondary">
              Please enter your details and start shopping.
            </p>
          </div>

          <button class="btn btn-outline-light d-flex align-items-center justify-content-center gap-2 mb-3">
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              width="20"
              alt="Google Logo"
            />
            Sign up with Google
          </button>

          <div class="divider text-secondary my-3">
            <span>or</span>
          </div>

          <form id="signupForm">
            <div class="mb-3">
              <label class="form-label text-white">Name *</label>
              <input
                type="text"
                class="form-control bg-transparent text-white"
                placeholder="Jhon Doe"
                required
              />
            </div>
            <div class="mb-3">
              <label class="form-label text-white">Email *</label>
              <input
                type="email"
                class="form-control bg-transparent text-white"
                placeholder="JhonDoe@example.com"
                required
              />
            </div>
            <div class="mb-4">
              <label class="form-label text-white">Password *</label>
              <input
                type="password"
                class="form-control bg-transparent text-white"
                placeholder="**********"
                required
              />
            </div>

            <button type="submit" class="btn btn-primary w-100 py-2 fw-bold">
              Create Account
            </button>
          </form>

          <p class="text-center mt-3 text-secondary">
            Already have an account?{" "}
            <a href="#" class="text-info text-decoration-none">
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
