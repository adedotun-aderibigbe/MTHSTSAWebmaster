/* ════════════════════════════════════════════════════════════════
   map-calendar.js
   TSA Webmaster 2026 | Original code by team

   Handles:
   - Tab switching (Map / Calendar)
   - Leaflet.js interactive map with custom markers & popups
   - Category filter bar for map
   - Sidebar resource list synced to map
   - Month-view calendar with event chips
   - Event detail panel (right side of calendar)
════════════════════════════════════════════════════════════════ */

// ── CATEGORY COLOR MAP (for markers & chips) ─────────────────────
const CAT_COLORS = {
  food:       "#f59e0b",
  health:     "#3b82f6",
  housing:    "#8b5cf6",
  education:  "#10b981",
  employment: "#ef4444",
  senior:     "#0d9488",
  family:     "#ec4899",
  crisis:     "#64748b"
};

// ════════════════════════════════════════════════════════════════
// TAB SWITCHING
// ════════════════════════════════════════════════════════════════
function initTabs() {
  const mapBtn   = document.getElementById("tabMapBtn");
  const calBtn   = document.getElementById("tabCalBtn");
  const mapPanel = document.getElementById("mapPanel");
  const calPanel = document.getElementById("calPanel");

  mapBtn.addEventListener("click", () => {
    mapBtn.classList.add("active");   calBtn.classList.remove("active");
    mapBtn.setAttribute("aria-selected","true");
    calBtn.setAttribute("aria-selected","false");
    mapPanel.classList.remove("d-none");
    calPanel.classList.add("d-none");
    // Leaflet needs a size invalidation when the panel becomes visible
    if (leafletMap) setTimeout(() => leafletMap.invalidateSize(), 50);
  });

  calBtn.addEventListener("click", () => {
    calBtn.classList.add("active");   mapBtn.classList.remove("active");
    calBtn.setAttribute("aria-selected","true");
    mapBtn.setAttribute("aria-selected","false");
    calPanel.classList.remove("d-none");
    mapPanel.classList.add("d-none");
  });

  // Allow tab switching via URL hash: map-calendar.html#calendar
  if (window.location.hash === "#calendar") calBtn.click();
}

// ════════════════════════════════════════════════════════════════
// MAP
// ════════════════════════════════════════════════════════════════
let leafletMap      = null;
let markerLayer     = null; // LayerGroup holding all markers
let allMarkers      = [];   // { resource, marker }
let activeCatFilter = "all";

// Center of Monroe Township, NJ
const MAP_CENTER = [40.326, -74.426];
const MAP_ZOOM   = 12;

function initMap() {
  leafletMap = L.map("leafletMap", {
    center: MAP_CENTER,
    zoom:   MAP_ZOOM,
    zoomControl: true,
    attributionControl: true
  });

  // OpenStreetMap tiles (no API key needed)
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(leafletMap);

  markerLayer = L.layerGroup().addTo(leafletMap);

  buildMarkers();
  buildSidebar("all");

  // Category filter buttons
  document.querySelectorAll(".map-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".map-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCatFilter = btn.dataset.cat;
      applyMapFilter(activeCatFilter);
    });
  });

  // Locate Me
  document.getElementById("locateMeBtn")?.addEventListener("click", () => {
    if (!navigator.geolocation) return alert("Geolocation is not supported by your browser.");
    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude: lat, longitude: lng } = pos.coords;
      sessionStorage.setItem("crh_lat", lat);
      sessionStorage.setItem("crh_lng", lng);
      leafletMap.setView([lat, lng], 13);
      L.circleMarker([lat, lng], {
        radius: 10,
        fillColor: "#0d6e5a",
        color: "#fff",
        weight: 2,
        fillOpacity: 0.9
      }).addTo(leafletMap).bindPopup("<b>You are here</b>").openPopup();
    }, () => alert("Location access denied or unavailable."));
  });
}

// ── Build all markers ────────────────────────────────────────────
function buildMarkers() {
  markerLayer.clearLayers();
  allMarkers = [];

  RESOURCES.forEach(r => {
    const color = CAT_COLORS[r.category] || "#64748b";
    const cat   = getCatMeta(r.category);

    // Custom divIcon — teardrop shape via CSS transform trick
    const iconHtml = `
      <div class="mc-marker-icon" style="background:${color}">
        <span class="mc-marker-inner">${cat.icon}</span>
      </div>`;

    const icon = L.divIcon({
      html:      iconHtml,
      className: "",
      iconSize:  [36, 36],
      iconAnchor:[18, 36],
      popupAnchor:[0, -36]
    });

    const marker = L.marker([r.lat, r.lng], { icon })
      .bindPopup(buildPopupHTML(r), { maxWidth: 260, closeButton: false });

    marker.on("click", () => highlightSidebarItem(r.id));
    markerLayer.addLayer(marker);
    allMarkers.push({ resource: r, marker });
  });
}

// ── Popup HTML ───────────────────────────────────────────────────
function buildPopupHTML(r) {
  const cat = getCatMeta(r.category);
  return `
    <div class="mc-popup">
      <div class="mc-popup-header">
        <div class="mc-popup-cat">${cat.icon} ${cat.label}</div>
        <div class="mc-popup-name">${r.name}</div>
      </div>
      <div class="mc-popup-body">
        <div class="mc-popup-meta"><i class="bi bi-telephone-fill"></i>${r.phone}</div>
        <div class="mc-popup-meta"><i class="bi bi-clock-fill"></i>${r.hoursLabel}</div>
        <div class="mc-popup-meta"><i class="bi bi-geo-alt-fill"></i>${r.address}</div>
      </div>
      <a href="resource-detail.html?id=${r.id}" class="mc-popup-link">
        View Full Details <i class="bi bi-arrow-right"></i>
      </a>
    </div>`;
}

// ── Category filter ──────────────────────────────────────────────
function applyMapFilter(cat) {
  markerLayer.clearLayers();
  const filtered = allMarkers.filter(m => cat === "all" || m.resource.category === cat);
  filtered.forEach(m => markerLayer.addLayer(m.marker));
  buildSidebar(cat);
}

// ── Sidebar list ─────────────────────────────────────────────────
function buildSidebar(cat) {
  const list  = document.getElementById("sidebarList");
  const count = document.getElementById("sidebarCount");
  const title = document.getElementById("sidebarTitle");

  const items = RESOURCES.filter(r => cat === "all" || r.category === cat);

  title.textContent = cat === "all" ? "All Resources" : getCatMeta(cat).label;
  count.textContent = `${items.length}`;

  list.innerHTML = items.map(r => {
    const catMeta = getCatMeta(r.category);
    return `
      <div class="mc-sidebar-item" data-id="${r.id}" tabindex="0" role="button" aria-label="${r.name}">
        <div class="mc-sidebar-icon cat-${r.category}">${catMeta.icon}</div>
        <div class="mc-sidebar-info">
          <div class="mc-sidebar-name">${r.name}</div>
          <div class="mc-sidebar-sub"><i class="bi bi-clock"></i>${r.hoursLabel}</div>
        </div>
        <i class="bi bi-chevron-right mc-sidebar-arrow"></i>
      </div>`;
  }).join("");

  // Click: fly to marker and open popup
  list.querySelectorAll(".mc-sidebar-item").forEach(el => {
    el.addEventListener("click", () => {
      const id   = parseInt(el.dataset.id);
      const pair = allMarkers.find(m => m.resource.id === id);
      if (!pair) return;
      leafletMap.flyTo([pair.resource.lat, pair.resource.lng], 15, { duration: 0.8 });
      setTimeout(() => pair.marker.openPopup(), 850);
      highlightSidebarItem(id);
    });
    el.addEventListener("keydown", e => { if (e.key === "Enter") el.click(); });
  });
}

function highlightSidebarItem(id) {
  document.querySelectorAll(".mc-sidebar-item").forEach(el => {
    el.classList.toggle("is-active", parseInt(el.dataset.id) === id);
  });
  // Scroll the active item into view inside the sidebar
  const active = document.querySelector(`.mc-sidebar-item[data-id="${id}"]`);
  active?.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

// ════════════════════════════════════════════════════════════════
// CALENDAR v2  (ported from calendar.html, adapted for CommunityHub)
// ════════════════════════════════════════════════════════════════

var allEvents = [
  { day: 1,  month: 3, year: 2026, type: 'music',       title: 'Chinese Lunar New Year Concert',               time: '2:00 PM',  location: 'Library',           tag: 'Cultural' },
  { day: 2,  month: 3, year: 2026, type: 'social',      title: 'Open Mic Night',                               time: '6:30 PM',  location: 'Library',           tag: 'Social' },
  { day: 4,  month: 3, year: 2026, type: 'tech',        title: 'Getting Started with Computers',               time: '3:00 PM',  location: 'Library',           tag: 'Technology' },
  { day: 4,  month: 3, year: 2026, type: 'film',        title: 'World Cinema Wednesday',                       time: '2:30 PM',  location: 'Library',           tag: 'Film' },
  { day: 9,  month: 3, year: 2026, type: 'writing',     title: 'Poetry Workshop',                              time: '11:00 AM', location: 'Library',           tag: 'Writing' },
  { day: 10, month: 3, year: 2026, type: 'club',        title: 'Photography Club',                             time: '3:30 PM',  location: 'Library',           tag: 'Hobby' },
  { day: 11, month: 3, year: 2026, type: 'workshop',    title: 'Creative Writing Workshop',                    time: '12:30 PM', location: 'Library',           tag: 'Workshop' },
  { day: 11, month: 3, year: 2026, type: 'tech',        title: 'Microsoft Excel Basics',                       time: '6:30 PM',  location: 'Library',           tag: 'Technology' },
  { day: 12, month: 3, year: 2026, type: 'music',       title: 'The Music Lounge',                             time: '3:00 PM',  location: 'Library',           tag: 'Music' },
  { day: 13, month: 3, year: 2026, type: 'history',     title: 'Catharine Greene: Eyewitness to the Revolution', time: '2:00 PM', location: 'Library',          tag: 'History' },
  { day: 14, month: 3, year: 2026, type: 'history',     title: 'The Real Rosie the Riveter',                   time: '2:00 PM',  location: 'Library',           tag: 'Lecture' },
  { day: 14, month: 3, year: 2026, type: 'environment', title: 'Waking Up Your Garden',                        time: '11:00 AM', location: 'Library',           tag: 'Environment' },
  { day: 15, month: 3, year: 2026, type: 'social',      title: 'Family Karaoke',                               time: '2:30 PM',  location: 'Library',           tag: 'Music' },
  { day: 20, month: 3, year: 2026, type: 'film',        title: 'Friday Afternoon Movie',                       time: '2:30 PM',  location: 'Library',           tag: 'Film' },
  { day: 21, month: 3, year: 2026, type: 'maker',       title: 'Makerfest',                                    time: '11:00 AM', location: 'Library',           tag: 'STEM' },
  { day: 24, month: 3, year: 2026, type: 'teen',        title: 'Finding Your Dream Colleges',                  time: '6:00 PM',  location: 'Library',           tag: 'Education' },
  { day: 26, month: 3, year: 2026, type: 'literature',  title: 'Short Story Discussion Group',                 time: '2:00 PM',  location: 'Library',           tag: 'Book Club' },
  { day: 27, month: 3, year: 2026, type: 'performance', title: 'Meet George and Martha Washington',            time: '2:30 PM',  location: 'Library',           tag: 'Performance' },
  { day: 28, month: 3, year: 2026, type: 'music',       title: "Kissie Darnell: Phoenix of the U.S.O.",        time: '2:00 PM',  location: 'Library',           tag: 'Lecture' },
  { day: 29, month: 3, year: 2026, type: 'community',   title: 'Blood Drive',                                  time: '10:45 AM', location: 'Library',           tag: 'Service' },

  { day: 1,  month: 4, year: 2026, type: 'film',        title: 'World Cinema Wednesday',                       time: '2:30 PM',  location: 'Library',           tag: 'Film' },
  { day: 2,  month: 4, year: 2026, type: 'health',      title: 'GLP-1 Diabetes Info Session',                  time: '10:00 AM', location: 'Library',           tag: 'Health' },
  { day: 2,  month: 4, year: 2026, type: 'music',       title: 'The Music Lounge',                             time: '3:00 PM',  location: 'Library',           tag: 'Music' },
  { day: 6,  month: 4, year: 2026, type: 'fitness',     title: 'Robinson Artshop',                             time: '10:00 AM', location: 'Senior Center',     tag: 'Workshop' },
  { day: 7,  month: 4, year: 2026, type: 'lifestyle',   title: 'Make Space: Maximize Your Storage',            time: '3:00 PM',  location: 'Library',           tag: 'Lifestyle' },
  { day: 7,  month: 4, year: 2026, type: 'arts',        title: 'Japonisme Art Program',                        time: '10:30 AM', location: 'Senior Center',     tag: 'Cultural' },
  { day: 7,  month: 4, year: 2026, type: 'social',      title: 'Fred Miller Performance',                      time: '1:30 PM',  location: 'Senior Center',     tag: 'Performance' },
  { day: 8,  month: 4, year: 2026, type: 'health',      title: 'Body Mass Index Screening',                    time: '9:30 AM',  location: 'Senior Center',     tag: 'Health' },
  { day: 8,  month: 4, year: 2026, type: 'health',      title: "Move Well with Parkinson's",                   time: '10:30 AM', location: 'Library',           tag: 'Health' },
  { day: 8,  month: 4, year: 2026, type: 'writing',     title: 'Creative Writing Workshop',                    time: '12:30 PM', location: 'Library',           tag: 'Workshop' },
  { day: 9,  month: 4, year: 2026, type: 'film',        title: 'International Film Discussion',                time: '2:30 PM',  location: 'Library',           tag: 'Film' },
  { day: 9,  month: 4, year: 2026, type: 'health',      title: 'GLP-1 Weight Loss Info Session',               time: '10:00 AM', location: 'Library',           tag: 'Health' },
  { day: 9,  month: 4, year: 2026, type: 'arts',        title: 'Creative Art with Andrea',                     time: '10:00 AM', location: 'Senior Center',     tag: 'Workshop' },
  { day: 9,  month: 4, year: 2026, type: 'social',      title: "Ladies Luncheons & Cocktail Parties of the 50s", time: '10:30 AM', location: 'Senior Center', tag: 'Social' },
  { day: 9,  month: 4, year: 2026, type: 'music',       title: 'Terry Cieri Band',                             time: '2:00 PM',  location: 'Senior Center',     tag: 'Music' },
  { day: 11, month: 4, year: 2026, type: 'tech',        title: 'AI for Environmental Sustainability',          time: '11:00 AM', location: 'Library',           tag: 'STEM' },
  { day: 12, month: 4, year: 2026, type: 'fitness',     title: 'Spring Soccer League Opening Day',             time: '9:00 AM',  location: 'Monroe Rec Fields', tag: 'Fitness' },
  { day: 13, month: 4, year: 2026, type: 'arts',        title: 'Legacy of The Bronx Program',                  time: '10:30 AM', location: 'Senior Center',     tag: 'Cultural' },
  { day: 14, month: 4, year: 2026, type: 'talk',        title: 'Author Talk: Brad Taylor',                     time: '7:00 PM',  location: 'Virtual',           tag: 'Author' },
  { day: 14, month: 4, year: 2026, type: 'social',      title: "Singing with Teri to the 60s & 70s",           time: '2:00 PM',  location: 'Senior Center',     tag: 'Music' },
  { day: 15, month: 4, year: 2026, type: 'health',      title: 'Audiology Screening',                          time: '10:00 AM', location: 'Library',           tag: 'Health' },
  { day: 15, month: 4, year: 2026, type: 'health',      title: "Optimizing Medicare's Annual Wellness Visit",  time: '10:30 AM', location: 'Senior Center',     tag: 'Health' },
  { day: 15, month: 4, year: 2026, type: 'health',      title: 'April Showers Morning Tea',                    time: '10:30 AM', location: 'Senior Center',     tag: 'Social' },
  { day: 15, month: 4, year: 2026, type: 'music',       title: 'Mark Miklos Performance',                      time: '2:00 PM',  location: 'Senior Center',     tag: 'Music' },
  { day: 16, month: 4, year: 2026, type: 'tech',        title: 'Getting Started with Computers',               time: '3:00 PM',  location: 'Library',           tag: 'Technology' },
  { day: 17, month: 4, year: 2026, type: 'food',        title: 'Mocktail Mixology Class',                      time: '2:00 PM',  location: 'Library',           tag: 'Lifestyle' },
  { day: 18, month: 4, year: 2026, type: 'social',      title: 'Spring Egg Hunt',                              time: '11:00 AM', location: 'Veterans Park',     tag: 'Social' },
  { day: 19, month: 4, year: 2026, type: 'health',      title: 'Heart Screening',                              time: '1:00 PM',  location: 'Library',           tag: 'Health' },
  { day: 20, month: 4, year: 2026, type: 'health',      title: 'A Matter of Balance Series',                   time: '10:00 AM', location: 'Library',           tag: 'Fitness' },
  { day: 20, month: 4, year: 2026, type: 'fitness',     title: 'Robinson Artshop',                             time: '10:00 AM', location: 'Senior Center',     tag: 'Workshop' },
  { day: 21, month: 4, year: 2026, type: 'arts',        title: 'The Lost Art of Neon Program',                 time: '10:30 AM', location: 'Senior Center',     tag: 'Cultural' },
  { day: 21, month: 4, year: 2026, type: 'social',      title: 'A Taste of African Dance',                     time: '2:00 PM',  location: 'Senior Center',     tag: 'Cultural' },
  { day: 22, month: 4, year: 2026, type: 'music',       title: 'Princeton Symphony Orchestra Concert',         time: '1:00 PM',  location: 'Library',           tag: 'Music' },
  { day: 22, month: 4, year: 2026, type: 'talk',        title: 'Author Talk: Miranda Cowley Heller',           time: '2:00 PM',  location: 'Virtual',           tag: 'Author' },
  { day: 22, month: 4, year: 2026, type: 'health',      title: 'Bringing Photos to Life with AI',              time: '10:30 AM', location: 'Senior Center',     tag: 'Technology' },
  { day: 22, month: 4, year: 2026, type: 'health',      title: 'Stay Strong & Live Long',                      time: '2:00 PM',  location: 'Senior Center',     tag: 'Fitness' },
  { day: 23, month: 4, year: 2026, type: 'social',      title: 'LGBT Socialize With Me',                       time: '1:00 PM',  location: 'Senior Center',     tag: 'Social' },
  { day: 23, month: 4, year: 2026, type: 'health',      title: 'Property Tax Relief Info',                     time: '1:00 PM',  location: 'Senior Center',     tag: 'Service' },
  { day: 24, month: 4, year: 2026, type: 'film',        title: 'Friday Afternoon Movie',                       time: '2:30 PM',  location: 'Library',           tag: 'Film' },
  { day: 25, month: 4, year: 2026, type: 'environment', title: 'Pollinators and Bee Hotels',                   time: '11:00 AM', location: 'Library',           tag: 'Environment' },
  { day: 26, month: 4, year: 2026, type: 'fitness',     title: 'Youth Track & Field Meet',                     time: '10:00 AM', location: 'Monroe Rec Fields', tag: 'Fitness' },
  { day: 28, month: 4, year: 2026, type: 'arts',        title: 'The Guiness Book of World Records Program',    time: '10:30 AM', location: 'Senior Center',     tag: 'Cultural' },
  { day: 28, month: 4, year: 2026, type: 'music',       title: 'Billy Joel Tribute',                           time: '2:00 PM',  location: 'Senior Center',     tag: 'Music' },
  { day: 29, month: 4, year: 2026, type: 'performance', title: 'The Tonight Show',                             time: '10:30 AM', location: 'Senior Center',     tag: 'Performance' },
  { day: 29, month: 4, year: 2026, type: 'social',      title: 'Poetry with Jerry',                            time: '1:00 PM',  location: 'Senior Center',     tag: 'Writing' },
  { day: 29, month: 4, year: 2026, type: 'social',      title: 'Friends Bingo',                                time: '6:00 PM',  location: 'Senior Center',     tag: 'Social' },
  { day: 30, month: 4, year: 2026, type: 'health',      title: 'Cultural & Generational Diversity Talk',       time: '10:30 AM', location: 'Senior Center',     tag: 'Cultural' },
  { day: 30, month: 4, year: 2026, type: 'talk',        title: 'Author Talk: Jason Reynolds',                  time: '7:00 PM',  location: 'Virtual',           tag: 'Author' },

  { day: 3,  month: 5, year: 2026, type: 'fitness',     title: 'Spring Soccer League Games Begin',             time: '9:00 AM',  location: 'Monroe Rec Fields', tag: 'Fitness' },
  { day: 9,  month: 5, year: 2026, type: 'social',      title: "Mother's Day Craft Event",                     time: '11:00 AM', location: 'Community Center', tag: 'Workshop' },
  { day: 16, month: 5, year: 2026, type: 'fitness',     title: 'Community 5K Run/Walk',                        time: '8:30 AM',  location: 'Thompson Park',     tag: 'Fitness' },
  { day: 23, month: 5, year: 2026, type: 'social',      title: 'Memorial Day Parade Prep Event',               time: '10:00 AM', location: 'Township Hall',     tag: 'Community' }
];

var cal2MonthNames = ['January','February','March','April','May','June',
                      'July','August','September','October','November','December'];

var cal2Current = new Date(2026, 3, 1); // Start on April 2026

function cal2EventsForMonth(year, month) {
  var result = [];
  for (var i = 0; i < allEvents.length; i++) {
    if (allEvents[i].year === year && allEvents[i].month === month) result.push(allEvents[i]);
  }
  return result;
}

function buildCalendar(date) {
  var year        = date.getFullYear();
  var month       = date.getMonth();
  var monthLabel  = document.getElementById('month-label');
  var tbody       = document.getElementById('cal-body');
  if (!monthLabel || !tbody) return;

  monthLabel.textContent = cal2MonthNames[month] + ' ' + year;
  tbody.innerHTML = '';

  var firstDay    = new Date(year, month, 1).getDay();
  var daysInMonth = new Date(year, month + 1, 0).getDate();
  var today       = new Date();
  var isThisMonth = (today.getFullYear() === year && today.getMonth() === month);
  var monthEvents = cal2EventsForMonth(year, month);
  var rows        = Math.ceil((firstDay + daysInMonth) / 7);
  var dayCount    = 1;

  for (var r = 0; r < rows; r++) {
    var tr = document.createElement('tr');
    for (var c = 0; c < 7; c++) {
      var cellIndex = r * 7 + c;
      var td = document.createElement('td');

      if (cellIndex < firstDay || dayCount > daysInMonth) {
        td.className = 'empty';
      } else {
        (function(d) {
          var numSpan = document.createElement('span');
          numSpan.className = 'cal2-day-num';
          numSpan.textContent = d;
          td.appendChild(numSpan);

          if (isThisMonth && d === today.getDate()) td.className = 'today';

          var dayEvts = monthEvents.filter(function(e){ return e.day === d; });
          dayEvts.forEach(function(ev) {
            var pill = document.createElement('span');
            pill.className = 'cal2-cell-pill pill-' + ev.type;
            pill.textContent = ev.title;
            pill.title = ev.title;
            td.appendChild(pill);
          });

          td.onclick = function() {
            document.querySelectorAll('.cal2-table td.selected').forEach(function(el){
              if (el.className !== 'today') el.classList.remove('selected');
            });
            if (td.className !== 'today') td.classList.add('selected');
          };
        })(dayCount);
        dayCount++;
      }
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }

  renderCal2Cards(monthEvents);
}

function renderCal2Cards(events) {
  var flex = document.getElementById('events-flex');
  if (!flex) return;
  flex.innerHTML = '';

  if (!events.length) {
    var msg = document.createElement('p');
    msg.className = 'cal2-empty-msg';
    msg.textContent = 'No events this month.';
    flex.appendChild(msg);
    return;
  }

  events.forEach(function(ev) {
    var wrap = document.createElement('div');
    wrap.className = 'cal2-event-wrap';

    var card = document.createElement('div');
    card.className = 'cal2-event-card';
    card.innerHTML =
      '<div class="cal2-event-bar bar-' + ev.type + '"></div>' +
      '<span class="cal2-ev-date-row">' +
        '<span class="cal2-ev-dot dot-' + ev.type + '"></span>' +
        '<span class="cal2-ev-date-text">' + cal2MonthNames[ev.month] + ' ' + ev.day + ' &nbsp;&middot;&nbsp; ' + ev.time + '</span>' +
      '</span>' +
      '<div class="cal2-ev-title">' + ev.title + '</div>' +
      '<div class="cal2-ev-meta">&#128205; ' + ev.location + '</div>' +
      '<span class="cal2-ev-tag tag2-' + ev.type + '">' + ev.tag + '</span>';

    wrap.appendChild(card);
    flex.appendChild(wrap);
  });
}

function initCal2Nav() {
  var prevBtn = document.getElementById('prev');
  var nextBtn = document.getElementById('next');
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      cal2Current = new Date(cal2Current.getFullYear(), cal2Current.getMonth() - 1, 1);
      buildCalendar(cal2Current);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      cal2Current = new Date(cal2Current.getFullYear(), cal2Current.getMonth() + 1, 1);
      buildCalendar(cal2Current);
    });
  }
}

// ════════════════════════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  updateFavBadge();
  initTabs();
  initMap();
  initCal2Nav();

  // Start calendar on current real month if it has events, else April 2026
  var now = new Date();
  var hasNow = cal2EventsForMonth(now.getFullYear(), now.getMonth()).length > 0;
  cal2Current = hasNow ? new Date(now.getFullYear(), now.getMonth(), 1)
                       : new Date(2026, 3, 1);
  buildCalendar(cal2Current);

  // Navbar scroll shadow
  const nav = document.getElementById("mainNav");
  if (nav) {
    window.addEventListener("scroll", () => {
      nav.style.boxShadow = window.scrollY > 5 ? "0 4px 28px rgba(0,0,0,.35)" : "";
    }, { passive: true });
  }

  // If URL says #calendar, switch to it
  if (window.location.hash === "#calendar") {
    var calBtn = document.getElementById("tabCalBtn");
    if (calBtn) calBtn.click();
  }
});
