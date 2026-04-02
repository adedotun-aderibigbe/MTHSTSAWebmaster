// ── CATEGORY METADATA ───────────────────────────────────────────
const CATEGORIES = [
  { id: "food",       label: "Food & Nutrition",   icon: "🍽️",  colorClass: "cat-food" },
  { id: "health",     label: "Health & Wellness",  icon: "🏥",  colorClass: "cat-health" },
  { id: "recreation", label: "Recreation & Fun",   icon: "🏠",   colorClass: "cat-housing" },
  { id: "education",  label: "Education & Youth",  icon: "📚",  colorClass: "cat-education" },
  { id: "senior",     label: "Senior Services",    icon: "🌿",  colorClass: "cat-senior" },
  { id: "nonprofit",  label: "Local Nonprofits",   icon: "🤝",  colorClass: "cat-family" },
  { id: "crisis",     label: "Crisis & Emergency", icon: "🆘",  colorClass: "cat-crisis" }
];

// ── RESOURCE DATA ────────────────────────────────────────────────
const RESOURCES = [
  {
    id: 1,
    name: "Monroe Township Senior Center",
    category: "senior",
    shortDesc: "Offers a varity of valuable programs, services and opportunities to the growing older population.",
    fullDesc: "The Monroe Township Office of Senior Services offers a variety of valuable programming, services and opportunities to the community’s large and ever increasing population of older adults. Through programs and activities that include events, classes, lectures and seminars, screenings, support groups, social services, and transportation, our office provides opportunities for older adults to be actively engaged physically, mentally, and socially.",
    services: [
      "Senior Focus - A newsletter of senior events",
      "Outdoor Activities like Walking Club",
      "Support Groups like Diabetes Support",
      "Excercise Classes"
    ],
    eligibility: "Open to all Monroe Township  residents above the age of 55. First-time members should bring proof of age, identity, and Monroe residency.",
    howToApply: "Fill out an application to become a new member!",
    phone: "(609) 448 7140",
    address: "12 Halsey Reed Road, Monroe Township NJ 08831",
    lat: 40.287770, lng: -74.474197,
    website: "https://www.mtseniorcenter.com/index.php",
    email: "nharrigan@monroetwp.com",
    hours: { mon: "8:30am–4:30pm", tue: "8:30am–4:30pm", wed: "8:30am–4:30pm", thu: "8:30am–4:30pm", fri: "8:30am–4:30pm", sat: "Closed", sun: "Closed" },
    hoursLabel: "Mon-Fri 8:30am–4:30pm",
    availability: ["weekday"],
    associatedLinks: ["https://drive.google.com/file/d/1ZfiD-JOpwPoLsZ8zA-U0IKX1XFZN0XP3/view?usp=drive_link"],
    associatedLinksText: ["New Member Application"],
    featured: true
  },
  {
    id: 2,
    name: "The Elizabeth “Betty” Schneider Food Pantry",
    category: "food",
    shortDesc: "Meals provided for families with economic hardships.",
    fullDesc: "The food pantry is a private organization that relies heavily on private food donations and monetary contributions to ensure that all Monroe residents in need have access to nutritious foods. We strive to help meet the needs of the hungry and to organize within our community to prevent hunger in the future. Our food pantry holds monthly distributions for residents who have applied and are deemed eligible.",
    services: [
      "Canned Chicken and Fish",
      "Rice and Pasta",
      "Canned Vegetables",
      "Spices & Condiments",
      "Personal Care Items"
    ],
    eligibility: "To be considered for the food pantry, you must meet specified income requirements.",
    howToApply: "Please call our office to see if you qualify and receive an application. Bring proof of residency and all earned and unearned income, your most recent tax return, and recent bank statements for all adults residing in the household.",
    phone: "(609) 448 7140",
    address: "12 Halsey Reed Road, Monroe Township, NJ 08831",
    lat: 40.287770, lng: -74.474197,
    website: "https://www.mtseniorcenter.com/index.php/social-services/food-pantry",
    email: "",
    hours: { mon: "8:30am–4:30pm", tue: "8:30am–4:30pm", wed: "8:30am–4:30pm", thu: "8:30am–4:30pm", fri: "8:30am–4:30pm", sat: "Closed", sun: "Closed" },
    hoursLabel: "Mon-Fri 8:30am–4:30pm",
    availability: ["weekday"],
    associatedLinks: [""],
    associatedLinksText: [""],
    featured: false
  },
  {
    id: 3,
    name: "Monroe Township Public Library",
    category: "education",
    shortDesc: "A public library offering books, digital resources, educational programs, and community events for all ages.",
    fullDesc: "The Monroe Township Public Library serves as a central hub for education, technology access, and community engagement in Monroe Township, Middlesex County. It provides a wide range of physical and digital materials, including books, audiobooks, movies, and online databases. Beyond lending materials, the library hosts programs for children, teens, and adults such as literacy programs, workshops, and cultural events. It also offers public computers, study spaces, and free Wi-Fi, making it an essential resource for students, job seekers, and families.",
    services: [
      "Book, audiobook, and media lending",
      "Free public computers and Wi-Fi",
      "Educational programs and workshops",
      "Children’s storytime and teen events",
      "Research databases and digital resources"
    ],
    eligibility: "Open to children, teens and adults of Monroe.",
    howToApply: "Walk in anytime during operating hours, or use the website to request books and pick them up later.",
    phone: "(732) 521 5000",
    address: "4 Municipal Plaza, Monroe Township, NJ 08831",
    lat: 40.3270, lng: -74.4430,
    website: "https://www.monroetwplibrary.org/",
    email: "",
    hours: { mon: "9:30am–9pm", tue: "9:30am–9pm", wed: "9:30am–9pm", thu: "9:30am–9pm", fri: "9:30am–5pm", sat: "10am–5pm", sun: "10am–5pm" },
    hoursLabel: "Mon–Thurs 9:30am–9pm • Fri 9:30am-5pm • Sat–Sun 10am–5pm",
    availability: ["weekday", "weekend"],
    associatedLinks: ["https://www.monroetwplibrary.org/databases/"],
    associatedLinksText: ["Online Databases and Resources"],
    featured: true
  },
  {
    id: 4,
    name: "Recycle My Battery",
    category: "nonprofit",
    shortDesc: "A youth-led nonprofit that promotes battery recycling through education and collection programs.",
    fullDesc: "Recycle My Battery is a New Jersey-based nonprofit organization focused on reducing environmental damage caused by improperly disposed batteries. Founded in 2019 by a young student, the organization raises awareness about the dangers of battery waste, including soil contamination and fire hazards. The organization works by educating communities and setting up battery collection points in schools, offices, and public spaces. It also encourages individuals to recycle batteries through partner locations like retail stores. Through its outreach programs and campaigns, Recycle My Battery has helped collect hundreds of thousands of batteries and spread awareness to millions of people.",
    services: [
      "Battery recycling awareness campaigns",
      "Community battery collection drives",
      "School-based environmental programs",
      "Placement of battery recycling bins",
      "Educational outreach on proper disposal"
    ],
    eligibility: "Open to interested students, schools and communitites.",
    howToApply: "See the links below to become a member, start a challenge at your school, or start a local chapter.",
    phone: "",
    address: "Monroe Township",
    lat: 40.327964, lng: -74.435313,
    website: "https://recyclemybattery.org/",
    email: "nihal@recyclemybattery.org",
    hours: { mon: "All Day", tue: "All Day", wed: "All Day", thu: "All Day", fri: "All Day", sat: "All Day", sun: "All Day" },
    hoursLabel: "Mon-Sun All Day",
    availability: ["weekday", "weekend"],
    associatedLinks: [
      "https://docs.google.com/forms/d/1pyqJ_k_htMhCpAkqOF3tgGdu889HR6lfpL7ypaqihe8/viewform?edit_requested=true",
      "https://recyclemybattery.org/become-a-member/",
      "https://docs.google.com/forms/d/e/1FAIpQLSeBytEKxF66FMP-23y8rd4wNYuVWFDVrfJGQzumzaiq2vmtxQ/viewform"
    ],
    associatedLinksText: ["School Battery Challenge Sign Up", "Become A Member", "Local Chapter Form"],
    featured: true
  },
  {
    id: 5,
    name: "Monroe Township Parks and Recreation",
    category: "recreation",
    shortDesc: "Township recreation department and community center offering recreation programs, events, and facilities for residents",
    fullDesc: "Monroe Township’s Parks & Recreation department operates the Monroe Community Center and organizes year‑round programs for all ages, including sports, fitness, youth and adult classes, and special events. They manage facilities, plan community activities and support residents’ leisure needs. Programs include seasonal events, youth sports, fitness classes, family activities, and more.",
    services: [
      "Youth and adult sports leagues (basketball, etc.)",
      "Fitness center access & classes",
      "Community events (holiday celebrations, contests)",
      "Facility rentals / open gym",
      "Special interest classes (arts, wellness)"
    ],
    eligibility: "Open to all Monroe Township residents. Note that a valid Monroe Township Recreation Center ID is required to enter. Cost is $10 to buy with proof of Monroe residency needed.",
    howToApply: "See the links below that reference some of the opportunities available.",
    phone: "(732) 723 5000",
    address: "120 Monmouth Road, Monroe Township, NJ 08831",
    lat: 40.3695, lng: -74.3795,
    website: "https://monroerec.com/",
    email: "reccenter@monroerec.com",
    hours: { mon: "8:30am-9pm", tue: "8:30am-9pm", wed: "8:30am-9pm", thu: "8:30am-9pm", fri: "8:30am-9pm", sat: "8am-5pm", sun: "8am-5pm" },
    hoursLabel: "Mon-Fri 8:30am-9pm • Sat-Sun 8am-5pm",
    availability: ["weekday", "weekend"],
    associatedLinks: [
      "https://register.communitypass.net/monroetownship",
      "https://monroerec.com/index.php/programs-main/youth-programs",
      "https://monroerec.com/index.php/programs-main/adult-programs",
      "https://monroerec.com/index.php/programs-main/senior-programs"
    ],
    associatedLinksText: ["Recreation ID Registration", "Youth Programs", "Adult Programs", "Senior Programs"],
    featured: true
  },
  {
    id: 6,
    name: "Hackensack Meridian Urgent Care - Monroe",
    category: "health",
    shortDesc: "A walk-in urgent care center in Monroe Township that provides fast, non-emergency medical treatment for illnesses and injuries without needing an appointment.",
    fullDesc: "Hackensack Meridian Urgent Care in Monroe Township, Middlesex County, NJ is a medical facility designed to treat non-life-threatening conditions quickly and efficiently. It serves as an alternative to emergency rooms, offering shorter wait times and lower costs for patients who need immediate care but are not in critical condition. The center is open 365 days a year, including weekends and holidays, and accepts walk-in patients with no appointment required. It is staffed by board-certified physicians and trained medical professionals who provide care for both adults and children as young as 4 months old.",
    services: [
      "Treatment of illnesses (flu, infections, allergies, etc.)",
      "Treatment of minor injuries (sprains, cuts, burns, fractures)",
      "On-site diagnostic testing (X-rays, lab work, EKGs)",
      "Vaccinations and immunizations",
      "Physical exams (school, sports, or work-related)"
    ],
    eligibility: "Open to all residents and visitors in Monroe Township and surrounding areas.",
    howToApply: "You can either walk in directly or reserve a spot online to reduce the wait time. Necessary items include ID, insurance card, and payment method.",
    phone: "(732) 263 7922",
    address: "215 Applegarth Road, Monroe Township, NJ 08831",
    lat: 40.288578, lng: -74.472067,
    website: "https://www.hackensackmeridianhealth.org/en/locations/hackensack-meridian-urgent-care---monroe",
    email: "",
    hours: { mon: "8am-8pm", tue: "8am-8pm", wed: "8am-8pm", thu: "8am-8pm", fri: "8am-8pm", sat: "8am-4pm", sun: "8am-4pm" },
    hoursLabel: "Mon-Fri 8am-8pm • Sat-Sun 8am-4pm",
    availability: ["weekday", "weekend"],
    associatedLinks: [
      "https://mychart.hmhn.org/mychart/scheduling/onmyway/?selRfvId=38&selDepId=11200216001&"
    ],
    associatedLinksText: ["Reserve a Spot"],
    featured: false
  },
  {
    id: 7,
    name: "Monroe Township Emergency Medical Services",
    category: "crisis",
    shortDesc: "A township-based emergency medical service that provides rapid response, on-site care, and ambulance transport for medical emergencies.",
    fullDesc: "Monroe Township Emergency Medical Services (EMS) is responsible for providing immediate medical response and transportation for residents experiencing emergencies such as injuries, sudden illness, or life-threatening conditions. EMS personnel are trained Emergency Medical Technicians (EMTs) who deliver pre-hospital care, stabilize patients, and transport them to nearby hospitals for further treatment. The service works closely with local police and fire departments to ensure coordinated emergency response across the township.",
    services: [
      "Emergency medical response (via 911 calls)",
      "On-site patient stabilization (CPR, oxygen, first aid)",
      "Ambulance transportation to hospitals",
      "Basic life support (BLS) care",
      "Assistance during accidents, falls, or medical crises"
    ],
    eligibility: "Open to all residents and visitors in Monroe Township and surrounding areas.",
    howToApply: "Dial 911 in an emergency and provid your location and details. EMS will be automatically sent to your location.",
    phone: "(732) 521 1880",
    address: "2 Municipal Plaza, Monroe Township, NJ 08831",
    lat: 40.327030, lng: -74.440400,
    website: "https://www.monroetwp.com/index.php/emergency-medical-services",
    email: "emsinfo@monroetwp.com",
    hours: { mon: "All Day", tue: "All Day", wed: "All Day", thu: "All Day", fri: "All Day", sat: "All Day", sun: "All Day" },
    hoursLabel: "Mon-Sun All Day",
    availability: ["weekday", "weekend"],
    associatedLinks: [
      "https://www.instagram.com/monroetwpems/",
      "https://www.facebook.com/MonroeTwp.EMS.MiddlesexCounty"
    ],
    associatedLinksText: ["EMS Instagram", "EMS Facebook"],
    featured: false
  },
  {
    id: 8,
    name: "Neighbors Fundraising For Neighbors",
    category: "nonprofit",
    shortDesc: "A local nonprofit organization in Monroe Township that raises money and provides direct support to residents facing financial hardship, medical issues, or unexpected crises.",
    fullDesc: "Neighbors Fundraising For Neighbors is a community-based nonprofit serving Monroe Township, Middlesex County, NJ. The organization focuses on helping local individuals and families who are experiencing financial difficulties due to medical emergencies, personal crises, or unforeseen life events. Rather than operating like a large, distant charity, this group works at a grassroots level, organizing fundraisers, donation drives, and community events to provide direct assistance to people within the township.",
    services: [
      "Emergency financial assistance for families in crisis",
      "Community fundraising events for individuals in need",
      "Donation drives (food, clothing, essential items)",
      "Support for residents facing medical or personal hardships",
      "Volunteer opportunities for community members"
    ],
    eligibility: "Open to residences of Monroe Township struggling or experiencing financial harship.",
    howToApply: "Reach out through their social media or community page.",
    phone: "",
    address: "495 Hillrose Way, Monroe Township, NJ 08831",
    lat: 40.327964, lng: -74.435313,
    website: "https://www.nf4n.org/",
    email: "",
    hours: { mon: "All Day", tue: "All Day", wed: "All Day", thu: "All Day", fri: "All Day", sat: "All Day", sun: "All Day" },
    hoursLabel: "Mon-Sun All Day",
    availability: ["weekday", "weekend"],
    associatedLinks: [
      "https://www.nf4n.org/assistance-1",
      "https://nf4n.networkforgood.com/projects/15891-neighbors-fundraising-for-neighbors"
    ],
    associatedLinksText: ["Apply for Assistance", "Donate"],
    featured: false
  },
  {
    id: 9,
    name: "First Health of Monroe",
    category: "health",
    shortDesc: "A primary care and urgent care clinic in Monroe Township that provides routine medical care, chronic condition management, and same-day treatment for non-emergency illnesses.",
    fullDesc: "First Health of Monroe is a medical clinic offering comprehensive primary care services as well as same-day urgent care for non-life-threatening conditions. The facility serves patients of all ages and provides ongoing care for chronic conditions, preventive health services, and routine checkups. First Health emphasizes continuity of care, meaning they manage both immediate concerns and long-term health plans.",
    services: [
      "Routine primary care checkups",
      "Management of chronic conditions (diabetes, hypertension, etc.)",
      "Same-day urgent care for minor illnesses",
      "Physical exams for school, sports, or employment",
      "Vaccinations and preventive care"
    ],
    eligibility: "Open to all patients in Monroe Township, whether adult or child.",
    howToApply: "Either schedule an appointnet online or by phone or walk in for urgent care. Be sure to bring in ID, insurance and a method of payment.",
    phone: "(609) 799 5000",
    address: "239 Prospect Plains Road, Suite B101, Monroe Township, NJ 08831",
    lat: 40.325390, lng: -74.474751,
    website: "https://firsthealthofmonroe.com/",
    email: "contact@firsthealthofmonroe.com",
    hours: { mon: "8am-5pm", tue: "8am-5pm", wed: "8am-5pm", thu: "8am-5pm", fri: "8am-5pm", sat: "Closed", sun: "Closed" },
    hoursLabel: "Mon-Fri 8am-5pm • Sat-Sun Closed",
    availability: ["weekday"],
    associatedLinks: [
      "https://firsthealthofmonroe.com/contact-us/",
      "https://mycw75.ecwcloud.com/portal9953/jsp/100mp/login_otp.jsp"
    ],
    associatedLinksText: ["Get in Touch", "Patient Portal"],
    featured: false
  }
];

// ── SHARED UTILITIES ─────────────────────────────────────────────

/** Returns category metadata object by id */
function getCatMeta(id) {
  return CATEGORIES.find(c => c.id === id) || { label: id, icon: "📌", colorClass: "" };
}

/**
 * Haversine distance formula — returns miles between two lat/lng points
 * @param {number} lat1 @param {number} lng1 @param {number} lat2 @param {number} lng2
 * @returns {number} distance in miles
 */
function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 3958.8;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Format miles to a readable string */
function formatDistance(miles) {
  if (miles < 0.1) return "< 0.1 mi";
  if (miles < 10)  return miles.toFixed(1) + " mi";
  return Math.round(miles) + " mi";
}

// ── FAVORITES ────────────────────────────────────────────────────
function getFavorites() {
  try { return JSON.parse(localStorage.getItem("crh_favorites") || "[]"); }
  catch { return []; }
}

function isFavorite(id) {
  return getFavorites().includes(id);
}

function toggleFavorite(id) {
  const favs = getFavorites();
  const idx = favs.indexOf(id);
  if (idx === -1) favs.push(id);
  else favs.splice(idx, 1);
  localStorage.setItem("crh_favorites", JSON.stringify(favs));
  updateFavBadge();
  return idx === -1; // true = now favorited
}

function updateFavBadge() {
  const count = getFavorites().length;
  document.querySelectorAll(".fav-nav-badge").forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? "inline-flex" : "none";
  });
}

// ── EVENTS DATA ──────────────────────────────────────────────────
// Each event links to a resource via resourceId.
// date: "YYYY-MM-DD"   |   recurrence: null | "weekly" | "monthly"
// UPDATE dates to match your current calendar year!

const EVENTS = [
  // ── FOOD PANTRY ──────────────────────────────────
  {
    id: 1,
    title: "Food Pantry Distribution",
    resourceId: 1,
    date: "2026-04-04",
    time: "10:00 AM – 1:00 PM",
    desc: "Monthly client-choice grocery distribution open to all Monroe Township residents. No appointment needed.",
    category: "food"
  },
  {
    id: 2,
    title: "Food Pantry Distribution",
    resourceId: 1,
    date: "2026-04-18",
    time: "4:00 PM – 7:00 PM",
    desc: "Evening distribution session — same services, more accessible hours for working families.",
    category: "food"
  },
  {
    id: 3,
    title: "Food Pantry Distribution",
    resourceId: 1,
    date: "2026-05-02",
    time: "10:00 AM – 1:00 PM",
    desc: "Monthly client-choice grocery distribution open to all Monroe Township residents.",
    category: "food"
  },
  {
    id: 4,
    title: "Fresh Produce Give-Away",
    resourceId: 1,
    date: "2026-04-11",
    time: "9:00 AM – 12:00 PM",
    desc: "Special seasonal produce distribution while supplies last. First-come, first-served.",
    category: "food"
  },
  {
    id: 5,
    title: "Meals on Wheels Volunteer Orientation",
    resourceId: 2,
    date: "2026-04-08",
    time: "10:00 AM – 11:30 AM",
    desc: "Orientation for new delivery volunteers. Learn routes, safety protocols, and client interaction guidelines.",
    category: "food"
  },
  {
    id: 6,
    title: "Holiday Meal Box Distribution",
    resourceId: 1,
    date: "2026-05-23",
    time: "9:00 AM – 1:00 PM",
    desc: "Memorial Day holiday meal packages including non-perishables and fresh items.",
    category: "food"
  },

  // ── HEALTH ───────────────────────────────────────
  {
    id: 7,
    title: "Free Blood Pressure Screening",
    resourceId: 3,
    date: "2026-04-07",
    time: "9:00 AM – 12:00 PM",
    desc: "Walk-in blood pressure and glucose screenings at no cost. No appointment required.",
    category: "health"
  },
  {
    id: 8,
    title: "Mental Health Awareness Workshop",
    resourceId: 4,
    date: "2026-04-15",
    time: "6:00 PM – 7:30 PM",
    desc: "Free community workshop on recognizing signs of anxiety and depression. Open to all ages.",
    category: "health"
  },
  {
    id: 9,
    title: "Vaccination Clinic",
    resourceId: 3,
    date: "2026-04-22",
    time: "10:00 AM – 3:00 PM",
    desc: "Free flu, COVID, and hepatitis B vaccines while supplies last. Bring your insurance card if you have one.",
    category: "health"
  },
  {
    id: 10,
    title: "Grief Support Group",
    resourceId: 4,
    date: "2026-04-09",
    time: "5:30 PM – 7:00 PM",
    desc: "Facilitated group session for adults navigating loss. Meets every other Thursday. No sign-up required.",
    category: "health"
  },
  {
    id: 11,
    title: "Grief Support Group",
    resourceId: 4,
    date: "2026-04-23",
    time: "5:30 PM – 7:00 PM",
    desc: "Facilitated group session for adults navigating loss. Meets every other Thursday.",
    category: "health"
  },
  {
    id: 12,
    title: "Free Dental Screenings",
    resourceId: 3,
    date: "2026-05-09",
    time: "8:00 AM – 12:00 PM",
    desc: "Basic dental check-ups and referrals at no cost. Children and adults welcome.",
    category: "health"
  },

  // ── EMPLOYMENT ───────────────────────────────────
  {
    id: 13,
    title: "Resume Writing Workshop",
    resourceId: 6,
    date: "2026-04-10",
    time: "10:00 AM – 12:00 PM",
    desc: "Hands-on workshop covering modern resume formats, keywords, and common mistakes. Bring a draft if you have one.",
    category: "employment"
  },
  {
    id: 14,
    title: "Mock Interview Day",
    resourceId: 6,
    date: "2026-04-17",
    time: "9:00 AM – 3:00 PM",
    desc: "Scheduled one-on-one mock interviews with career coaches. Dress professionally. Pre-registration recommended.",
    category: "employment"
  },
  {
    id: 15,
    title: "Job Fair – Middlesex County",
    resourceId: 6,
    date: "2026-04-29",
    time: "10:00 AM – 2:00 PM",
    desc: "Over 30 local employers hiring across retail, healthcare, tech, and trade sectors. Bring printed resumes.",
    category: "employment"
  },
  {
    id: 16,
    title: "Small Business Startup Workshop",
    resourceId: 6,
    date: "2026-05-06",
    time: "6:00 PM – 8:00 PM",
    desc: "Introduction to business planning, licensing, and local grants for aspiring entrepreneurs.",
    category: "employment"
  },

  // ── EDUCATION ────────────────────────────────────
  {
    id: 17,
    title: "STEM Saturday – Robotics",
    resourceId: 7,
    date: "2026-04-05",
    time: "10:00 AM – 12:00 PM",
    desc: "Kids ages 8–14 build and program a simple robot using LEGO kits. Free with library card. Limited seats.",
    category: "education"
  },
  {
    id: 18,
    title: "GED Info Session",
    resourceId: 7,
    date: "2026-04-14",
    time: "5:30 PM – 6:30 PM",
    desc: "Learn about GED prep classes, schedules, costs (free!), and how to enroll. All are welcome.",
    category: "education"
  },
  {
    id: 19,
    title: "STEM Saturday – Coding Basics",
    resourceId: 7,
    date: "2026-05-03",
    time: "10:00 AM – 12:00 PM",
    desc: "Intro to block coding with Scratch for kids ages 8–12. Free with library card.",
    category: "education"
  },
  {
    id: 20,
    title: "ESL Conversation Club",
    resourceId: 7,
    date: "2026-04-21",
    time: "6:00 PM – 7:30 PM",
    desc: "Informal English practice group for adult learners of all levels. No registration needed.",
    category: "education"
  },
  {
    id: 21,
    title: "Head Start Open House",
    resourceId: 11,
    date: "2026-04-16",
    time: "9:00 AM – 11:00 AM",
    desc: "Tour the Head Start facilities, meet teachers, and learn about enrollment for the upcoming school year.",
    category: "education"
  },

  // ── FAMILY ───────────────────────────────────────
  {
    id: 22,
    title: "Parenting Workshop – Screen Time",
    resourceId: 13,
    date: "2026-04-13",
    time: "6:30 PM – 8:00 PM",
    desc: "Evidence-based strategies for managing children's screen time and building healthy tech habits.",
    category: "family"
  },
  {
    id: 23,
    title: "Family Fun Day",
    resourceId: 8,
    date: "2026-04-26",
    time: "10:00 AM – 2:00 PM",
    desc: "Free open swim, games, and activities for the whole family at the YMCA. No membership required today.",
    category: "family"
  },
  {
    id: 24,
    title: "Summer Camp Registration Opens",
    resourceId: 8,
    date: "2026-04-01",
    time: "All Day",
    desc: "Online and in-person registration opens for YMCA summer day camp. Financial assistance available — apply early.",
    category: "family"
  },

  // ── SENIOR ───────────────────────────────────────
  {
    id: 25,
    title: "Senior Bingo & Lunch",
    resourceId: 9,
    date: "2026-04-03",
    time: "11:00 AM – 1:00 PM",
    desc: "Weekly bingo with small prizes followed by a hot lunch. Open to all adults 60+.",
    category: "senior"
  },
  {
    id: 26,
    title: "Senior Bingo & Lunch",
    resourceId: 9,
    date: "2026-04-10",
    time: "11:00 AM – 1:00 PM",
    desc: "Weekly bingo with small prizes followed by a hot lunch. Open to all adults 60+.",
    category: "senior"
  },
  {
    id: 27,
    title: "Senior Bingo & Lunch",
    resourceId: 9,
    date: "2026-04-17",
    time: "11:00 AM – 1:00 PM",
    desc: "Weekly bingo with small prizes followed by a hot lunch. Open to all adults 60+.",
    category: "senior"
  },
  {
    id: 28,
    title: "Senior Bingo & Lunch",
    resourceId: 9,
    date: "2026-04-24",
    time: "11:00 AM – 1:00 PM",
    desc: "Weekly bingo with small prizes followed by a hot lunch. Open to all adults 60+.",
    category: "senior"
  },
  {
    id: 29,
    title: "Medicare Q&A Session",
    resourceId: 9,
    date: "2026-04-20",
    time: "1:00 PM – 2:30 PM",
    desc: "Licensed counselor answers questions about Medicare Parts A, B, C, and D. Free, no sales pitch.",
    category: "senior"
  },
  {
    id: 30,
    title: "Day Trip – Philadelphia Museum of Art",
    resourceId: 9,
    date: "2026-05-14",
    time: "9:00 AM – 5:00 PM",
    desc: "Guided day trip for seniors. $15 suggested donation covers transportation. Sign up at the front desk.",
    category: "senior"
  },
];