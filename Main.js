/* ── FEATURED RESOURCE CARDS — Home Page ─────────────────────── */

(function () {
  const COLOR_MAP = {
    food:       { bar: '#f59e0b', iconBg: '#fef3c7', iconClr: '#d97706' },
    health:     { bar: '#3b82f6', iconBg: '#dbeafe', iconClr: '#1d4ed8' },
    education:  { bar: '#22c55e', iconBg: '#dcfce7', iconClr: '#16a34a' },
    senior:     { bar: '#10b981', iconBg: '#d1fae5', iconClr: '#065f46' },
    recreation: { bar: '#a855f7', iconBg: '#ede9fe', iconClr: '#7c3aed' },
    nonprofit:  { bar: '#ec4899', iconBg: '#fce7f3', iconClr: '#9d174d' },
    crisis:     { bar: '#ef4444', iconBg: '#fee2e2', iconClr: '#dc2626' },
  };

  function renderFeatured() {
    const grid = document.getElementById('homeFeatured');
    if (!grid || typeof RESOURCES === 'undefined') return;

    const featured = RESOURCES.filter(r => r.featured).slice(0, 3);

    featured.forEach(r => {
      const cat   = getCatMeta(r.category);
      const col   = COLOR_MAP[r.category] || { bar: '#77b577', iconBg: '#efffea', iconClr: '#559055' };

      const col12 = document.createElement('div');
      col12.className = 'col-12 col-sm-6 col-lg-4 d-flex';

      col12.innerHTML = `
        <div class="home-rc d-flex flex-column w-100">
          <div class="home-rc-accent-bar" style="background:${col.bar};"></div>
          <div class="home-rc-body d-flex flex-column gap-3 flex-grow-1">
            <div class="d-flex align-items-center gap-3">
              <div class="home-rc-icon" style="background:${col.iconBg}; color:${col.iconClr};">
                ${cat.icon}
              </div>
              <span class="home-rc-cat">${cat.label}</span>
            </div>
            <h3 class="home-rc-name">${r.name}</h3>
            <p class="home-rc-desc">${r.shortDesc}</p>
            <div class="home-rc-meta">
              <i class="bi bi-clock"></i>
              <span>${r.hoursLabel}</span>
            </div>
            <div class="home-rc-meta">
              <i class="bi bi-geo-alt"></i>
              <span>${r.address}</span>
            </div>
            <a href="resource-detail.html?id=${r.id}" class="home-rc-btn mt-auto">
              Learn More <i class="bi bi-arrow-right-short"></i>
            </a>
          </div>
        </div>
      `;

      grid.appendChild(col12);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderFeatured);
  } else {
    renderFeatured();
  }
})();
