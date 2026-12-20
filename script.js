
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
      <div class="category-visual">

        <img
          src="${categoryImages[category.id]}"
          alt="${escapeHTML(category.title)}"
          style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;"
        >

        <span class="card-number" style="z-index:2;">
          ${escapeHTML(category.number)} / 07
        </span>

        <span class="card-arrow" style="z-index:2;">↗</span>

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
