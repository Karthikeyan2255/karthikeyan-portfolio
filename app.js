// Safely set the current year in copyright notices
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Modal / Preview links
document.querySelectorAll(".preview").forEach(link => {
  link.addEventListener("click", () => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      const panel = document.querySelector(href);
      if (panel) panel.open = true;
    }
  });
});

const productDropdown = document.querySelector(".product-dropdown");
if (productDropdown) {
  productDropdown.addEventListener("mouseleave", () => {
    productDropdown.open = false;
  });
}

const mobileNavigation = document.querySelector(".mobile-navigation");
if (mobileNavigation) {
  let closeTimeout;
  const cancelClose = () => window.clearTimeout(closeTimeout);
  const scheduleClose = () => {
    cancelClose();
    closeTimeout = window.setTimeout(() => {
      mobileNavigation.open = false;
    }, 150);
  };

  mobileNavigation.addEventListener("mouseenter", cancelClose);
  mobileNavigation.addEventListener("mouseleave", scheduleClose);

  const mobileNavigationMenu = mobileNavigation.querySelector(".mobile-navigation-menu");
  if (mobileNavigationMenu) {
    mobileNavigationMenu.addEventListener("mouseenter", cancelClose);
    mobileNavigationMenu.addEventListener("mouseleave", scheduleClose);
  }

  mobileNavigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      cancelClose();
      mobileNavigation.open = false;
    });
  });

  document.addEventListener("click", event => {
    if (!mobileNavigation.contains(event.target)) {
      cancelClose();
      mobileNavigation.open = false;
    }
  });
}

// Scroll Reveal via IntersectionObserver
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -30px 0px"
  });

  revealElements.forEach(el => {
    // If element is already in viewport on initial load, reveal immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add("is-revealed");
    } else {
      revealObserver.observe(el);
    }
  });
} else {
  revealElements.forEach(el => el.classList.add("is-revealed"));
}

// Sticky Header glass effect without layout shift
const header = document.querySelector("header");
if (header) {
  let ticking = false;
  const updateHeader = () => {
    if (window.scrollY > 24) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });

  updateHeader();
}
