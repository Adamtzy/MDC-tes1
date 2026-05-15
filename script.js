/* ============================================================
   MDC MANAGEMENT — script.js
   Handles: sticky navbar, mobile menu, scroll reveal, parallax, year
   ============================================================ */

(function () {
  "use strict";

  /* ----------------------------------------------------------
     NAVBAR — sticky + scroll class
  ---------------------------------------------------------- */
  var navbar = document.getElementById("navbar");

  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ----------------------------------------------------------
     MOBILE MENU — hamburger toggle
  ---------------------------------------------------------- */
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("nav-links");

  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
    document.body.style.overflow = navLinks.classList.contains("open") ? "hidden" : "";
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
      document.body.style.overflow = "";
    });
  });

  // Close menu on ESC key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
      document.body.style.overflow = "";
    }
  });

  /* ----------------------------------------------------------
     SCROLL REVEAL — IntersectionObserver
  ---------------------------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal");

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = parseInt(el.getAttribute("data-delay") || "0", 10);
          setTimeout(function () {
            el.classList.add("visible");
          }, delay);
          observer.unobserve(el);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -60px 0px"
    }
  );

  revealEls.forEach(function (el) {
    observer.observe(el);
  });

  /* ----------------------------------------------------------
     PARALLAX — hero image on scroll
  ---------------------------------------------------------- */
  var heroParallax = document.getElementById("hero-parallax");

  function handleParallax() {
    if (!heroParallax) return;
    var scrollY = window.scrollY;
    var speed = 0.35;
    heroParallax.style.transform = "translateY(" + scrollY * speed + "px)";
  }

  window.addEventListener("scroll", handleParallax, { passive: true });

  /* ----------------------------------------------------------
     FOOTER YEAR
  ---------------------------------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ----------------------------------------------------------
     SMOOTH ANCHOR SCROLL (for older browsers without CSS support)
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      if (targetId === "#") return;
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      var navbarH = navbar ? navbar.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - navbarH - 16;
      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });

  /* ----------------------------------------------------------
     CARD HOVER — staggered entrance for standards cards
  ---------------------------------------------------------- */
  var standardCards = document.querySelectorAll(".standard-card");
  standardCards.forEach(function (card, i) {
    card.style.transitionDelay = (i * 0.12) + "s";
  });

})();
