import React from "react";
import Link from "next/link";
function page() {
  return (
    <div id="dashboard" className="active fade-in">
      <div className="row g-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h2>Subscription Plans Management</h2>
              <div className="d-flex gap-3 align-items-center">
                <div className="dropdown">
                  <button
                    className="btn btn-outline-primary dropdown-toggle d-flex align-items-center"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <i className="ri-filter-3-line me-2"></i> Filter
                  </button>

                  <div
                    className="dropdown-menu p-4 shadow"
                    style={{ minWidth: 400 }}
                  >
                    <h6 className="mb-3">Analytics Filter</h6>

                    <div className="row mb-3">
                      <div className="col">
                        <label className="form-label">Start Date</label>
                        <input type="date" className="form-control" />
                      </div>
                      <div className="col">
                        <label className="form-label">End Date</label>
                        <input type="date" className="form-control" />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Plan Price</label>
                      <select className="form-select">
                        <option value="">Select Price Range</option>
                        <option value="0-100">$0 - $100</option>
                        <option value="101-500">$101 - $500</option>
                        <option value="501-1000">$501 - $1000</option>
                        <option value="1000+">$1000+</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Plan Validity</label>
                      <select className="form-select">
                        <option value="">Select Validity</option>
                        <option value="1-month">1 Month</option>
                        <option value="3-months">3 Months</option>
                        <option value="6-months">6 Months</option>
                        <option value="1-year">1 Year</option>
                      </select>
                    </div>

                    <div className="d-flex gap-2">
                      <button className="btn btn-primary w-100">
                        <i className="ri-search-line me-1"></i> Apply
                      </button>
                      {/* <!-- <button className="btn btn-outline-primary w-100">
                                                    <i className="ri-download-line me-1"></i> Export
                                                </button> --> */}
                    </div>
                  </div>
                </div>
                <div>
                  <a
                    href="/admin/PricingPlan/AddPlan"
                    className="btn btn-primary"
                  >
                    ADD
                  </a>
                </div>
              </div>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Plan</th>
                      <th>Badge</th>
                      <th>Price</th>
                      <th>Billing</th>
                      <th>Highlights</th>
                      <th>Created</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>1</td>

                      <td>
                        <strong>Starter Monthly</strong>
                        <div className="small text-muted">
                          Perfect for beginners...
                        </div>
                      </td>

                      <td>
                        <span className="badge bg-primary">Star</span>
                      </td>

                      <td>$200</td>

                      <td className="text-muted">/Month</td>

                      <td>
                        <span className="badge bg-light text-dark">
                          2.5K Exec
                        </span>
                        <span className="badge bg-light text-dark">
                          Unlimited Steps
                        </span>
                      </td>

                      <td>12 Feb 2025</td>

                      <td>
                        <a
                          href="/admin/PricingPlan/EditPlan"
                          className="action-btn btn-view"
                          title="Edit"
                        >
                          <i className="ri-edit-line"></i>
                        </a>
                        <button
                          className="action-btn btn-delete"
                          title="Delete"
                        >
                          <i className="ri-delete-bin-line"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
