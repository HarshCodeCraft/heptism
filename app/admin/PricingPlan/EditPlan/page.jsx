import React from "react";
import Link from "next/link";
function page() {
  return (
    <div>
      <div id="dashboard" className="content-section active fade-in">
        <div className="row g-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h2>Subscription Plans Update</h2>
                <div>
                  <a href="/admin/PricingPlan" className="btn btn-primary">
                    <i className="ri-corner-down-left-fill goBack"></i>
                  </a>
                </div>
              </div>

              <div className="card-body">
                <div className="row g-4">
                  <div className="col-md-4">
                    <label className="form-label">Badge Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Eg: Star / Pro / Premium"
                      value="Star"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Plan Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Eg: Starter Monthly"
                      value="Starter Monthly"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Plan Validity (Days)</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Eg: 30"
                      value="30"
                    />
                  </div>

                  <div className="col-md-12">
                    <label className="form-label">Short Description</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Eg: Perfect for getting started..."
                      value="Perfect for getting started and learning."
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Actual Price</label>
                    <input type="text" className="form-control" value="₹1000" />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Discounted Price</label>
                    <input type="text" className="form-control" value="₹799" />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Billing Text</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="/Month, Billed Annually"
                      value="/Month, Billed Annually"
                    />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label">Feature Count 1</label>
                    <input type="text" className="form-control" value="2.5K" />
                  </div>

                  <div className="col-md-9">
                    <label className="form-label">Feature Text 1</label>
                    <input
                      type="text"
                      className="form-control"
                      value="Workflow Executions with unlimited steps"
                    />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label">Feature Count 2</label>
                    <input type="text" className="form-control" value="2.5K" />
                  </div>

                  <div className="col-md-9">
                    <label className="form-label">Feature Text 2</label>
                    <input
                      type="text"
                      className="form-control"
                      value="Unlimited workflow steps"
                    />
                  </div>

                  <div className="col-md-12">
                    <label className="form-label">Hosted By</label>
                    <input
                      type="text"
                      className="form-control"
                      value="Hosted by Mystic Pegas"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">
                      Included Features (One per line)
                    </label>
                    <textarea className="form-control" rows="5">
                      1 Shared Project 5 Concurrent Executions Unlimited Users
                      Forum Support
                    </textarea>
                  </div>

                  <div className="col-12 text-end">
                    <button type="submit" className="btn btn-login">
                      Update Plan
                    </button>
                  </div>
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
