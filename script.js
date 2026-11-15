const grid = document.getElementById("category-grid");
const overlay = document.getElementById("project-overlay");
const closePanel = document.getElementById("close-panel");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

document.getElementById("year").textContent = new Date().getFullYear();

function renderCategories() {
  grid.innerHTML = portfolioData.map((category, index) => `
    <button class="category-card" type="button" data-category="${category.id}" aria-label="Open ${category.title} projects">
      <div class="category-visual">
        <span class="card-number">${category.number} / 07</span>
        <div class="visual-shape"></div>
        <span class="card-arrow">↗</span>
      </div>
      <div class="category-info">
        <h3>${category.title}</h3>
        <p>${category.short}</p>
        <div class="category-meta"><span>Explore section</span><span>${category.projects.length} ${category.projects.length === 1 ? "project" : "projects"}</span></div>
      </div>
    </button>
  `).join("");
  grid.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => openCategory(card.dataset.category));
  });
}

function renderProject(project) {
  const mediaPath = project.media ? escapeHTML(project.media) : "";
  let media = "";
  if (mediaPath && project.type === "video") {
    media = `<video controls preload="metadata" src="${mediaPath}"></video>`;
  } else if (mediaPath && project.type === "audio") {
    media = `<audio controls preload="none" src="${mediaPath}"></audio>`;
  } else if (mediaPath && project.type === "image") {
    media = `<img loading="lazy" src="${mediaPath}" alt="${escapeHTML(project.title || "Project image")}">`;
  }
  const link = project.url ? `<a href="${escapeHTML(project.url)}" target="_blank" rel="noopener noreferrer">View original project ↗</a>` : "";
  return `<article class="project-item">
    ${project.role ? `<div class="role">${escapeHTML(project.role)}</div>` : ""}
    <h3>${escapeHTML(project.title || "Untitled project")}</h3>
    ${media}
    ${project.description ? `<p>${escapeHTML(project.description)}</p>` : ""}
    ${project.skills ? `<p><strong>Skills:</strong> ${escapeHTML(project.skills)}</p>` : ""}
    ${link}
  </article>`;
}

function openCategory(id) {
  const category = portfolioData.find(item => item.id === id);
  if (!category) return;
  document.getElementById("panel-eyebrow").textContent = `PORTFOLIO / ${category.number}`;
  document.getElementById("panel-title").textContent = category.title;
  document.getElementById("panel-description").textContent = category.description;
  const list = document.getElementById("project-list");
  list.innerHTML = category.projects.length
    ? category.projects.map(renderProject).join("")
    : `<div class="empty-state" style="grid-column:1/-1"><strong>Projects coming soon.</strong><br>This section is ready for your work. Add 4–5 of your strongest relevant projects in <code>projects.js</code> when you're ready.</div>`;
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closePanel.focus();
}
function closeCategory() {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}
closePanel.addEventListener("click", closeCategory);
overlay.addEventListener("click", event => { if (event.target === overlay) closeCategory(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeCategory(); });
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
renderCategories();
