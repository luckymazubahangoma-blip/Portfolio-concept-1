document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const projects = [...document.querySelectorAll("[data-project-grid] .work-project")];
  const status = document.querySelector(".work-filter-status");

  const applyFilter = (filter) => {
    let visible = 0;
    projects.forEach((project) => {
      const categories = (project.dataset.category || "").split(/\s+/);
      const show = filter === "all" || categories.includes(filter);
      project.classList.toggle("is-filtered-out", !show);
      if (show) visible += 1;
    });
    filterButtons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (status) status.textContent = `Showing ${visible} ${visible === 1 ? "project" : "projects"}`;
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });

  document.querySelectorAll("[data-open-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = document.getElementById(button.dataset.openProject);
      if (dialog && typeof dialog.showModal === "function") dialog.showModal();
    });
  });

  document.querySelectorAll(".project-dialog").forEach((dialog) => {
    dialog.querySelector("[data-close-project]")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
});