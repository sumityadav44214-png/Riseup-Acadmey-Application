document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const year = document.getElementById("year");
  const demoForm = document.getElementById("demo-form");

  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("nav-open");
      navToggle.classList.toggle("active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("nav-open");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ---------- Animated stat counters ---------- */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const counters = document.querySelectorAll(".stat-num");

  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-count"), 10) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1400;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(update);
  }

  if (counters.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      counters.forEach(el => {
        el.textContent = (el.getAttribute("data-count") || "0") + (el.getAttribute("data-suffix") || "");
      });
    } else {
      const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      counters.forEach(counter => counterObserver.observe(counter));
    }
  }

  /* ---------- Scroll reveal ---------- */
  const revealElements = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(el => el.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), i * 50);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealElements.forEach(el => revealObserver.observe(el));
  }

  /* ---------- Demo form -> WhatsApp ---------- */
  if (demoForm) {
    demoForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const studentName = document.getElementById("student-name")?.value.trim() || "";
      const parentName = document.getElementById("parent-name")?.value.trim() || "";
      const phone = document.getElementById("phone")?.value.trim() || "";
      const grade = document.getElementById("grade")?.value.trim() || "";
      const board = document.getElementById("board")?.value.trim() || "";
      const subject = document.getElementById("subject")?.value.trim() || "";
      const message = document.getElementById("message")?.value.trim() || "";

      const fields = [
        ["student-name", studentName],
        ["phone", phone],
        ["grade", grade],
        ["board", board],
        ["subject", subject],
      ];
      let valid = true;
      fields.forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (!val) { el.classList.add("invalid"); valid = false; }
        else { el.classList.remove("invalid"); }
      });
      if (!valid) {
        document.querySelector(".invalid")?.focus();
        return;
      }

      const lines = [
        "Hello RISEUP Academy, I would like to book a free demo class.",
        "",
        `Student Name: ${studentName}`,
      ];
      if (parentName) lines.push(`Parent Name: ${parentName}`);
      lines.push(`Phone: ${phone}`);
      lines.push(`Grade: ${grade}`);
      lines.push(`Board: ${board}`);
      lines.push(`Subject: ${subject}`);
      if (message) { lines.push(""); lines.push(`Message: ${message}`); }

      const text = encodeURIComponent(lines.join("\n"));
      window.open(`https://wa.me/918080223651?text=${text}`, "_blank", "noopener");
      demoForm.reset();
    });

    demoForm.querySelectorAll("input, select").forEach(field => {
      field.addEventListener("input", () => field.classList.remove("invalid"));
      field.addEventListener("change", () => field.classList.remove("invalid"));
    });
  }

  /* ---------- Sticky header shadow on scroll ---------- */
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".site-header");
    if (!header) return;
    if (window.scrollY > 20) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }, { passive: true });
});