// Contact page: scroll through one centred approach card at a time on every screen size.
document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector("[data-contact-track]");
  const stage = track?.querySelector(".contact-scroll-stage");
  const cards = track ? [...track.querySelectorAll("[data-contact-step]")] : [];

  if (track && stage && cards.length) {
    const mobile = window.matchMedia("(max-width:700px)");
    let step = 0;
    let maxTravel = 0;
    let queued = false;

    const activate = (index) => {
      cards.forEach((card, cardIndex) => {
        const active = cardIndex === index;
        card.classList.toggle("is-active", active);
        card.setAttribute("aria-expanded", String(active));
      });
    };

    const update = () => {
      const travelled = Math.min(maxTravel, Math.max(0, -track.getBoundingClientRect().top));
      const activeIndex = step
        ? Math.min(cards.length - 1, Math.round(travelled / step))
        : 0;
      activate(activeIndex);
      queued = false;
    };

    const measure = () => {
      step = Math.round(window.innerHeight * (mobile.matches ? 0.74 : 0.78));
      maxTravel = step * (cards.length - 1);
      const stageHeight = Math.max(stage.offsetHeight, window.innerHeight);
      track.style.height = `${stageHeight + maxTravel}px`;
      update();
    };

    const requestUpdate = () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(measure);
      observer.observe(stage);
    }

    measure();
    if (document.fonts?.ready) document.fonts.ready.then(measure);
  }

  const form = document.getElementById("agency-contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subject = encodeURIComponent(`New project enquiry — ${data.get("name")}`);
    const body = encodeURIComponent([
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Company: ${data.get("company") || "Not provided"}`,
      `Service: ${data.get("service")}`,
      `Budget: ${data.get("budget") || "Not provided"}`,
      `Timeline: ${data.get("timeline") || "Not provided"}`,
      "",
      "Project details:",
      data.get("message")
    ].join("\n"));

    status.textContent = "Your enquiry is ready. Your email app will open with the details filled in; add the studio's recipient address before sending.";
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });
});
