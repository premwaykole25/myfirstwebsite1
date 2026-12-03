/**
 * Portfolio Website Interactive Behavior
 * Pure Vanilla JavaScript (ES6+) — no external libraries required.
 */

// Mark document as JS-ready so scroll-reveal animations only hide elements when JS works
document.documentElement.classList.add("js-enabled");

const PROJECT_DETAILS = {
  taskflow: {
    title: "TaskFlow Planner",
    category: "Web App",
    image: "assets/images/project-1.svg",
    imageAlt: "TaskFlow Planner dashboard preview",
    summary:
      "A responsive daily task planner that helps students and developers organize tasks, filter by status, and track completion progress in real time.",
    highlights: [
      "Built a clean 2-column dashboard layout with CSS Grid and Flexbox.",
      "Saved and loaded tasks in browser localStorage so data stays after refresh.",
      "Created an SVG progress ring that updates dynamically as tasks are completed."
    ],
    tags: ["HTML5", "CSS Grid", "JavaScript", "localStorage"]
  },
  skycast: {
    title: "SkyCast Weather Analytics",
    category: "API & Data",
    image: "assets/images/project-2.svg",
    imageAlt: "SkyCast Weather Analytics card preview",
    summary:
      "A clean weather forecast interface displaying current conditions, temperature unit toggles, and a multi-day outlook card.",
    highlights: [
      "Practiced asynchronous JavaScript using fetch() with loading and error states.",
      "Added instant Celsius / Fahrenheit conversion without re-fetching data.",
      "Designed high-contrast cards that stay readable in both light and dark modes."
    ],
    tags: ["Semantic HTML", "Flexbox", "Fetch API", "Responsive UI"]
  },
  nova: {
    title: "Nova Studio Design System",
    category: "UI / Design",
    image: "assets/images/project-3.svg",
    imageAlt: "Nova Studio Design System landing page preview",
    summary:
      "A modern agency landing page paired with a reusable token-based CSS kit for buttons, cards, badges, and responsive grids.",
    highlights: [
      "Organized colors, spacing, and typography into reusable CSS custom properties.",
      "Added smooth hover transitions while honoring prefers-reduced-motion.",
      "Verified keyboard tab order and focus outlines across all interactive controls."
    ],
    tags: ["CSS Variables", "Animations", "Accessibility", "Mobile-First"]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileNav();
  initScrollEffects();
  initTypedRole();
  initScrollReveal();
  initSkillBars();
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  init3DTiltCards();
  updateFooterYear();
});

/**
 * 1. Light / Dark Theme Toggle with localStorage persistence
 */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  if (!toggleBtn) return;

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    const nextThemeLabel =
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    toggleBtn.setAttribute("aria-label", nextThemeLabel);
  };

  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      applyTheme(savedTheme);
    }
  } catch {
    // Ignore storage errors in restricted environments
  }

  toggleBtn.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Ignore storage errors
    }
  });
}

/**
 * 2. Responsive Mobile Navigation Drawer
 */
function initMobileNav() {
  const nav = document.getElementById("main-nav");
  const toggleBtn = document.getElementById("nav-toggle");
  if (!nav || !toggleBtn) return;

  const navLinks = nav.querySelectorAll(".nav-link");

  const setMenuOpen = (isOpen) => {
    nav.classList.toggle("is-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  };

  toggleBtn.addEventListener("click", () => {
    const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!currentlyOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("click", (event) => {
    const isOpen = nav.classList.contains("is-open");
    if (!isOpen) return;
    if (!nav.contains(event.target) && !toggleBtn.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });
}

/**
 * 3. Sticky Header Shadow, Back-to-Top Visibility & Active Section Link
 */
function initScrollEffects() {
  const header = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const onScroll = () => {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 16);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollY > 420);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

/**
 * 4. Subtle Typing Animation in Hero Title
 */
function initTypedRole() {
  const roleElement = document.getElementById("typed-role");
  if (!roleElement) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const phrases = [
    "modern websites",
    "responsive layouts",
    "clean JavaScript UIs"
  ];

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    roleElement.textContent = currentPhrase.slice(0, charIndex);

    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      delay = 1800;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 320;
    }

    window.setTimeout(tick, delay);
  };

  window.setTimeout(tick, 2000);
}

/**
 * 5. Scroll Reveal Animations via IntersectionObserver
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/**
 * 6. Animate Skill Progress Bars when Skills Section Appears
 */
function initSkillBars() {
  const skillsSection = document.getElementById("skills");
  const skillFills = document.querySelectorAll(".skill-fill");
  if (!skillsSection || skillFills.length === 0) return;

  const fillBars = () => {
    skillFills.forEach((bar) => {
      const targetLevel = bar.getAttribute("data-level") || "0";
      bar.style.width = `${targetLevel}%`;
    });
  };

  if (!("IntersectionObserver" in window)) {
    fillBars();
    return;
  }

  const skillsObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        fillBars();
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );

  skillsObserver.observe(skillsSection);
}

/**
 * 7. Interactive Project Category Filter
 */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  if (filterButtons.length === 0 || projectCards.length === 0) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = selectedFilter === "all" || category === selectedFilter;
        card.hidden = !shouldShow;
        if (shouldShow) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

/**
 * 8. Accessible Project Case Study Modal
 */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const triggerButtons = document.querySelectorAll(".project-detail-btn");
  if (!modal || !closeBtn || triggerButtons.length === 0) return;

  const modalTitle = document.getElementById("modal-title");
  const modalCategory = document.getElementById("modal-category");
  const modalImage = document.getElementById("modal-image");
  const modalSummary = document.getElementById("modal-summary");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");

  let lastFocusedElement = null;

  const populateList = (container, items) => {
    container.textContent = "";
    items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      container.appendChild(li);
    });
  };

  const openModal = (projectKey, triggerEl) => {
    const project = PROJECT_DETAILS[projectKey];
    if (!project) return;

    lastFocusedElement = triggerEl;
    modalTitle.textContent = project.title;
    modalCategory.textContent = project.category;
    modalImage.src = project.image;
    modalImage.alt = project.imageAlt;
    modalSummary.textContent = project.summary;
    populateList(modalHighlights, project.highlights);
    populateList(modalTags, project.tags);

    modal.hidden = false;
    document.body.classList.add("modal-open");
    closeBtn.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  };

  triggerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const projectKey = btn.getAttribute("data-project");
      openModal(projectKey, btn);
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

/**
 * 9. One-Click Email Copy Helper
 */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const emailLink = document.getElementById("contact-email");
  const feedback = document.getElementById("copy-feedback");
  if (!copyBtn || !emailLink || !feedback) return;

  let clearTimer = null;

  copyBtn.addEventListener("click", async () => {
    const emailText = emailLink.textContent.trim();

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailText);
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = emailText;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        tempInput.remove();
      }

      feedback.textContent = "Email copied to clipboard!";
      copyBtn.textContent = "Copied";
    } catch {
      feedback.textContent = `Copy manually: ${emailText}`;
    }

    window.clearTimeout(clearTimer);
    clearTimer = window.setTimeout(() => {
      feedback.textContent = "";
      copyBtn.textContent = "Copy";
    }, 2600);
  });
}

/**
 * 10. Contact Form Client-Side Validation & Feedback
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("name-error"),
      validate: (val) =>
        val.length >= 2 ? "" : "Please enter your name (at least 2 characters)."
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
          ? ""
          : "Please enter a valid email address."
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subject-error"),
      validate: (val) =>
        val.length >= 3 ? "" : "Please enter a subject (at least 3 characters)."
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("message-error"),
      validate: (val) =>
        val.length >= 10 ? "" : "Please write a message (at least 10 characters)."
    }
  };

  const validateField = (field) => {
    const value = field.input.value.trim();
    const errorMessage = field.validate(value);
    field.error.textContent = errorMessage;
    field.input.setAttribute("aria-invalid", errorMessage ? "true" : "false");
    return !errorMessage;
  };

  Object.values(fields).forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.input.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    statusEl.textContent = "";
    statusEl.className = "form-status";

    const results = Object.values(fields).map((field) => validateField(field));
    const isFormValid = results.every(Boolean);

    if (!isFormValid) {
      statusEl.textContent = "Please fix the highlighted fields before sending.";
      statusEl.classList.add("is-error");
      const firstInvalid = Object.values(fields).find(
        (field) => field.input.getAttribute("aria-invalid") === "true"
      );
      if (firstInvalid) firstInvalid.input.focus();
      return;
    }

    const senderName = fields.name.input.value.trim();
    statusEl.textContent = `Thanks, ${senderName}! Your message has been validated and prepared successfully.`;
    statusEl.classList.add("is-success");
    form.reset();

    Object.values(fields).forEach((field) => {
      field.input.removeAttribute("aria-invalid");
      field.error.textContent = "";
    });
  });
}

/**
 * 11. Interactive 3D Pointer Tilt & Specular Light Reflection
 */
function init3DTiltCards() {
  const tiltCards = document.querySelectorAll("[data-tilt]");
  if (tiltCards.length === 0) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (prefersReducedMotion || !hasFinePointer) return;

  tiltCards.forEach((card) => {
    const maxAngle = Number(card.getAttribute("data-tilt-max")) || 8;
    let rafId = null;

    const updateTilt = (clientX, clientY) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const relX = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
      const relY = Math.min(Math.max((clientY - rect.top) / rect.height, 0), 1);

      const rotateY = (relX - 0.5) * maxAngle * 2;
      const rotateX = (0.5 - relY) * maxAngle * 2;

      card.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
      card.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
      card.style.setProperty("--mx", `${(relX * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(relY * 100).toFixed(1)}%`);
    };

    card.addEventListener("mouseenter", () => {
      card.classList.add("is-tilting");
    });

    card.addEventListener("mousemove", (event) => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        updateTilt(event.clientX, event.clientY);
      });
    });

    card.addEventListener("mouseleave", () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      card.classList.remove("is-tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });
}

/**
 * 12. Set Dynamic Copyright Year
 */
function updateFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
