(function () {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  const navLinks = siteNav.querySelectorAll("a");
  const qrDialog = document.getElementById("qr-dialog");
  const openQrButtons = document.querySelectorAll("[data-open-qr]");
  const closeQrButton = document.querySelector("[data-close-qr]");

  function closeNav() {
    navToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  }

  navToggle.addEventListener("click", function () {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("click", function (event) {
    if (
      siteNav.classList.contains("is-open") &&
      !siteNav.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      closeNav();
    }
  });

  function openQrDialog() {
    if (typeof qrDialog.showModal === "function") {
      qrDialog.showModal();
    }
  }

  openQrButtons.forEach(function (button) {
    button.addEventListener("click", openQrDialog);
  });

  closeQrButton.addEventListener("click", function () {
    qrDialog.close();
  });

  qrDialog.addEventListener("click", function (event) {
    const rect = qrDialog.getBoundingClientRect();
    const isOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (isOutside) {
      qrDialog.close();
    }
  });

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach(function (element) {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
  }

  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll('.site-nav a[href^="#"]');

  if ("IntersectionObserver" in window && navAnchors.length) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          const id = entry.target.getAttribute("id");
          navAnchors.forEach(function (anchor) {
            const isActive = anchor.getAttribute("href") === "#" + id;
            anchor.style.color = isActive ? "var(--color-primary)" : "";
            anchor.style.fontWeight = isActive ? "600" : "";
          });
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }
})();
