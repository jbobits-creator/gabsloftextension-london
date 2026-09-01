/* =============================================================================
   Matilda Bouciguez — English tutor
   Scroll reveals, sticky header, mobile nav, process rows, FAQ accordion,
   FAQ search, googly-eyed flower, contact form.
   ========================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Scroll reveals ---------------------------------------------------- */
  // Elements carry data-anim (slide | wipe | rise | zoom) and an optional
  // --d stagger. The observer only adds .is-in; all timing lives in CSS.
  var revealables = document.querySelectorAll(".reveal");

  if (reduced || !("IntersectionObserver" in window)) {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });

    revealables.forEach(function (el) { revealObserver.observe(el); });
  }

  /* --- Sticky header ----------------------------------------------------- */
  var header = document.getElementById("header");
  var onScroll = function () {
    header.classList.toggle("is-stuck", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Publish the header's measured height so scroll-margin-top can subtract it:
  // a jump link would otherwise park its target underneath the sticky bar.
  var syncHeaderHeight = function () {
    document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
  };
  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncHeaderHeight);

  /* --- Mobile navigation ------------------------------------------------- */
  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");

  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    links.classList.toggle("is-open", !open);
  });

  links.addEventListener("click", function (event) {
    if (!event.target.closest("a")) return;
    toggle.setAttribute("aria-expanded", "false");
    links.classList.remove("is-open");
  });

  /* --- Section highlighting in the nav ----------------------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link[href^='#']"));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle(
            "is-active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(function (section) { spy.observe(section); });
  }

  /* --- How it works: carry the hover state onto touch -------------------- */
  // The navy band is emphasis, not disclosure — every row's text is always
  // readable. :hover covers pointers; tapping gives touch users the same.
  var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));

  steps.forEach(function (step) {
    step.addEventListener("click", function () {
      steps.forEach(function (other) {
        other.classList.toggle("is-open", other === step);
      });
    });
  });

  /* --- FAQ accordion ----------------------------------------------------- */
  var faqButtons = Array.prototype.slice.call(document.querySelectorAll(".faq__q"));

  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var item = button.closest(".faq__item");
      var isOpen = button.getAttribute("aria-expanded") === "true";

      faqButtons.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        other.closest(".faq__item").classList.remove("is-open");
      });

      if (!isOpen) {
        button.setAttribute("aria-expanded", "true");
        item.classList.add("is-open");
      }
    });
  });

  /* --- FAQ search -------------------------------------------------------- */
  var search = document.getElementById("faq-search");
  var empty = document.getElementById("faq-empty");
  var faqItems = Array.prototype.slice.call(document.querySelectorAll(".faq__item"));

  search.addEventListener("input", function () {
    var query = search.value.trim().toLowerCase();
    var matches = 0;

    faqItems.forEach(function (item) {
      var hit = !query || item.textContent.toLowerCase().indexOf(query) !== -1;
      item.hidden = !hit;
      if (hit) matches++;
    });

    empty.hidden = matches !== 0;
  });

  /* --- Googly eyes on the flower ----------------------------------------- */
  var flower = document.getElementById("flower");
  var pupils = flower ? flower.querySelectorAll(".flower__pupil") : [];

  if (flower && pupils.length && !reduced && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("mousemove", function (event) {
      var box = flower.getBoundingClientRect();
      var angle = Math.atan2(
        event.clientY - (box.top + box.height / 2),
        event.clientX - (box.left + box.width / 2)
      );
      var x = Math.cos(angle) * 3.2;
      var y = Math.sin(angle) * 3.2;

      pupils.forEach(function (pupil) {
        pupil.setAttribute("transform", "translate(" + x.toFixed(2) + " " + y.toFixed(2) + ")");
      });
    }, { passive: true });
  }

  /* --- Contact form ------------------------------------------------------ */
  // No backend yet: validate, then tell the visitor how to reach Matilda.
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      status.textContent = "Please add your first name and a valid email address.";
      var firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    status.textContent =
      "Thanks — this form isn't connected to a mailbox yet. Hook it up to a form service, or email Matilda directly for now.";
  });

  /* --- Footer year ------------------------------------------------------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
