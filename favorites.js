/* ═══════════════════════════════════════════════════════════════
   favorites.js — Saved Resources Page Logic
   TSA Webmaster 2026 | Original code by team
═══════════════════════════════════════════════════════════════ */

function buildFavCardHTML(r) {
  const cat = getCatMeta(r.category);
  const dist = (() => {
    const lat = sessionStorage.getItem("crh_lat");
    const lng = sessionStorage.getItem("crh_lng");
    if (!lat) return null;
    return haversineDistance(parseFloat(lat), parseFloat(lng), r.lat, r.lng);
  })();

  const distBadge = dist !== null
    ? `<span class="rc-distance-badge"><i class="bi bi-geo-alt-fill"></i>${formatDistance(dist)}</span>`
    : "";

  return `
    <div class="col-sm-6 col-lg-4" id="fav-card-${r.id}">
      <div class="resource-card" data-id="${r.id}">
        <div class="rc-top-row">
          <div class="rc-icon ${cat.colorClass}">${cat.icon}</div>
          <div class="rc-badges">
            <span class="rc-cat-badge">${cat.label}</span>
            <span class="rc-cost-badge cost-${r.cost}">${r.costLabel}</span>
            ${distBadge}
          </div>
          <button class="rc-fav-btn is-fav"
            data-id="${r.id}"
            aria-label="Remove from saved"
            title="Remove from saved">
            <i class="bi bi-heart-fill"></i>
          </button>
        </div>
        <div>
          <h5 class="rc-title">${r.name}</h5>
          <p class="rc-desc">${r.shortDesc}</p>
        </div>
        <div class="rc-meta">
          <span><i class="bi bi-clock-fill"></i>${r.hoursLabel}</span>
          <span><i class="bi bi-telephone-fill"></i>${r.phone}</span>
          <span><i class="bi bi-geo-alt-fill"></i>${r.address}</span>
        </div>
        <div class="rc-actions">
          <a href="resource-detail.html?id=${r.id}" class="btn btn-primary rc-more-btn">
            More Info <i class="bi bi-arrow-right ms-1"></i>
          </a>
        </div>
      </div>
    </div>`;
}

function renderFavorites() {
  const grid       = document.getElementById("favsGrid");
  const empty      = document.getElementById("emptyFavs");
  const header     = document.getElementById("favsHeader");
  const countLabel = document.getElementById("favsCountLabel");

  const ids  = getFavorites();
  const list = ids
    .map(id => RESOURCES.find(r => r.id === id))
    .filter(Boolean);

  if (list.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("d-none");
    header.classList.add("d-none");
  } else {
    empty.classList.add("d-none");
    header.classList.remove("d-none");
    countLabel.textContent = `${list.length} saved resource${list.length !== 1 ? "s" : ""}`;
    grid.innerHTML = list.map((r, i) => {
      const html = buildFavCardHTML(r);
      return html.replace('"resource-card"', `"resource-card" style="animation-delay:${i * 50}ms"`);
    }).join("");
    attachFavListeners();
  }

  updateFavBadge();

  window.dispatchEvent(new CustomEvent('ch:contentLoaded'));
}

function attachFavListeners() {
  document.querySelectorAll(".rc-fav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      toggleFavorite(id); // removes it since it's already favorited
      // Animate out then remove
      const card = document.getElementById(`fav-card-${id}`);
      if (card) {
        card.style.transition = "opacity .25s, transform .25s";
        card.style.opacity = "0";
        card.style.transform = "scale(.95)";
        setTimeout(() => renderFavorites(), 280);
      }
    });
  });
}

// ── CLEAR ALL ────────────────────────────────────────────────────
function clearAllFavorites() {
  localStorage.setItem("crh_favorites", "[]");
  renderFavorites();
}

// ── INIT ─────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderFavorites();

  document.getElementById("clearAllFavsBtn")?.addEventListener("click", () => {
    if (confirm("Remove all saved resources?")) clearAllFavorites();
  });

  // Navbar scroll shadow
  const nav = document.getElementById("mainNav");
  if (nav) {
    window.addEventListener("scroll", () => {
      nav.style.boxShadow = window.scrollY > 5 ? "0 4px 28px rgba(0,0,0,.35)" : "";
    }, { passive: true });
  }
});