import React from "react";
import Link from "next/link";

function page() {
  return (
    <div id="dashboard" className="active fade-in">
      <div className="row g-4">
        <div className="col-12">
          <div className="card">

            {/* HEADER */}
            <div className="card-header d-flex justify-content-between align-items-center">
              <h2>Services Management</h2>

              <div className="d-flex gap-3 align-items-center">
                {/* FILTER DROPDOWN */}
                <div className="dropdown">
                  <button
                    className="btn btn-outline-primary dropdown-toggle d-flex align-items-center"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <i className="ri-filter-3-line me-2"></i> Filter
                  </button>

                  <div className="dropdown-menu p-4 shadow" style={{ minWidth: 400 }}>
                    <h6 className="mb-3">Service Filter</h6>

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
                      <label className="form-label">Platform</label>
                      <select className="form-select">
                        <option value="">All Platforms</option>
                        <option value="wordpress">WordPress</option>
                        <option value="nextjs">Next.js</option>
                        <option value="react">React</option>
                        <option value="shopify">Shopify</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Turnaround</label>
                      <select className="form-select">
                        <option value="">Any</option>
                        <option value="1-day">1 Day</option>
                        <option value="2-day">2 Days</option>
                        <option value="week">1 Week</option>
                      </select>
                    </div>

                    <button className="btn btn-primary w-100">
                      <i className="ri-search-line me-1"></i> Apply
                    </button>
                  </div>
                </div>

                {/* ADD BUTTON */}
                <Link href="/admin/Services/AddServices" className="btn btn-primary">
                  ADD
                </Link>
              </div>
            </div>

            {/* TABLE SECTION */}
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Service</th>
                      <th>Turnaround</th>
                      <th>Platforms</th>
                      <th>Description</th>
                      <th>Created</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>1</td>

                      {/* SERVICE NAME */}
                      <td>
                        <strong>Custom Website Development</strong>
                        <div className="small text-muted">
                          Professional custom web design services.
                        </div>
                      </td>

                      {/* TURNAROUND */}
                      <td>1 Day Avg.</td>

                      {/* PLATFORMS */}
                      <td>
                        <span className="badge bg-light text-dark">WordPress</span>
                        <span className="badge bg-light text-dark">Next.js</span>
                      </td>

                      {/* SHORT DESCRIPTION */}
                      <td className="small text-muted">
                        Lorem ipsum dummy text...
                      </td>

                      {/* DATE */}
                      <td>11 Feb 2025</td>

                      {/* ACTION BUTTONS */}
                      <td>
                        <Link
                          href="/admin/Services/EditServices"
                          className="action-btn btn-view"
                          title="Edit"
                        >
                          <i className="ri-edit-line"></i>
                        </Link>

                        <button className="action-btn btn-delete" title="Delete">
                          <i className="ri-delete-bin-line"></i>
                        </button>
                      </td>
                    </tr>

                    {/* More rows dynamically */}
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
