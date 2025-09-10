// NUVA Website JavaScript - Vanilla JS Implementation

document.addEventListener("DOMContentLoaded", function () {
  // Initialize all components
  initializeHamburgerMenu();
  initializeDropdownMenu();
  initializeThemeToggle();
  initializeAsideReplacement();
  initializeSmoothScrolling();
  initializeScrollAnimations();

  console.log("NUVA Website initialized successfully");
});

// Hamburger Menu Toggle (Mobile)
function initializeHamburgerMenu() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("show");

    // Add/remove body scroll lock for mobile menu
    document.body.style.overflow = navLinks.classList.contains("show")
      ? "hidden"
      : "";
  });

  // Close menu when clicking on a nav link (mobile)
  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      hamburger.classList.remove("active");
      navLinks.classList.remove("show");
      document.body.style.overflow = "";
    }
  });

  // Close menu when clicking outside (mobile)
  document.addEventListener("click", function (e) {
    if (
      window.innerWidth <= 767 &&
      !hamburger.contains(e.target) &&
      !navLinks.contains(e.target)
    ) {
      hamburger.classList.remove("active");
      navLinks.classList.remove("show");
      document.body.style.overflow = "";
    }
  });
}

// Dropdown Menu System
function initializeDropdownMenu() {
  const dropdownToggle = document.getElementById("dropdownToggle");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const settingsItem = document.getElementById("settingsItem");
  const settingsSubmenu = document.getElementById("settingsSubmenu");

  if (!dropdownToggle || !dropdownMenu) return;

  // Toggle main dropdown
  dropdownToggle.addEventListener("click", function (e) {
    e.stopPropagation();
    dropdownMenu.classList.toggle("show");

    // Close settings submenu if main dropdown is closing
    if (!dropdownMenu.classList.contains("show")) {
      settingsSubmenu?.classList.remove("show");
    }
  });

  // Toggle settings submenu
  if (settingsItem && settingsSubmenu) {
    settingsItem.addEventListener("click", function (e) {
      e.stopPropagation();
      settingsSubmenu.classList.toggle("show");
    });
  }

  // Close dropdowns when clicking outside
  document.addEventListener("click", function () {
    dropdownMenu.classList.remove("show");
    settingsSubmenu?.classList.remove("show");
  });

  // Prevent dropdown closure when clicking inside
  dropdownMenu.addEventListener("click", function (e) {
    e.stopPropagation();
  });

  if (settingsSubmenu) {
    settingsSubmenu.addEventListener("click", function (e) {
      e.stopPropagation();
    });
  }
}

// Theme Toggle System (Light/Dark Mode)
function initializeThemeToggle() {
  const themeToggle = document.getElementById("themeToggle");

  if (!themeToggle) return;

  // Load saved theme preference or default to dark
  const savedTheme = localStorage.getItem("nuva-theme") || "dark";
  applyTheme(savedTheme);
  themeToggle.checked = savedTheme === "dark";

  // Theme toggle event listener
  themeToggle.addEventListener("change", function () {
    const newTheme = this.checked ? "dark" : "light";
    applyTheme(newTheme);
    localStorage.setItem("nuva-theme", newTheme);

    // Add subtle animation feedback
    document.body.style.transition = "all 0.3s ease";
    setTimeout(() => {
      document.body.style.transition = "";
    }, 300);
  });
}

function applyTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("light-mode");
  } else {
    document.body.classList.remove("light-mode");
  }

  // Update meta theme-color for mobile browsers
  let metaThemeColor = document.querySelector("meta[name=theme-color]");
  if (!metaThemeColor) {
    metaThemeColor = document.createElement("meta");
    metaThemeColor.name = "theme-color";
    document.getElementsByTagName("head")[0].appendChild(metaThemeColor);
  }
  metaThemeColor.content = theme === "light" ? "#ffffff" : "#0a0a0a";
}

// Aside Content Replacement System
function initializeAsideReplacement() {
  const accountLink = document.getElementById("accountLink");
  const asideContent = document.getElementById("asideContent");
  const accountPanel = document.getElementById("accountPanel");
  const backButton = document.getElementById("backButton");

  if (!accountLink || !asideContent || !accountPanel || !backButton) return;

  // Show Account panel
  accountLink.addEventListener("click", function (e) {
    e.preventDefault();
    showAccountPanel();
  });

  // Back to original aside content
  backButton.addEventListener("click", function () {
    showAsideContent();
  });

  function showAccountPanel() {
    asideContent.style.display = "none";
    accountPanel.classList.add("show");

    // Close dropdown menu after selection
    const dropdownMenu = document.getElementById("dropdownMenu");
    const settingsSubmenu = document.getElementById("settingsSubmenu");
    dropdownMenu?.classList.remove("show");
    settingsSubmenu?.classList.remove("show");
  }

  function showAsideContent() {
    accountPanel.classList.remove("show");
    setTimeout(() => {
      asideContent.style.display = "flex";
    }, 150);
  }
}

// Smooth Scrolling for Secondary Navigation
function initializeSmoothScrolling() {
  const smoothScrollLinks = document.querySelectorAll(".smooth-scroll");

  smoothScrollLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerHeight = document.querySelector(".header").offsetHeight;
        const secondaryNavHeight =
          document.querySelector(".secondary-nav").offsetHeight;
        const offsetTop =
          targetElement.offsetTop - headerHeight - secondaryNavHeight - 20;

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });

        // Add active state to clicked link
        smoothScrollLinks.forEach((l) => l.classList.remove("active"));
        this.classList.add("active");
      }
    });
  });
}

// Scroll-based Animations
function initializeScrollAnimations() {
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const fadeObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
      }
    });
  }, observerOptions);

  // Observe articles and cards for fade-in effect
  const elementsToAnimate = document.querySelectorAll(
    ".article, .card, .aside-top, .aside-article, .aside-bottom"
  );
  elementsToAnimate.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    fadeObserver.observe(el);
  });

  // CSS for fade-in animation
  const style = document.createElement("style");
  style.textContent = `
        .fade-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
  document.head.appendChild(style);

  // Header background on scroll
  let lastScrollY = window.scrollY;
  const header = document.querySelector(".header");

  window.addEventListener("scroll", function () {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 100) {
      header.style.backgroundColor = "rgba(26, 26, 26, 0.95)";
      header.style.backdropFilter = "blur(20px)";
    } else {
      header.style.backgroundColor = "";
      header.style.backdropFilter = "blur(10px)";
    }

    lastScrollY = currentScrollY;
  });
}

// Contact Section Scroll (for Contact dropdown link)
document.addEventListener("click", function (e) {
  if (e.target.getAttribute("href") === "#contact") {
    e.preventDefault();

    // Try to scroll to contact section or redirect to contact.html
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      // If no contact section exists, redirect to contact.html
      window.location.href = "contact.html";
    }
  }
});

// Keyboard Navigation Support
document.addEventListener("keydown", function (e) {
  // ESC key closes all dropdowns
  if (e.key === "Escape") {
    const dropdownMenu = document.getElementById("dropdownMenu");
    const settingsSubmenu = document.getElementById("settingsSubmenu");
    const navLinks = document.getElementById("navLinks");
    const hamburger = document.getElementById("hamburger");

    dropdownMenu?.classList.remove("show");
    settingsSubmenu?.classList.remove("show");

    // Close mobile menu
    navLinks?.classList.remove("show");
    hamburger?.classList.remove("active");
    document.body.style.overflow = "";
  }

  // Enter key on theme toggle
  if (e.key === "Enter" && e.target.id === "themeToggle") {
    e.target.click();
  }
});

// Window Resize Handler
window.addEventListener("resize", function () {
  // Close mobile menu on resize to desktop
  if (window.innerWidth > 767) {
    const navLinks = document.getElementById("navLinks");
    const hamburger = document.getElementById("hamburger");

    navLinks?.classList.remove("show");
    hamburger?.classList.remove("active");
    document.body.style.overflow = "";
  }
});

// Performance optimization - Throttle scroll events
function throttle(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply throttling to scroll-heavy functions if needed
const throttledScrollHandler = throttle(function () {
  // Any intensive scroll operations can go here
}, 16); // ~60fps

window.addEventListener("scroll", throttledScrollHandler, { passive: true });

// Error Handling
window.addEventListener("error", function (e) {
  console.error("NUVA Website Error:", e.error);
});

// Accessibility enhancements
function enhanceAccessibility() {
  // Add ARIA labels to interactive elements
  const hamburger = document.getElementById("hamburger");
  const dropdownToggle = document.getElementById("dropdownToggle");

  if (hamburger) {
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.addEventListener("click", function () {
      const expanded = this.classList.contains("active");
      this.setAttribute("aria-expanded", expanded);
    });
  }

  if (dropdownToggle) {
    dropdownToggle.setAttribute("aria-expanded", "false");
    dropdownToggle.addEventListener("click", function () {
      const expanded = document
        .getElementById("dropdownMenu")
        .classList.contains("show");
      this.setAttribute("aria-expanded", expanded);
    });
  }
}

// Initialize accessibility features
enhanceAccessibility();
