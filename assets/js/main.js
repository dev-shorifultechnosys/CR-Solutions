/* ========================================================================== 
   CR Solutions — Vanilla JavaScript
   --------------------------------------------------------------------------
   No framework or dependency is required.
   Handles: sticky header state, accessible mobile nav, reveal animation,
   front-end contact-form feedback and the dynamic footer year.
   ========================================================================== */

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");

  /* Keep header readable after the page begins scrolling. */
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* Accessible mobile navigation drawer. */
  if (menuButton && primaryNav) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    };

    const openMenu = () => {
      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "Close navigation");
      primaryNav.classList.add("is-open");
      document.body.classList.add("nav-open");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      isOpen ? closeMenu() : openMenu();
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1040) closeMenu();
    });
  }

  /* Subtle section reveal animation, disabled for reduced-motion users. */
  const revealItems = document.querySelectorAll("[data-reveal]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" }
    );

    revealItems.forEach((item) => observer.observe(item));

    /*
      Safety release for automated full-page screenshots and very fast programmatic scrolling.
      It does not affect normal browsing because visible items still reveal immediately on entry.
    */
    window.setTimeout(() => {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      observer.disconnect();
    }, 1200);
  }

  /* Static contest build only: connect this form to WordPress or the approved CRM for production. */
  const contactForm = document.querySelector("[data-contact-form]");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const status = contactForm.querySelector(".form-status");

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      if (status) {
        status.textContent =
          "Thank you. Your project details are ready to be submitted to the CR Solutions team.";
        status.style.color = "var(--success)";
      }
    });
  }

  /* Footer year stays current without manual edits. */
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });
});
