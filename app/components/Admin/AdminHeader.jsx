import React from "react";

const AdminHeader = () => {
  return (
    <div className="main-content" id="mainContent">
      <header className="header">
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
      </header>
    </div>
  );
};

export default AdminHeader;
