// Load the shared navigation and footer into each page.
async function loadSharedSection(targetId, filePath) {
  const target = document.getElementById(targetId);
  if (!target) return;

  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`Could not load ${filePath}: ${response.status}`);
    }
    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
    return;
  }

  if (targetId !== "site-navigation") return;

  const header = target.querySelector(".site-header");
  const toggle = target.querySelector(".menu-toggle");
  const nav = target.querySelector(".primary-nav");
  if (!header || !toggle || !nav) return;

  // Mark the current page in the shared navigation.
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  nav.querySelectorAll("a").forEach((link) => {
    const linkPage = link.getAttribute("href").split("#")[0];
    if (linkPage === currentPage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    nav.classList.toggle("is-open", !isOpen);
    header.classList.toggle("menu-is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      nav.classList.remove("is-open");
      header.classList.remove("menu-is-open");
      document.body.classList.remove("menu-open");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadSharedSection("site-navigation", "sections/navbar.html");
  loadSharedSection("site-footer", "sections/footer.html");
});
