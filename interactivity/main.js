// Shared site chrome: inject the same navigation and footer on every page.
async function loadSharedSection(targetId, filePath) {
  const target = document.getElementById(targetId);
  if (!target) return;

  try {
    const response = await fetch(filePath);
    if (!response.ok) throw new Error(`Could not load ${filePath}: ${response.status}`);
    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
    return;
  }

  if (targetId === "site-navigation") initialiseNavigation(target);
  if (targetId === "site-footer") initialiseFooter(target);
}

function initialiseNavigation(target) {
  const header = target.querySelector(".site-header");
  const toggle = target.querySelector(".menu-toggle");
  const nav = target.querySelector(".primary-nav");
  if (!header || !toggle || !nav) return;

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  nav.querySelectorAll("a").forEach((link) => {
    if (link.getAttribute("href").split("#")[0] === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  const closeMenu = (returnFocus = false) => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
    header.classList.remove("menu-is-open");
    document.body.classList.remove("menu-open");
    if (returnFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-is-open", open);
    document.body.classList.toggle("menu-open", open);
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu()));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") closeMenu(true);
  });
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target) && toggle.getAttribute("aria-expanded") === "true") closeMenu();
  });

  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 18);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
}

function initialiseFooter(target) {
  const footer = target.querySelector(".site-footer");
  if (!footer) return;

  const backToTop = footer.querySelector("[data-back-to-top]");
  backToTop?.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    footer.classList.add("paint-is-visible");
    return;
  }

  const paintObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      footer.classList.add("paint-is-visible");
      paintObserver.unobserve(footer);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
  paintObserver.observe(footer);
}

document.addEventListener("DOMContentLoaded", () => {
  loadSharedSection("site-navigation", "sections/navbar.html");
  loadSharedSection("site-footer", "sections/footer.html");
});