// Scroll reveals, responsive hero parallax and a lightweight reading-progress cue.
document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });

    revealItems.forEach((item) => {
      const siblings = item.parentElement ? [...item.parentElement.querySelectorAll(":scope > .reveal")] : [];
      const position = Math.max(0, siblings.indexOf(item));
      item.style.transitionDelay = `${Math.min(position, 4) * 85}ms`;
      observer.observe(item);
    });
  }

  if (reduceMotion) return;

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);

  let ticking = false;
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? window.scrollY / scrollable : 0;
    progress.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateProgress);
  }, { passive: true });
  updateProgress();

  const hero = document.querySelector(".hero-canvas");
  const collage = document.querySelector(".hero-collage");
  if (!hero || !collage) return;

  const moveArtwork = (clientX, clientY) => {
    const bounds = hero.getBoundingClientRect();
    const x = (clientX - bounds.left) / bounds.width - 0.5;
    const y = (clientY - bounds.top) / bounds.height - 0.5;
    collage.style.setProperty("--art-x", `${x * 10}px`);
    collage.style.setProperty("--art-y", `${y * 8}px`);
  };

  if (window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", (event) => moveArtwork(event.clientX, event.clientY), { passive: true });
    hero.addEventListener("pointerleave", () => {
      collage.style.setProperty("--art-x", "0px");
      collage.style.setProperty("--art-y", "0px");
    }, { passive: true });
  } else {
    hero.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") moveArtwork(event.clientX, event.clientY);
    }, { passive: true });
    hero.addEventListener("pointerup", () => {
      collage.style.setProperty("--art-x", "0px");
      collage.style.setProperty("--art-y", "0px");
    }, { passive: true });
  }
});


// FAQ sequence: one answer per scroll step, reversible in both directions.
document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector("[data-faq-track]");
  const stage = track?.querySelector(".faq-stage");
  const items = track ? [...track.querySelectorAll("[data-faq-item]")] : [];
  if (!track || !stage || !items.length) return;

  let scheduled = false;
  let stepSize = 0;
  let maxTravel = 0;

  const setActive = (index) => {
    items.forEach((item, itemIndex) => {
      const active = itemIndex === index;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-expanded", String(active));
    });
  };

  const measure = () => {
    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    stepSize = Math.round(window.innerHeight * (isMobile ? 0.83 : 0.76));
    const stageHeight = Math.max(stage.offsetHeight, window.innerHeight);
    maxTravel = stepSize * (items.length - 1);
    track.style.height = `${stageHeight + maxTravel}px`;
    updateFAQ();
  };

  const updateFAQ = () => {
    const travelled = Math.min(maxTravel, Math.max(0, -track.getBoundingClientRect().top));
    const activeIndex = stepSize > 0
      ? Math.min(items.length - 1, Math.round(travelled / stepSize))
      : 0;
    setActive(activeIndex);
    scheduled = false;
  };

  const requestUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateFAQ);
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", measure, { passive: true });
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
  }
  measure();
  if (document.fonts?.ready) document.fonts.ready.then(measure);
});
