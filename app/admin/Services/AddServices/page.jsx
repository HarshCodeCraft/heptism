import React from "react";

function page() {
  return (
    <div id="dashboard" className="content-section active fade-in">
      <div className="row g-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h2>Add Development Service</h2>
              <a href="/admin/Services" className="btn btn-primary">
                <i className="ri-corner-down-left-fill"></i>
              </a>
            </div>

            <div className="card-body">
              <div className="row g-4">

                {/* Turnaround Time */}
                <div className="col-md-4">
                  <label className="form-label">Turnaround Time</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Eg: 1 Day Avg. Turnaround"
                  />
                </div>

                {/* Service Title */}
                <div className="col-md-8">
                  <label className="form-label">Service Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Eg: Custom Website Development"
                  />
                </div>

                {/* Description */}
                <div className="col-md-12">
                  <label className="form-label">Short Description</label>
                  <textarea
                    rows="4"
                    className="form-control"
                    placeholder="Eg: Lorem Ipsum is simply dummy text..."
                  ></textarea>
                </div>

                {/* Platforms */}
                <div className="col-md-12">
                  <label className="form-label">Platforms</label>

                  <div className="d-flex gap-2 flex-wrap">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="wordpress" />
                      <label className="form-check-label" htmlFor="wordpress">
                        Wordpress
                      </label>
                    </div>

                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="react" />
                      <label className="form-check-label" htmlFor="react">
                        ReactJS
                      </label>
                    </div>

                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="nextjs" />
                      <label className="form-check-label" htmlFor="nextjs">
                        NextJS
                      </label>
                    </div>

                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="shopify" />
                      <label className="form-check-label" htmlFor="shopify">
                        Shopify
                      </label>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="col-md-12">
                  <label className="form-label">Tags (Optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Eg: Web Development, Ecommerce, CMS"
                  />
                </div>

                {/* Submit */}
                <div className="col-12 text-end">
                  <button className="btn btn-login">Add Service</button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
