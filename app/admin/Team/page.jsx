import React from "react";
import Link from "next/link";

function page() {
  return (
    <div id="dashboard" className="active fade-in">
      <div className="row g-4">
        <div className="col-12">
          <div className="card">
            {/* Header */}
            <div className="card-header d-flex justify-content-between align-items-center">
              <h2>Team Members Management</h2>

              <div className="d-flex gap-3 align-items-center">
                {/* Filter */}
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
                    <h6 className="mb-3">Filter Members</h6>

                    <div className="mb-3">
                      <label className="form-label">Designation</label>
                      <select className="form-select">
                        <option value="">Select</option>
                        <option>Web Designer</option>
                        <option>Developer</option>
                        <option>Manager</option>
                      </select>
                    </div>

                    <div className="d-flex gap-2">
                      <button className="btn btn-primary w-100">
                        <i className="ri-search-line me-1"></i> Apply
                      </button>
                    </div>
                  </div>
                </div>

                {/* Add Button */}
                <Link href="/admin/Team/AddMember" className="btn btn-primary">
                  ADD
                </Link>
              </div>
            </div>

            {/* Table */}
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Member</th>
                      <th>Image</th>
                      <th>Designation</th>
                      <th>Created</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>1</td>

                      <td>
                        <strong>Jenny Alexandra</strong>
                        <div className="small text-muted">Senior Designer</div>
                      </td>

                      <td>
                        <img
                          src="/Member1.png"
                          width="60"
                          height="60"
                          className="rounded"
                          alt="team"
                        />
                      </td>

                      <td>Web Designer</td>

                      <td>10 Feb 2025</td>

                      <td>
                        <Link
                          href="/admin/Team/EditMember"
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
