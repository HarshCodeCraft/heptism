import AdminHeader from "../components/Admin/AdminHeader";
import React from "react";
const page = () => {
  return (
    <>
      <AdminHeader />
      <div className="main-content" id="mainContent">
        {/* <header className="header">
          <div className="header-left">
            <button className="sidebar-toggle" id="sidebarToggle">
              <i className="ri-menu-line"></i>
            </button>
            <div className="mt-3">
              <nav className="breadcrumb-nav">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"></li>
                  <li
                    className="breadcrumb-item active"
                    id="breadcrumbActive"
                  ></li>
                </ol>
              </nav>
            </div>
          </div>
          <div className="header-right">
            <div className="header-search">
              <input type="text" placeholder="Search anything..." />
              <i className="ri-search-line"></i>
            </div>
            <button className="notification-btn">
              <i className="ri-notification-line"></i>
              <span className="notification-badge">3</span>
            </button>

            <div className="tdnn">
              <i className="ri-moon-line moon"></i>
            </div>

            <div className="dropdown">
              <button
                className="user-menu"
                type="button"
                data-bs-toggle="dropdown"
              >
                <div className="user-avatar">AD</div>
                <div className="user-info">
                  <div className="user-name">Admin User</div>
                  <div className="user-role">Administrator</div>
                </div>
                <i className="ri-arrow-down-s-line"></i>
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <a className="dropdown-item" href="">
                    <i className="ri-user-line me-2"></i>Profile
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="">
                    <i className="ri-settings-line me-2"></i>Settings
                  </a>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <a className="dropdown-item" href="">
                    <i className="ri-logout-circle-line me-2"></i>Logout
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </header> */}

        <div className="content-area">
          <div id="dashboard" className="content-section active fade-in">
            <div className="row g-4">
              <div className="col-md-12">
                <div className="welcome-section">
                  <div className="welcome-content">
                    <h2 className="welcome-title">Welcome back, Admin!</h2>
                    <p className="welcome-subtitle">
                      Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="d-flex gap-3 align-items-center justify-content-end mb-4">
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
                      style={{ minWidth: "450px;" }}
                    >
                      <h6 className="mb-3">Invoice Filter</h6>

                      <div className="row mb-3">
                        <div className="col">
                          <label className="form-label">Start Date</label>
                          <input type="date" className="form-control" />
                        </div>
                        <div className="col mb-3">
                          <label className="form-label">End Date</label>
                          <input type="date" className="form-control" />
                        </div>
                      </div>
                      <div className="col mb-3">
                        <input type="date" className="form-control" />
                      </div>

                      <div className="d-flex gap-2">
                        <button className="btn btn-primary w-100">
                          <i className="ri-search-line me-1"></i> Apply
                        </button>
                        <button className="btn btn-outline-primary w-100">
                          <i className="ri-refresh-line me-1"></i> Reset
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="stat-card monthly-sub-card animate-count">
                      <div className="card-header">
                        <div className="card-icon">
                          <i className="ri-user-3-fill"></i>
                        </div>
                        <div className="trend-indicator trend-up">
                          <i className="ri-line-chart-line"></i>
                          23.4%
                        </div>
                      </div>
                      <div className="card-value" data-count="2156">
                        0
                      </div>
                      <div className="card-label">Total Users</div>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ widWidth: "92%" }}
                        ></div>
                      </div>
                      <div className="card-footer">
                        <span>
                          <i className="ri-star-fill"></i> User base growing
                          steadily
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="stat-card engagement-card animate-count">
                      <div className="card-header">
                        <div className="card-icon">
                          {/* <i className="ri-bill-fill"></i>  Invoice icon */}
                        </div>
                        <div className="trend-indicator trend-up">
                          <i className="ri-line-chart-line"></i>
                          12.5%
                        </div>
                      </div>
                      <div className="card-value" data-count="864">
                        0
                      </div>
                      <div className="card-label">Total Invoices</div>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ widWidth: "88%" }}
                        ></div>
                      </div>
                      <div className="card-footer">
                        <span>
                          <i className="ri-file-list-3-fill"></i> Billing cycle
                          on track
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="stat-card revenue-card animate-count">
                      <div className="card-header">
                        <div className="card-icon">
                          {/* <i className="ri-money-dollar-circle-fill"></i>  Revenue icon  */}
                        </div>
                        <div className="trend-indicator trend-up">
                          <i className="ri-line-chart-line"></i>
                          18.9%
                        </div>
                      </div>
                      <div className="card-value" data-count="284750">
                        $0
                      </div>
                      <div className="card-label">Revenue Generated</div>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ widWidth: "95%" }}
                        ></div>
                      </div>
                      <div className="card-footer">
                        <span>
                          <i className="ri-trophy-fill"></i> Monthly target: 95%
                          achieved
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="card">
                  <div className="card-header">
                    <h2>Recent User</h2>
                    <div>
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
                          style={{ "min-Width": "450px;" }}
                        >
                          <h6 className="mb-3">Analytics Filter</h6>

                          <div className="mb-3">
                            <label className="form-label">Time Period</label>
                            <select className="form-select">
                              <option>Today</option>
                              <option>This Week</option>
                              <option>This Month</option>
                              <option>This Year</option>
                              <option>Custom Range</option>
                            </select>
                          </div>

                          <div className="mb-3">
                            <label className="form-label">From Date</label>
                            <input type="date" className="form-control" />
                          </div>

                          <div className="mb-3">
                            <label className="form-label">To Date</label>
                            <input type="date" className="form-control" />
                          </div>

                          <div className="d-flex gap-2">
                            <button className="btn btn-primary w-100">
                              <i className="ri-search-line me-1"></i> Apply
                            </button>
                            <button className="btn btn-outline-primary w-100">
                              <i className="ri-download-line me-1"></i> Export
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card-body">
                    <div className="table-responsive">
                      <table className="table table-hover">
                        <thead>
                          <tr>
                            <th>User</th>
                            <th>Email & Mobile</th>
                            <th>Companies</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <div className="student-info">
                                <img
                                  src="/Ellipse.png"
                                  alt="Student"
                                  className="student-avatar"
                                />
                                <div>
                                  <p className="student-name">
                                    Alexander Johnson
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div>
                                <div className="fw-semibold">
                                  alex.johnson@school.edu
                                </div>
                                <small className="text-muted">
                                  +91 98765 43210
                                </small>
                              </div>
                            </td>
                            <td>
                              <span className="">BestBuy</span>
                              <span className="">Myntra</span>
                            </td>
                          </tr>

                          <tr>
                            <td>
                              <div className="student-info">
                                <img
                                  src="/Ellipse.png"
                                  alt="Student"
                                  className="student-avatar"
                                />
                                <div>
                                  <p className="student-name">Michael Chen</p>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div>
                                <div className="fw-semibold">
                                  michael.chen@school.edu
                                </div>
                                <small className="text-muted">
                                  +91 98765 43211
                                </small>
                              </div>
                            </td>
                            <td>
                              <span className="">Costco</span>
                              <span className="">Amazon</span>
                              <span className="">Flipkart</span>
                            </td>
                          </tr>

                          <tr>
                            <td>
                              <div className="student-info">
                                <img
                                  src="/Ellipse.png"
                                  alt="Student"
                                  className="student-avatar"
                                />
                                <div>
                                  <p className="student-name">
                                    James Rodriguez
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div>
                                <div className="fw-semibold">
                                  james.rodriguez@school.edu
                                </div>
                                <small className="text-muted">
                                  +91 98765 43212
                                </small>
                              </div>
                            </td>
                            <td>
                              <span className="">Nike</span>
                              <span className="">Adidas</span>
                            </td>
                          </tr>

                          <tr>
                            <td>
                              <div className="student-info">
                                <img
                                  src="/Ellipse.png"
                                  alt="Student"
                                  className="student-avatar"
                                />
                                <div>
                                  <p className="student-name">David Wilson</p>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div>
                                <div className="fw-semibold">
                                  david.wilson@school.edu
                                </div>
                                <small className="text-muted">
                                  +91 98765 43213
                                </small>
                              </div>
                            </td>
                            <td>
                              <span className="">Apple</span>
                              <span className="">Samsung</span>
                            </td>
                          </tr>

                          <tr>
                            <td>
                              <div className="student-info">
                                <img
                                  src="/Ellipse.png"
                                  alt="Student"
                                  className="student-avatar"
                                />
                                <div>
                                  <p className="student-name">Ryan Thompson</p>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div>
                                <div className="fw-semibold">
                                  ryan.thompson@school.edu
                                </div>
                                <small className="text-muted">
                                  +91 98765 43214
                                </small>
                              </div>
                            </td>
                            <td>
                              <span className="">Walmart</span>x
                              <span className="">Target</span>
                              <span className="">Reliance</span>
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
        </div>
      </div>
    </>
  );
};
export default page;
