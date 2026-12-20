const grid = document.getElementById("category-grid");
const overlay = document.getElementById("project-overlay");
const closePanel = document.getElementById("close-panel");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

document.getElementById("year").textContent = new Date().getFullYear();


/* =====================================
   LOAD PROJECTS FROM SUPABASE
===================================== */

async function loadPortfolioData() {
  if (
    !window.supabase ||
    !window.SUPABASE_URL ||
    !window.SUPABASE_PUBLISHABLE_KEY ||
    window.SUPABASE_URL.includes("PASTE_")
  ) {
    console.warn("Supabase configuration is missing. Using local projects.");
    return;
  }

  try {
    const client = window.supabase.createClient(
      window.SUPABASE_URL,
      window.SUPABASE_PUBLISHABLE_KEY
    );

    const { data, error } = await client
      .from("portfolio_projects")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error) {
      throw error;
    }

    if (Array.isArray(data) && data.length > 0) {
      portfolioData.forEach(category => {
        category.projects = data
          .filter(project => project.category_id === category.id)
          .map(project => ({
            title: project.title,
            type: project.media_type,
            media: project.media_url,
            image: project.image_url,
            role: project.role,
            description: project.description,
            skills: project.skills,
            url: project.project_url
          }));
      });
    }

    console.log("Portfolio projects loaded:", data.length);

  } catch (error) {
    console.error("Could not load online portfolio projects:", error);
  }
}


/* =====================================
   CATEGORY IMAGES AND CARDS
===================================== */

function renderCategories() {

  const categoryImages = {
    "videography": "01-Videography.png",
    "content-creation": "02-Content-Creation.png",
    "video-editing": "03-Video-Editing.png",
    "media-preparation": "04-Media-Preparation-and-Writing.png",
    "voice-over": "05-Voice-over.png",
    "audio-mixing": "06-Audio-Mixing.png",
    "events": "07-Events-and-Event-Management.png"
  };

  grid.innerHTML = portfolioData.map(category => `

    <button
      class="category-card"
      type="button"
      data-category="${escapeHTML(category.id)}"
      aria-label="Open ${escapeHTML(category.title)} projects"
    >

      <div
        class="category-visual"
        style="
          background:#ded8ce;
          position:relative;
          overflow:hidden;
          display:flex;
          align-items:center;
          justify-content:center;
        "
      >

        <img
          src="${categoryImages[category.id]}"
          alt="${escapeHTML(category.title)}"
          loading="lazy"
          style="
            position:absolute;
            inset:0;
            width:100%;
            height:100%;
            object-fit:cover;
            object-position:center;
            display:block;
          "
        >

        <span class="card-number" style="z-index:2;">
          ${escapeHTML(category.number)} / 07
        </span>

        <span class="card-arrow" style="z-index:2;">
          ↗
        </span>

      </div>

      <div class="category-info">

        <h3>${escapeHTML(category.title)}</h3>

        <p>${escapeHTML(category.short)}</p>

        <div class="category-meta">

          <span>Explore section</span>

          <span>
            ${category.projects.length}
            ${category.projects.length === 1 ? "project" : "projects"}
          </span>

        </div>

      </div>

    </button>

  `).join("");


  grid.querySelectorAll(".category-card").forEach(card => {

    card.addEventListener("click", () => {
      openCategory(card.dataset.category);
    });

  });

}


/* =====================================
   DISPLAY PROJECT MEDIA
===================================== */

function renderProject(project) {

  const mediaPath = project.media
    ? escapeHTML(project.media)
    : "";

  const imagePath = project.image
    ? escapeHTML(project.image)
    : "";

  const title = escapeHTML(project.title || "Project");

  let media = "";


  if (mediaPath && project.type === "video") {

    media = `
      <video
        controls
        playsinline
        preload="metadata"
        ${imagePath ? `poster="${imagePath}"` : ""}
      >

        <source src="${mediaPath}">

        Your browser does not support video playback.

      </video>
    `;

  } else if (mediaPath && project.type === "audio") {

    media = `
      <audio controls preload="metadata">

        <source src="${mediaPath}">

        Your browser does not support audio playback.

      </audio>
    `;

  } else if (mediaPath && project.type === "image") {

    media = `
      <img
        loading="lazy"
        src="${mediaPath}"
        alt="${title}"
      >
    `;

  }


  const cover = imagePath && project.type !== "video"
    ? `
      <img
        class="project-cover"
        loading="lazy"
        src="${imagePath}"
        alt="${title}"
      >
    `
    : "";


  const link = project.url
    ? `
      <a
        href="${escapeHTML(project.url)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        View original project ↗
      </a>
    `
    : "";


  return `

    <article class="project-item">

      ${cover}

      ${
        project.role
          ? `<div class="role">${escapeHTML(project.role)}</div>`
          : ""
      }

      <h3>${title}</h3>

      ${media}

      ${
        project.description
          ? `<p>${escapeHTML(project.description)}</p>`
          : ""
      }

      ${
        project.skills
          ? `<p><strong>Skills:</strong> ${escapeHTML(project.skills)}</p>`
          : ""
      }

      ${link}

    </article>

  `;

}


/* =====================================
   OPEN CATEGORY
===================================== */

function openCategory(id) {

  const category = portfolioData.find(item => item.id === id);

  if (!category) return;


  document.getElementById("panel-eyebrow").textContent =
    `PORTFOLIO / ${category.number}`;

  document.getElementById("panel-title").textContent =
    category.title;

  document.getElementById("panel-description").textContent =
    category.description;


  const list = document.getElementById("project-list");


  list.innerHTML = category.projects.length

    ? category.projects.map(renderProject).join("")

    : `

      <div class="empty-state" style="grid-column:1/-1">

        <strong>Projects coming soon.</strong>

        <br>

        This section is ready for your work.
        Add your strongest relevant projects in
        <code>projects.js</code> when you're ready.

      </div>

    `;


  overlay.classList.add("open");

  overlay.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  closePanel.focus();

}


/* =====================================
   CLOSE CATEGORY
===================================== */

function closeCategory() {

  overlay.classList.remove("open");

  overlay.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

}


/* =====================================
   SECURITY: ESCAPE HTML
===================================== */

function escapeHTML(value) {

  return String(value ?? "").replace(/[&<>"']/g, char => ({

    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"

  }[char]));

}


/* =====================================
   EVENT LISTENERS
===================================== */

closePanel.addEventListener("click", closeCategory);


overlay.addEventListener("click", event => {

  if (event.target === overlay) {
    closeCategory();
  }

});


document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeCategory();
  }

});


menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

});


navLinks.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

  });

});


/* =====================================
   START PORTFOLIO
===================================== */

async function initializePortfolio() {

  await loadPortfolioData();

  renderCategories();

  console.log("Portfolio is ready:", portfolioData);

}

initializePortfolio();
