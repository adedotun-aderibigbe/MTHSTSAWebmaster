// ── FILTER STATE ────────────────────────────────────────────────
const state = {
  search:     "",
  category:   "all",
  cost:       "all",
  avail:      "all",
  distance:   "all",   // "all" | "0-1" | "1-5" | "5-10"
  sort:       "relevant"
};

// ── USER LOCATION ────────────────────────────────────────────────
let userLat = null;
let userLng = null;

function loadStoredLocation() {
  const lat = sessionStorage.getItem("crh_lat");
  const lng = sessionStorage.getItem("crh_lng");
  if (lat && lng) {
    userLat = parseFloat(lat);
    userLng = parseFloat(lng);
    onLocationGranted(false); // silent restore
  }
}

function requestLocation() {
  if (!navigator.geolocation) {
    showLocationDenied("Geolocation is not supported by your browser.");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    pos => {
      userLat = pos.coords.latitude;
      userLng = pos.coords.longitude;
      sessionStorage.setItem("crh_lat", userLat);
      sessionStorage.setItem("crh_lng", userLng);
      onLocationGranted(true);
    },
    () => showLocationDenied()
  );
}

function onLocationGranted(showBanner = true) {
  document.getElementById("locationBanner").style.display = "none";
  if (showBanner) {
    const el = document.getElementById("locationGranted");
    el.classList.remove("d-none");
    setTimeout(() => el.classList.add("d-none"), 5000);
  }
  // Enable distance controls
  document.getElementById("distanceFilter").disabled = false;
  document.getElementById("sortDistOpt").disabled = false;
  renderGrid();
}

function showLocationDenied() {
  document.getElementById("locationBanner").style.display = "none";
  document.getElementById("locationDenied").classList.remove("d-none");
}

// ── DISTANCE FOR A RESOURCE ──────────────────────────────────────
function getDistance(r) {
  if (userLat === null) return null;
  return haversineDistance(userLat, userLng, r.lat, r.lng);
}

// ── SEARCH RELEVANCE SCORE ───────────────────────────────────────
function relevanceScore(r, q) {
  if (!q) return 0;
  const ql = q.toLowerCase();
  let score = 0;
  if (r.name.toLowerCase().includes(ql))          score += 3;
  if (r.category.toLowerCase().includes(ql))      score += 2;
  if (r.shortDesc.toLowerCase().includes(ql))     score += 1;
  if (r.costLabel.toLowerCase().includes(ql))     score += 1;
  if (r.address.toLowerCase().includes(ql))       score += 1;
  return score;
}

// ── FILTER & SORT ────────────────────────────────────────────────
function getFilteredAndSorted() {
  let list = RESOURCES.filter(r => {
    // Search
    if (state.search) {
      const q = state.search;
      const hit =
        r.name.toLowerCase().includes(q) ||
        r.shortDesc.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.costLabel.toLowerCase().includes(q) ||
        r.address.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q);
      if (!hit) return false;
    }
    // Category
    if (state.category !== "all" && r.category !== state.category) return false;
    // Cost
    if (state.cost !== "all" && r.cost !== state.cost) return false;
    // Availability
    if (state.avail !== "all" && !r.availability.includes(state.avail)) return false;
    // Distance
    if (state.distance !== "all" && userLat !== null) {
      const dist = haversineDistance(userLat, userLng, r.lat, r.lng);
      if (state.distance === "0-1"  && dist > 1)  return false;
      if (state.distance === "1-5"  && (dist < 1 || dist > 5))  return false;
      if (state.distance === "5-10" && (dist < 5 || dist > 10)) return false;
    }
    return true;
  });

  // Sort
  if (state.sort === "alpha") {
    list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (state.sort === "distance" && userLat !== null) {
    list.sort((a, b) => getDistance(a) - getDistance(b));
  } else {
    // "relevant" — if search query, sort by score; else featured first
    if (state.search) {
      list.sort((a, b) => relevanceScore(b, state.search) - relevanceScore(a, state.search));
    } else {
      list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
  }
  return list;
}

// ── BUILD CARD HTML ──────────────────────────────────────────────
function buildCardHTML(r) {
  const cat      = getCatMeta(r.category);
  const dist     = getDistance(r);
  const favored  = isFavorite(r.id);

  const distBadge = dist !== null
    ? `<span class="rc-distance-badge"><i class="bi bi-geo-alt-fill"></i>${formatDistance(dist)}</span>`
    : "";

  return `
    <div class="col-sm-6 col-lg-4">
      <div class="resource-card" data-id="${r.id}">
        <div class="rc-top-row">
          <div class="rc-icon ${cat.colorClass}">${cat.icon}</div>
          <div class="rc-badges">
            <span class="rc-cat-badge">${cat.label}</span>
            ${distBadge}
          </div>
          <button class="rc-fav-btn${favored ? " is-fav" : ""}"
            data-id="${r.id}"
            aria-label="${favored ? "Remove from saved" : "Save resource"}"
            title="${favored ? "Remove from saved" : "Save resource"}">
            <i class="bi bi-heart${favored ? "-fill" : ""}"></i>
          </button>
        </div>
        <div>
          <h5 class="rc-title">${r.name}</h5>
          <br />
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

// ── RENDER GRID ──────────────────────────────────────────────────
function renderGrid() {
  const grid     = document.getElementById("resourceGrid");
  const noRes    = document.getElementById("noResults");
  const countLbl = document.getElementById("resultCountLabel");

  const list = getFilteredAndSorted();

  if (list.length === 0) {
    grid.innerHTML = "";
    noRes.classList.remove("d-none");
  } else {
    noRes.classList.add("d-none");
    grid.innerHTML = list.map((r, i) => {
      const html = buildCardHTML(r);
      // stagger animation via inline style
      return html.replace('class="resource-card', `class="resource-card" style="animation-delay:${i * 40}ms"`);
    }).join("").replace(/style="animation-delay/g, 'style="animation-delay');
  }

  countLbl.textContent = list.length === RESOURCES.length
    ? `${RESOURCES.length} resources`
    : `${list.length} of ${RESOURCES.length}`;

  updateFilterTags();
  attachCardListeners();
  updateFavBadge();

  window.dispatchEvent(new CustomEvent('ch:contentLoaded'));
}

// ── ACTIVE FILTER TAGS ───────────────────────────────────────────
const FILTER_LABELS = {
  category: { all: null, food: "Food & Nutrition", health: "Health & Wellness", housing: "Housing & Shelter", education: "Education & Youth", employment: "Employment", senior: "Senior Services", family: "Family Services", crisis: "Crisis & Emergency" },
  cost:     { all: null, free: "Free", "low-cost": "Low Cost", paid: "Insurance / Pay" },
  avail:    { all: null, weekday: "Weekdays", weekend: "Weekends", "24-7": "24/7" },
  distance: { all: null, "0-1": "Within 1 mi", "1-5": "1–5 mi", "5-10": "5–10 mi" }
};

function updateFilterTags() {
  const row = document.getElementById("activeFilterTags");
  const tags = [];

  if (state.search)
    tags.push(`<span class="filter-tag-pill">🔍 "${state.search}" <span class="rm-tag" data-key="search">✕</span></span>`);

  for (const key of ["category","cost","avail","distance"]) {
    const val = state[key];
    const label = FILTER_LABELS[key]?.[val];
    if (label)
      tags.push(`<span class="filter-tag-pill">${label} <span class="rm-tag" data-key="${key}">✕</span></span>`);
  }

  const hasAny = tags.length > 0;
  row.classList.toggle("d-none", !hasAny);
  if (hasAny) {
    tags.push(`<button class="clear-all-pill" id="clearAllTagsBtn">Clear all</button>`);
    row.innerHTML = tags.join("");
    // Remove single tag
    row.querySelectorAll(".rm-tag").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.key;
        if (key === "search") { state.search = ""; document.getElementById("searchInput").value = ""; }
        else if (key === "category") { state.category = "all"; document.getElementById("categoryFilter").value = "all"; }
        else if (key === "cost")     { state.cost = "all";     document.getElementById("costFilter").value = "all"; }
        else if (key === "avail")    { state.avail = "all";    document.getElementById("availFilter").value = "all"; }
        else if (key === "distance") { state.distance = "all"; document.getElementById("distanceFilter").value = "all"; }
        renderGrid();
      });
    });
    // Clear all
    document.getElementById("clearAllTagsBtn")?.addEventListener("click", resetAllFilters);
  }
}

function resetAllFilters() {
  state.search = ""; state.category = "all"; state.cost = "all";
  state.avail = "all"; state.distance = "all"; state.sort = "relevant";
  document.getElementById("searchInput").value = "";
  document.getElementById("categoryFilter").value = "all";
  document.getElementById("costFilter").value = "all";
  document.getElementById("availFilter").value = "all";
  document.getElementById("distanceFilter").value = "all";
  document.getElementById("sortSelect").value = "relevant";
  renderGrid();
}

// ── FAV BUTTON HANDLERS ON CARDS ────────────────────────────────
function attachCardListeners() {
  document.querySelectorAll(".rc-fav-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const id  = parseInt(btn.dataset.id);
      const now = toggleFavorite(id);
      btn.classList.toggle("is-fav", now);
      btn.setAttribute("aria-label", now ? "Remove from saved" : "Save resource");
      btn.setAttribute("title",      now ? "Remove from saved" : "Save resource");
      btn.innerHTML = `<i class="bi bi-heart${now ? "-fill" : ""}"></i>`;
      // Brief pulse animation
      btn.animate([{ transform: "scale(1.3)" }, { transform: "scale(1)" }], { duration: 200 });
    });
  });
}

// ── SUGGEST FORM ─────────────────────────────────────────────────
function initSuggestForm() {
  const form    = document.getElementById("suggestForm");
  const success = document.getElementById("suggestSuccess");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }

    // In production: POST to server / email service here.
    // For now: show success and reset.
    form.style.opacity = "0.5";
    form.style.pointerEvents = "none";
    success.classList.remove("d-none");
    success.scrollIntoView({ behavior: "smooth", block: "nearest" });

    setTimeout(() => {
      form.reset();
      form.style.opacity = "";
      form.style.pointerEvents = "";
      form.classList.remove("was-validated");
      success.classList.add("d-none");
    }, 6000);
  });
}

// ── URL PARAMS (e.g. from a category card link) ──────────────────
function applyUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("category");
  if (cat && CATEGORIES.find(c => c.id === cat)) {
    state.category = cat;
    document.getElementById("categoryFilter").value = cat;
  }
}

// ── NAVBAR SHADOW ON SCROLL ──────────────────────────────────────
function initNavScroll() {
  const nav = document.getElementById("mainNav");
  if (!nav) return;
  window.addEventListener("scroll", () => {
    nav.style.boxShadow = window.scrollY > 5 ? "0 4px 28px rgba(0,0,0,.35)" : "";
  }, { passive: true });
}

// ── INIT ─────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {

  loadStoredLocation();
  applyUrlParams();
  renderGrid();
  initSuggestForm();
  initNavScroll();

  // Location banner buttons
  document.getElementById("allowLocationBtn")?.addEventListener("click", requestLocation);
  document.getElementById("dismissBannerBtn")?.addEventListener("click", () => {
    document.getElementById("locationBanner").style.display = "none";
  });

  // Search — debounced
  let searchTimer;
  document.getElementById("searchInput")?.addEventListener("input", e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.search = e.target.value.trim().toLowerCase();
      // Switch to relevant sort when typing
      if (state.search && state.sort !== "distance") {
        state.sort = "relevant";
        document.getElementById("sortSelect").value = "relevant";
      }
      renderGrid();
    }, 180);
  });

  // Clear search button
  document.getElementById("clearSearchBtn")?.addEventListener("click", () => {
    state.search = "";
    document.getElementById("searchInput").value = "";
    document.getElementById("searchInput").focus();
    renderGrid();
  });

  // Filter dropdowns
  document.getElementById("categoryFilter")?.addEventListener("change", e => {
    state.category = e.target.value; renderGrid();
  });
  document.getElementById("costFilter")?.addEventListener("change", e => {
    state.cost = e.target.value; renderGrid();
  });
  document.getElementById("availFilter")?.addEventListener("change", e => {
    state.avail = e.target.value; renderGrid();
  });
  document.getElementById("distanceFilter")?.addEventListener("change", e => {
    state.distance = e.target.value; renderGrid();
  });

  // Sort
  document.getElementById("sortSelect")?.addEventListener("change", e => {
    state.sort = e.target.value; renderGrid();
  });

  // Reset all (no-results button)
  document.getElementById("resetAllBtn")?.addEventListener("click", resetAllFilters);
});