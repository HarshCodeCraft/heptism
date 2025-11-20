import React from "react";

const page = () => {
  return (
    <>
      <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-dark text-white signup_page">
        <div className="row w-100 overflow-hidden p-5 ">
          <div className="col-lg-6 d-flex flex-column align-items-center justify-content-end left-panel text-center left-panel">
            <h1 className="fw-bold w-50 mb-5">Get Your Design Done</h1>
          </div>

          <div className="col-lg-6 bg-transparent text-white p-5 d-flex flex-column justify-content-center">
            <div className="text-left mb-4">
              <h3 className="fw-bold">Welcome Back Admin!</h3>
              <p className="text-secondary">
                Please enter your details and start shopping.
              </p>
            </div>

            <button className="btn btn-outline-light d-flex align-items-center justify-content-center gap-2 mb-3">
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                width="20"
                alt="Google Logo"
              />
              Sign up with Google
            </button>

            <div className="divider text-secondary my-3">
              <span>or</span>
            </div>

            <form id="signupForm">
              <div className="mb-3">
                <label className="form-label text-white">Name or Email *</label>
                <input
                  type="text"
                  className="form-control bg-transparent text-white"
                  placeholder="Enter Your Name or Email"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="form-label text-white">Password *</label>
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
                Log in
              </button>
            </form>

            <p className="text-center mt-3 text-secondary">
              {" "}
              <a href="#" className="text-info text-decoration-none">
                forget password
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
