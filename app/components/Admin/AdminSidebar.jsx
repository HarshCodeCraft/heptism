import React from "react";

const AdminSidebar = () => {
  return (
    <div className="sidebar" id="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <a className="navbar-brand d-flex align-items-center gap-2" href="/">
            <img
              src="2.png"
              alt="logo"
              style={{
                width: "30px",
                height: "40px",
                objectFit: "cover",
              }}
            />
            <img
              src="1.png"
              alt="logo"
              style={{
                width: "155px",
                height: "55px",
                objectFit: "cover",
              }}
            />
          </a>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul className="nav flex-column">
          <li className="nav-item">
            <a className="nav-link active" href="/admin">
              <i className="ri-dashboard-line"></i>
              <span> Dashboard</span>
            </a>
          </li>
          <li className="nav-item">
            <a
              className="nav-link d-flex justify-content-between align-items-center"
              data-bs-toggle="collapse"
              href="#webMangament"
              aria-expanded="false"
            >
              <span>
                <i className="ri-settings-line"></i> Web Mangament
              </span>

              <i className="ri-arrow-down-s-line"></i>
            </a>

            <ul className="collapse nav flex-column ms-4" id="webMangament">
              <li className="nav-item">
                <a className="nav-link d-flex" href="/admin/Services">
                  <i className="ri-service-line"></i>
                  <span> Services Mangement</span>
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link d-flex" href="">
                  <i className="ri-briefcase-line"></i>
                  <span> Our Work</span>
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link d-flex" href="/admin/PricingPlan">
                  <i className="ri-price-tag-3-line"></i>
                  <span> Pricing Plan</span>
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link d-flex" href="/admin/Team">
                  <i className="ri-team-line"></i>
                  <span> Team Members</span>
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link d-flex" href="/admin/Careers">
                  <i className="ri-user-search-line"></i>
                  <span> Careers</span>
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link d-flex justify-content-between align-items-center"
                  data-bs-toggle="collapse"
                  href="#resources"
                  aria-expanded="false"
                >
                  <span>
                    <i className="ri-folder-line"></i> Resources
                  </span>

                  <i className="ri-arrow-down-s-line"></i>
                </a>
                <ul className="collapse nav flex-column ms-4" id="resources">
                  <li className="nav-item">
                    <a className="nav-link d-flex" href="">
                      <i className="ri-article-line"></i>
                      <span> Blog Articles</span>
                    </a>
                  </li>

                  <li className="nav-item">
                    <a className="nav-link d-flex" href="">
                      <i className="ri-file-list-3-line"></i>
                      <span> Case Studies</span>
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li className="nav-item">
            <a
              className="nav-link d-flex justify-content-between align-items-center"
              data-bs-toggle="collapse"
              href="#settingsMenu"
              aria-expanded="false"
            >
              <span>
                <i className="ri-settings-line"></i> Settings
              </span>

              <i className="ri-arrow-down-s-line"></i>
            </a>

            <ul className="collapse nav flex-column ms-4" id="settingsMenu">
              <li className="nav-item">
                <a className="nav-link d-flex" href="">
                  <i className="ri-service-line"></i>
                  <span> Services Mangement</span>
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link d-flex" href="">
                  <i className="ri-briefcase-line"></i>
                  <span> Our Work</span>
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link d-flex" href="">
                  <i className="ri-price-tag-3-line"></i>
                  <span> Pricing Plan</span>
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link d-flex" href="">
                  <i className="ri-team-line"></i>
                  <span> Team Members</span>
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link d-flex" href="">
                  <i className="ri-user-search-line"></i>
                  <span> Careers</span>
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link d-flex" href="">
                  <i className="ri-notification-line"></i>
                  <span> Push Notifications</span>
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link d-flex" href="">
                  <i className="ri-contacts-line"></i>
                  <span> Contact Requests</span>
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default AdminSidebar;
