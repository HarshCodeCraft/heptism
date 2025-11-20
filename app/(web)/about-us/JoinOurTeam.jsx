import React from "react";

function JoinOurTeam() {
  return (
    <>
      <section className="join-our-team text-center p-0 py-2">
        <div class="container p-0">
          <div className="d-flex justify-content-center">
            <div className="w-50 mt-5">
              <h1 class="fw-bold text-white">
                Join Our Team <br/> for Digital Innovation
              </h1>
              <p class="mb-5 mt-3 text-light">
                Select from best plan, ensuring a perfect match. Need more <br/>or
                less? Customize your subscription for a seamless fit!
              </p>
            </div>
          </div>
          <div class="main-image py-2 container p-5 rounded">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80"
              alt="Office Team"
              class="rounded "
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default JoinOurTeam;
