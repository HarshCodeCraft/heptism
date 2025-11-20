import React from "react";

const page = () => {
  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-dark text-white signup_page">
      <div className="row w-100 overflow-hidden p-5 ">
        <div className="col-lg-6 d-flex flex-column align-items-center justify-content-end left-panel text-center left-panel">
          <h1 className="fw-bold w-50 mb-5">Get Your Design Done</h1>
        </div>

        <div className="col-lg-6 bg-transparent text-white p-5 d-flex flex-column justify-content-center">
          <div className="text-left mb-4">
            <h3 className="fw-bold">Reset Your Password</h3>
            <p className="text-secondary">Please confirm your new password.</p>
          </div>

          <form id="signupForm">
            <div className="mb-4">
              <label className="form-label text-white">Password *</label>
              <input
                type="password"
                className="form-control bg-transparent text-white"
                placeholder="**********"
                required
              />
            </div>
            <div className="mb-4">
              <label className="form-label text-white">
                Confirm Password *
              </label>
              <input
                type="password"
                className="form-control bg-transparent text-white"
                placeholder="**********"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-bold"
            >
              Reset Password
            </button>
          </form>

          <p className="text-center mt-3 text-secondary">
            <a href="#" className="text-info text-decoration-none">
              <i className="bi bi-arrow-left"></i> Back to Login Screen
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
