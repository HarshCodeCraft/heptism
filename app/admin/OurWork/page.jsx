import React from "react";
import Link from "next/link";

function page() {
  return (
    <div id="dashboard" className="active fade-in">
      <div className="row g-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h2>Our Work Management</h2>

              <div>
                <a href="/admin/OurWork/AddWork" className="btn btn-primary">
                  ADD WORK
                </a>
              </div>
            </div>

            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Preview</th>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Created</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>1</td>

                      <td>
                        <img
                          src="/Portfolio-Image.png"
                          width={80}
                          className="rounded"
                          alt="work"
                        />
                      </td>

                      <td>
                        <strong>Real-E-State Website</strong>
                        <div className="small text-muted">
                          Website Design & Development
                        </div>
                      </td>

                      <td>
                        <span className="badge bg-secondary">Websites</span>
                      </td>

                      <td>20 Feb 2025</td>

                      <td>
                        <a
                          href="/admin/OurWork/EditWork"
                          className="action-btn btn-view"
                        >
                          <i className="ri-edit-line"></i>
                        </a>
                        <button className="action-btn btn-delete">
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
