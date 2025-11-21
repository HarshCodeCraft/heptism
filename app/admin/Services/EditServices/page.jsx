import React from "react";
import Link from "next/link";

function page() {
  return (
    <div id="dashboard" className="content-section active fade-in">
      <div className="row g-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h2>Update Development Service</h2>
              <div>
                <a href="/admin/Services" className="btn btn-primary">
                  <i className="ri-corner-down-left-fill goBack"></i>
                </a>
              </div>
            </div>

            <div className="card-body">
              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label">Service Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Eg: Custom Website Development"
                    defaultValue="Custom Website Development"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Turnaround Time</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Eg: 1 Day Avg."
                    defaultValue="1 Day Avg."
                  />
                </div>

                <div className="col-md-12">
                  <label className="form-label">Short Description</label>
                  <textarea
                    className="form-control"
                    rows="2"
                    placeholder="Eg: Lorem ipsum dummy text..."
                  >
                    Lorem ipsum is simply dummy text of the printing and
                    typesetting industry.
                  </textarea>
                </div>

                <div className="col-md-12">
                  <label className="form-label">Long Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Service full description"
                  >
                    Lorem Ipsum is simply dummy text of the printing industry...
                  </textarea>
                </div>

                <div className="col-md-12">
                  <label className="form-label">
                    Platforms (Comma Separated)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Eg: WordPress, Next.js, Shopify"
                    defaultValue="WordPress, Next.js"
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Status</label>
                  <select className="form-select">
                    <option value="active">Active</option>
                    <option value="disabled">Disabled</option>
                  </select>
                </div>

                <div className="col-12 text-end">
                  <button type="submit" className="btn btn-login">
                    Update Service
                  </button>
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
