/* =========================================================
   OSR Portfolio — script.js
   Vanilla JS only
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Loading screen ---------- */
  window.addEventListener("load", function () {
    const loader = document.getElementById("loader");
    if (loader) {
      setTimeout(() => loader.classList.add("is-hidden"), 600);
    }
  });

  /* ---------- Theme toggle (localStorage) ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const STORAGE_KEY = "osr-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
  }

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeToggle.addEventListener("click", function () {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
  });

  /* ---------- Sticky navbar + scroll progress ---------- */
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle("is-scrolled", y > 30);
    backToTop.classList.toggle("is-visible", y > 500);

    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (y / docH) * 100 : 0;
    progress.style.width = pct + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  hamburger.addEventListener("click", function () {
    const open = navMenu.classList.toggle("is-open");
    hamburger.classList.toggle("is-open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });

  navMenu.querySelectorAll(".nav__link").forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("is-open");
      hamburger.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  /* ---------- Active link on scroll ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav__link");

  function activeLink() {
    const y = window.scrollY + 100;
    let currentId = "";
    sections.forEach(function (sec) {
      if (y >= sec.offsetTop) currentId = sec.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle(
        "is-active",
        link.getAttribute("href") === "#" + currentId
      );
    });
  }
  window.addEventListener("scroll", activeLink, { passive: true });

  /* ---------- Typing animation ---------- */
  const typedEl = document.getElementById("typed");
  const roles = ["Web Designer", "Frontend Developer", "Website Developer"];
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    const current = roles[roleIndex];
    if (!deleting) {
      typedEl.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      typedEl.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 50 : 90);
  }
  typeLoop();

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ---------- Animated skill bars ---------- */
  const skills = document.querySelectorAll(".skill");
  const skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const fill = entry.target.querySelector(".skill__fill");
          const level = entry.target.getAttribute("data-level");
          fill.style.width = level + "%";
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  skills.forEach(function (s) {
    skillObserver.observe(s);
  });

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll("[data-count]");
  const counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-count"), 10);
        const suffix = el.getAttribute("data-suffix") || "+";
        let count = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(function () {
          count += step;
          if (count >= target) {
            count = target;
            clearInterval(timer);
          }
          el.textContent = count + (count === target ? suffix : "");
        }, 30);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach(function (c) {
    counterObserver.observe(c);
  });

  /* ---------- Project filtering ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      const filter = btn.getAttribute("data-filter");

      projectCards.forEach(function (card) {
        const tags = card.getAttribute("data-tags").split(",");
        const show = filter === "all" || tags.indexOf(filter) !== -1;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- Testimonial slider ---------- */
  const track = document.getElementById("slider-track");
  const slides = track ? track.children.length : 0;
  const dotsWrap = document.getElementById("slider-dots");
  const prevBtn = document.getElementById("slider-prev");
  const nextBtn = document.getElementById("slider-next");
  let currentSlide = 0;
  let slideTimer;

  if (track && slides > 0) {
    for (let i = 0; i < slides; i++) {
      const dot = document.createElement("button");
      dot.setAttribute("aria-label", "Go to testimonial " + (i + 1));
      dot.addEventListener("click", function () {
        goToSlide(i);
        restartTimer();
      });
      dotsWrap.appendChild(dot);
    }

    function updateSlider() {
      track.style.transform = "translateX(-" + currentSlide * 100 + "%)";
      Array.from(dotsWrap.children).forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === currentSlide);
      });
    }

    function goToSlide(i) {
      currentSlide = (i + slides) % slides;
      updateSlider();
    }

    function nextSlide() {
      goToSlide(currentSlide + 1);
    }
    function prevSlide() {
      goToSlide(currentSlide - 1);
    }

    function restartTimer() {
      clearInterval(slideTimer);
      slideTimer = setInterval(nextSlide, 5000);
    }

    nextBtn.addEventListener("click", function () {
      nextSlide();
      restartTimer();
    });
    prevBtn.addEventListener("click", function () {
      prevSlide();
      restartTimer();
    });
    updateSlider();
    restartTimer();
  }

  
const form = document.getElementById("contact-form");
const successMsg = document.getElementById("form-success");
function setError(field, message) { field.classList.add("invalid");
const err = form.querySelector('[data-error-for="' + field.id + '"]');
if (err) err.textContent = message; } function clearError(field) { field.classList.remove("invalid");
const err = form.querySelector('[data-error-for="' + field.id + '"]');
if (err) err.textContent = ""; } function validateField(field) { const value = field.value.trim();
if (!value) { setError(field, "This field is required."); return false; } 
if (field.type === "email") { const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; if (!re.test(value)) 
{ setError(field, "Please enter a valid email address."); return false; } } 
if (field.id === "message" && value.length < 10) { setError(field, "Message must be at least 10 characters."); 
return false; } clearError(field); return true; }
 form.addEventListener("submit", function (e) { e.preventDefault();
const fields = form.querySelectorAll("input, textarea"); 
let valid = true; fields.forEach(function (field) 
{ if (!validateField(field)) valid = false; });
if (!valid) return;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  const text =
    "Name: " + name + "\n" +
    "Email: " + email + "\n" +
    "Subject: " + subject + "\n\n" +
    "Message:\n" + message;

  window.open(
    "https://wa.me/2348104943092?text=" + encodeURIComponent(text),
    "_blank"
  );

  successMsg.hidden = false;
  form.reset();

  setTimeout(function () {
    successMsg.hidden = true;
  }, 4000);
});
form.querySelectorAll("input, textarea").forEach(function (field) {
  field.addEventListener("input", function () {
    if (field.classList.contains("invalid")) {
      validateField(field);
    }
  });
});
})();

