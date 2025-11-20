import React from "react";

function MeetOurTeam() {
  return (
    <>
      <section class="team-section py-0 p">
        <div class="container p-5 py-0">
          <div class="row align-items-center mb-4">
            <div class="col-md-8">
              <h2 class="team-title">
                Meet Our <br />
                <span>Professional Team</span>
              </h2>
            </div>

            <div class="col-md-4 text-md-end text-center mt-3">
              <a href="#" class="view-more-btn">
                View More
                <span class="arrow">&#8594;</span>
              </a>
            </div>
          </div>

          <div class="row g-4">
            <div class="col-12 col-md-4">
              <div class="team-card">
                <img src="/Member1.png" class="team-img" alt="Team Member" />
                <h4 class="team-name">Jenny Alexandra</h4>
                <p class="team-role">Web Designer</p>
              </div>
            </div>

            <div class="col-12 col-md-4">
              <div class="team-card">
                <img src="/Member1.png" class="team-img" alt="Team Member" />
                <h4 class="team-name">Jenny Alexandra</h4>
                <p class="team-role">Web Designer</p>
              </div>
            </div>

            <div class="col-12 col-md-4">
              <div class="team-card">
                <img src="/Member1.png" class="team-img" alt="Team Member" />
                <h4 class="team-name">Jenny Alexandra</h4>
                <p class="team-role">Web Designer</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default MeetOurTeam;
