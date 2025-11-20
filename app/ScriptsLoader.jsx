"use client";

import { useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function ScriptsLoader() {
  useEffect(() => {
    // Load jQuery
    const jquery = document.createElement("script");
    jquery.src = "https://code.jquery.com/jquery-3.6.0.min.js";

    jquery.onload = () => {
      // Load Slick
      const slick = document.createElement("script");
      slick.src =
        "https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js";

      slick.onload = () => {
        // Wait until slider is in DOM
        setTimeout(() => {
          if (window.$ && window.$(".slider").length > 0) {
            window.$(".slider").slick({
              slidesToShow: 4,
              slidesToScroll: 1,
              autoplay: true,
              autoplaySpeed: 0,
              speed: 2000,
              cssEase: "linear",
              infinite: true,
              arrows: false,
              dots: false,
              pauseOnHover: false,
              variableWidth: true,
              swipe: false,
              touchMove: false,
            });
          }

          // call custom scripts
          initCustomScripts();
        }, 200);
      };

      document.body.appendChild(slick);
    };

    document.body.appendChild(jquery);
  }, []);

  return null;
}

function initCustomScripts() {
  console.log("Custom scripts loaded ✔");

  const sidebarToggle = document.querySelector("#sidebarToggle");
  const sidebar = document.querySelector("#sidebar");
  const mainContent = document.querySelector("#mainContent");

  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("active");
      mainContent.classList.toggle("active");
    });
  }

  const pathSegments = window.location.pathname.split("");
  const lastSegment = pathSegments[pathSegments.length - 1] || "Dashboard";
  const breadcrumbText = lastSegment.replace(".html", "").replace(/-/g, " ");
  const formattedText =
    breadcrumbText.charAt(0).toUpperCase() + breadcrumbText.slice(1);
  const breadcrumb = document.getElementById("breadcrumbActive");
  if (breadcrumb) breadcrumb.textContent = "";

  const users = {
    1: {
      name: "Alexander Johnson",
      email: "alex.johnson@school.edu",
      image: "/Elipse.png",
      companies: ["Amazon", "eBay", "Walmart"],
    },
    2: {
      name: "Michael Chen",
      email: "michael.chen@school.edu",
      image: "/Elipse.png",
      companies: ["Alibaba", "Flipkart"],
    },
    3: {
      name: "James Rodriguez",
      email: "james.rodriguez@school.edu",
      image: "/Elipse.png",
      companies: ["Target"],
    },
  };

  const tableBody = document.querySelector("#userSelected");

  function initChoices(selector, options = {}) {
    const el = document.querySelector(selector);
    if (el && window.Choices) {
      return new Choices(el, options);
    }
    return null;
  }

  const choices = initChoices("#role", {
    searchEnabled: true,
    removeItemButton: true,
    shouldSort: false,
    placeholderValue: "Select User...",
  });

  function addUserRow(id) {
    const user = users[id];
    if (!user) return;

    if (document.getElementById("user-row-" + id)) return;

    const col = document.createElement("div");
    col.className = "col-auto";
    col.setAttribute("id", "user-row-" + id);

    const selectId = `companies-user-select-${id}`;

    col.innerHTML = `
      <div class="col-auto">
          <div class="user-select">
              <div class="user">
                  <img src="${user.image}" class="w-100 h-100" alt="">
              </div>
              <div class="user-info">
                  <p class="user-name">${user.name}</p>
                  <p class="user-email">${user.email}</p>
                  <select id="${selectId}" class="form-select" multiple>
                    ${user.companies
                      .map((item) => `<option>${item}</option>`)
                      .join("")}
                  </select>
              </div>
              <div>
                  <button class="border-0 bg-white" onclick="removeUserRow(${id})">
                      <i class="ri-close-line"></i>
                  </button>
              </div>
          </div>
      </div>
    `;

    tableBody.appendChild(col);

    new Choices(`#${selectId}`, {
      searchEnabled: true,
      removeItemButton: true,
    });
  }

  window.removeUserRow = function (id) {
    const row = document.getElementById("user-row-" + id);
    if (row) row.remove();
    choices?.removeActiveItemsByValue(id.toString(), true);
  };

  choices?.passedElement.element.addEventListener("addItem", (event) => {
    addUserRow(event.detail.value);
  });

  choices?.passedElement.element.addEventListener("removeItem", (event) => {
    removeUserRow(event.detail.value);
  });

  $(document).ready(function () {
    if (localStorage.getItem("theme") === "dark") {
      $("body").addClass("dark");
      $(".tdnn").addClass("day");
      $(".tdnn i").removeClass("ri-moon-line").addClass("ri-sun-line");
    }

    $(".tdnn").click(function () {
      $("body").toggleClass("dark");
      $(this).toggleClass("day");

      const icon = $(this).find("i");

      if ($("body").hasClass("dark")) {
        icon.removeClass("ri-moon-line").addClass("ri-sun-line");
        localStorage.setItem("theme", "dark");
      } else {
        icon.removeClass("ri-sun-line").addClass("ri-moon-line");
        localStorage.setItem("theme", "light");
      }
    });
  });
}

// const bootstrap = document.createElement("script");
// bootstrap.src =
//   "https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js";
// bootstrap.defer = true;

// document.body.appendChild(bootstrap);
