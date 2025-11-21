"use client"; // Next.js 13+ app directory client component

import { useEffect, useState } from "react";
import Choices from "choices.js";
import "choices.js/public/assets/styles/choices.min.css";

const usersData = {
  1: {
    name: "Alexander Johnson",
    username: "",
    email: "alex.johnson@school.edu",
    mobile: "+91 98765 43210",
    gender: "Male",
    dob: "10-02-1999",
    status: true,
    image: "/assets/img/user/men-1.avif",
    companies: ["Amazon", "eBay", "Walmart"],
  },
  2: {
    name: "Michael Chen",
    username: "",
    email: "michael.chen@school.edu",
    mobile: "+91 98765 43211",
    gender: "Male",
    dob: "10-02-1999",
    status: true,
    image: "/assets/img/user/men-2.avif",
    companies: ["Alibaba", "Flipkart"],
  },
  3: {
    name: "James Rodriguez",
    username: "",
    email: "james.rodriguez@school.edu",
    mobile: "+91 98765 43212",
    gender: "Male",
    dob: "10-02-1999",
    status: false,
    image: "/assets/img/user/men-3.avif",
    companies: ["Target"],
  },
};

export default function ScriptAdmin() {
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [breadcrumb, setBreadcrumb] = useState("");

  useEffect(() => {
    // Sidebar toggle
    const sidebarToggle = document.querySelector("#sidebarToggle");
    const sidebar = document.querySelector("#sidebar");
    const mainContent = document.querySelector("#mainContent");

    const toggleSidebar = () => {
      sidebar?.classList.toggle("active");
      mainContent?.classList.toggle("active");
    };

    sidebarToggle?.addEventListener("click", toggleSidebar);

    // Breadcrumb
    const pathSegments = window.location.pathname.split("/");
    const lastSegment = pathSegments[pathSegments.length - 1] || "Dashboard";
    const breadcrumbText = lastSegment.replace(".html", "").replace(/-/g, " ");
    setBreadcrumb(
      breadcrumbText.charAt(0).toUpperCase() + breadcrumbText.slice(1)
    );

    // Cleanup
    return () => {
      sidebarToggle?.removeEventListener("click", toggleSidebar);
    };
  }, []);

  useEffect(() => {
    // Initialize Choices.js for dynamic selects
    const selects = document.querySelectorAll("select");
    selects.forEach((el) => {
      new Choices(el, {
        searchEnabled: true,
        itemSelectText: "",
        removeItemButton: true,
        shouldSort: false,
        placeholderValue: el.placeholder || "Select...",
        searchPlaceholderValue: "Search...",
      });
    });
  }, [selectedUsers]);

  const addUser = (id) => {
    if (!selectedUsers.includes(id)) {
      setSelectedUsers([...selectedUsers, id]);
    }
  };

  const removeUser = (id) => {
    setSelectedUsers(selectedUsers.filter((uid) => uid !== id));
  };

  return (
    <div>
      <nav>
        <span>Breadcrumb: {breadcrumb}</span>
      </nav>

      <div id="sidebarToggle">Toggle Sidebar</div>
      <div id="sidebar">Sidebar</div>
      <div id="mainContent">
        <h2>Selected Users</h2>
        <div id="userSelected" className="row">
          {selectedUsers.map((id) => {
            const user = usersData[id];
            return (
              <div key={id} className="col-auto">
                <div className="user-select">
                  <div className="user">
                    <img
                      src={user.image}
                      alt={user.name}
                      className="w-100 h-100"
                    />
                  </div>
                  <div className="user-info">
                    <p className="user-name">{user.name}</p>
                    <p className="user-email">{user.email}</p>
                    <select id={`companies-user-select-${id}`} multiple>
                      {user.companies.map((company) => (
                        <option key={company} value={company}>
                          {company}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <button onClick={() => removeUser(id)}>
                      <i className="ri-close-line"></i>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <h2>All Users</h2>
        {Object.entries(usersData).map(([id, user]) => (
          <button key={id} onClick={() => addUser(Number(id))}>
            Add {user.name}
          </button>
        ))}
      </div>
    </div>
  );
}
