const DAY_NAMES = { mon:"Monday", tue:"Tuesday", wed:"Wednesday", thu:"Thursday", fri:"Friday", sat:"Saturday", sun:"Sunday" };
const DAY_KEYS  = ["mon","tue","wed","thu","fri","sat","sun"];

function getTodayKey() {
  const day = new Date().getDay(); // 0=Sun … 6=Sat
  return ["sun","mon","tue","wed","thu","fri","sat"][day];
}

function buildDetailPage(r) {
  const cat   = getCatMeta(r.category);
  const isFav = isFavorite(r.id);

  // ── Page title
  document.title = `${r.name} | CommunityHub`;

  // ── Hero band category color
  const heroEl = document.getElementById("detailHero");
  if (heroEl && cat.colorClass) heroEl.classList.add(cat.colorClass);

  // ── Cat icon
  document.getElementById("detailCatIcon").className = `detail-cat-icon ${cat.colorClass}`;
  document.getElementById("detailCatIcon").textContent = cat.icon;

  // ── Category badge
  document.getElementById("detailCatBadge").textContent = cat.label;

  // ── Cost badge (optional — only set if element exists in HTML)
  const costBadge = document.getElementById("detailCostBadge");
  if (costBadge) {
    costBadge.textContent = r.costLabel || "";
    costBadge.className = `detail-cost-badge rc-cost-badge cost-${r.cost || ""}`;
  }

  // ── Org name + short desc
  document.getElementById("detailOrgName").textContent = r.name;
  document.getElementById("detailShortDesc").textContent = r.shortDesc;

  // ── Hero meta (phone + hours summary + distance)
  const heroMeta = document.getElementById("detailHeroMeta");
  const dist = (() => {
    const lat = sessionStorage.getItem("crh_lat");
    const lng = sessionStorage.getItem("crh_lng");
    if (!lat) return null;
    return haversineDistance(parseFloat(lat), parseFloat(lng), r.lat, r.lng);
  })();

  heroMeta.innerHTML = `
    <span><i class="bi bi-telephone-fill"></i>${r.phone}</span>
    <span><i class="bi bi-clock-fill"></i>${r.hoursLabel}</span>
    ${dist !== null ? `<span><i class="bi bi-geo-alt-fill"></i>${formatDistance(dist)} away</span>` : ""}
  `;

  // ── Fav buttons
  syncFavButtons(r.id, isFav);

  // ── Full description
  document.getElementById("detailFullDesc").textContent = r.fullDesc;

  // ── Services list
  const servicesList = document.getElementById("detailServicesList");
  servicesList.innerHTML = r.services.map(s => `<li>${s}</li>`).join("");

  // ── Eligibility
  document.getElementById("detailEligibility").textContent = r.eligibility;

  // ── How to apply
  document.getElementById("detailHowToApply").textContent = r.howToApply;

  // ── Links
  const container = document.getElementById("linksContainer");
  const links = r.associatedLinks;
  const texts = r.associatedLinksText;

  links.forEach((url, i) => {
    // 1. Create the anchor tag
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = "_blank";
    anchor.className = "detailAssociatedLinks";

    // 2. Create the paragraph tag for the text
    const p = document.createElement('p');
    p.textContent = texts[i]; // Gets "School Battery Challenge Sign Up", etc.
  
    // 3. Put it all together
    anchor.appendChild(p);
    container.appendChild(anchor);
  });


  // ── Contact list
  const contactList = document.getElementById("detailContactList");
  let contactHTML = `
    <div class="contact-item">
      <div class="contact-item-icon"><i class="bi bi-telephone-fill"></i></div>
      <div>
        <div class="contact-item-label">Phone</div>
        <div class="contact-item-val"><a href="tel:${r.phone}">${r.phone}</a></div>
      </div>
    </div>
    <div class="contact-item">
      <div class="contact-item-icon"><i class="bi bi-geo-alt-fill"></i></div>
      <div>
        <div class="contact-item-label">Address</div>
        <div class="contact-item-val">
          <a href="https://maps.google.com/?q=${encodeURIComponent(r.address)}" target="_blank" rel="noopener noreferrer">
            ${r.address} <i class="bi bi-box-arrow-up-right" style="font-size:.75rem"></i>
          </a>
        </div>
      </div>
    </div>`;

  if (r.website) {
    contactHTML += `
      <div class="contact-item">
        <div class="contact-item-icon"><i class="bi bi-globe"></i></div>
        <div>
          <div class="contact-item-label">Website</div>
          <div class="contact-item-val"><a href="${r.website}" target="_blank" rel="noopener noreferrer">${r.website.replace(/^https?:\/\//, "")}</a></div>
        </div>
      </div>`;
  }
  if (r.email) {
    contactHTML += `
      <div class="contact-item">
        <div class="contact-item-icon"><i class="bi bi-envelope-fill"></i></div>
        <div>
          <div class="contact-item-label">Email</div>
          <div class="contact-item-val"><a href="mailto:${r.email}">${r.email}</a></div>
        </div>
      </div>`;
  }
  contactList.innerHTML = contactHTML;

  // ── Hours table
  const todayKey  = getTodayKey();
  const hoursTable = document.getElementById("detailHoursTable");
  hoursTable.innerHTML = DAY_KEYS.map(key => {
    const isToday  = key === todayKey;
    const timeStr  = r.hours[key] || "Closed";
    const isClosed = timeStr.toLowerCase() === "closed";
    return `
      <tr class="${isToday ? "hours-today" : ""}">
        <td class="day-cell">${DAY_NAMES[key].slice(0,3)}</td>
        <td class="time-cell ${isClosed ? "is-closed" : "is-open"}">${timeStr}</td>
        ${isToday ? `<td style="padding-left:6px"><span style="font-size:.72rem;color:var(--clr-primary);font-weight:700;">TODAY</span></td>` : "<td></td>"}
      </tr>`;
  }).join("");

  // ── Cost details (optional section)
  const costDetails = document.getElementById("detailCostDetails");
  if (costDetails && r.costLabel) {
    costDetails.innerHTML = `
      <div class="d-flex align-items-start gap-3">
        <span class="rc-cost-badge cost-${r.cost}" style="font-size:.85rem;padding:5px 14px;">${r.costLabel}</span>
        <p style="margin:0;font-size:.92rem;color:var(--clr-body);">${r.costDetails || ""}</p>
      </div>`;
  }
}

// ── FAV BUTTON SYNC ──────────────────────────────────────────────
function syncFavButtons(id, isFav) {
  const topBtn    = document.getElementById("detailFavBtn");
  const topIcon   = document.getElementById("detailFavIcon");
  const topLabel  = document.getElementById("detailFavLabel");
  const botBtn    = document.getElementById("detailFavBtnBottom");
  const botIcon   = document.getElementById("detailFavIconBottom");
  const botLabel  = document.getElementById("detailFavLabelBottom");

  const label = isFav ? "Saved ✓" : "Save Resource";
  const icon  = isFav ? "bi-heart-fill" : "bi-heart";
  const cls   = isFav ? "is-fav" : "";

  [topBtn, botBtn].forEach(btn => { if (btn) { btn.className = btn.className.replace("is-fav","").trim(); if (isFav) btn.classList.add("is-fav"); btn.dataset.id = id; }});
  if (topIcon)  topIcon.className  = `bi ${icon} me-1`;
  if (botIcon)  botIcon.className  = `bi ${icon} me-1`;
  if (topLabel) topLabel.textContent  = label;
  if (botLabel) botLabel.textContent  = label;
}

// ── INIT ─────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  updateFavBadge();

  // Get resource ID from URL
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"), 10);
  const resource = RESOURCES.find(r => r.id === id);

  if (!resource) {
    document.getElementById("detailContent").style.display = "none";
    document.getElementById("notFoundState").classList.remove("d-none");
    return;
  }

  buildDetailPage(resource);

  // Fav toggle buttons (top + bottom share same logic)
  function handleFavClick() {
    const nowFav = toggleFavorite(resource.id);
    syncFavButtons(resource.id, nowFav);
  }
  document.getElementById("detailFavBtn")?.addEventListener("click", handleFavClick);
  document.getElementById("detailFavBtnBottom")?.addEventListener("click", handleFavClick);

  // Navbar scroll effect
  const nav = document.getElementById("mainNav");
  if (nav) {
    window.addEventListener("scroll", () => {
      nav.style.boxShadow = window.scrollY > 5 ? "0 4px 28px rgba(0,0,0,.35)" : "";
    }, { passive: true });
  }
});