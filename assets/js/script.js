'use strict';

// Sidebar contacts toggle on mobile.
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

sidebarBtn.addEventListener("click", function () {
  const isExpanded = sidebar.classList.toggle("active");
  const label = isExpanded ? "Hide Contacts" : "Show Contacts";
  sidebarBtn.setAttribute("aria-expanded", String(isExpanded));
  sidebarBtn.setAttribute("aria-label", label);
  sidebarBtn.querySelector("span").textContent = label;
});



// Expand each work disclosure from its button into one continuous card.
for (const details of document.querySelectorAll(".experience-details")) {
  const summary = details.querySelector("summary");
  let animation = null;
  let isExpanded = details.open;

  summary.addEventListener("click", function (event) {
    event.preventDefault();
    const start = details.getBoundingClientRect();
    if (animation) animation.cancel();

    isExpanded = !isExpanded;
    details.open = isExpanded;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !details.animate) {
      animation = null;
      return;
    }

    const end = details.getBoundingClientRect();
    // Keep the narrative visible until the closing animation finishes.
    details.open = true;
    animation = details.animate([
      { width: `${start.width}px`, height: `${start.height}px` },
      { width: `${end.width}px`, height: `${end.height}px` }
    ], { duration: 250, easing: "ease-in-out" });

    animation.onfinish = function () {
      details.open = isExpanded;
      animation = null;
    };
  });
}


// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// match navigation targets independently of their labels and order
for (const navigationLink of navigationLinks) {
  navigationLink.addEventListener("click", function () {
    const targetPage = this.dataset.navLink;

    for (const page of pages) {
      page.classList.toggle("active", page.dataset.page === targetPage);
    }

    for (const link of navigationLinks) {
      const isActive = link.dataset.navLink === targetPage;
      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    }

    window.scrollTo(0, 0);
  });
}
