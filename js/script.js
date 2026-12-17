/* =====================================================
   Personal Portfolio - script.js  (Vanilla JavaScript)
   -----------------------------------------------------
   PART 1  DATA      <- edit your own info here
   PART 2  HELPERS   small functions used everywhere
   PART 3  RENDERING builds cards from the DATA
   PART 4  FEATURES  navbar, typing, theme, form, etc.
   ===================================================== */

/* =====================================================
   PART 1: DATA  (EDIT THIS PART!)
   ===================================================== */

// Your profile photo. Put a picture in an "images" folder and write its path,
// e.g. "images/vishnu.jpg". Leave "" to show the VB initials placeholder.
const PROFILE_PHOTO = "";

// Email used by the contact form. Change it to your real email.
const CONTACT_EMAIL = "your.email@example.com";

// Lines the hero typing animation will cycle through.
const TYPING_LINES = [
  "Aspiring Software Developer",
  "Future Full-Stack Learner",
  "Curious Problem Solver",
  "Learning One Project at a Time"
];

// ---------- SKILLS ----------
// level = your honest current level (0-100). Remove what you have not learned
// yet, or use the "Edit Skills" button on the website.
const DEFAULT_SKILLS = [
  { group: "Programming Languages", icon: "⌨", items: [
    { name: "C", level: 40 }, { name: "Python", level: 35 },
    { name: "Java", level: 20 }, { name: "JavaScript", level: 30 } ] },
  { group: "Web Development", icon: "🌐", items: [
    { name: "HTML", level: 55 }, { name: "CSS", level: 45 }, { name: "JavaScript (Web)", level: 30 } ] },
  { group: "CS Fundamentals", icon: "🧠", items: [
    { name: "Data Structures & Algorithms", level: 20 }, { name: "Object-Oriented Programming", level: 25 },
    { name: "Database Management Systems", level: 20 }, { name: "Computer Networks", level: 15 },
    { name: "Operating Systems", level: 15 } ] },
  { group: "Tools & Platforms", icon: "🛠", items: [
    { name: "Git & GitHub", level: 30 }, { name: "VS Code", level: 55 },
    { name: "MySQL", level: 20 }, { name: "Linux Basics", level: 15 } ] }
];

// ---------- ACHIEVEMENTS ----------
// Every entry below is a SAMPLE placeholder (sample: true). Replace it with a
// real achievement, then change sample to false so the SAMPLE badge disappears.
//   proof: "images/my-certificate.jpg"  (leave "" for a placeholder)
//   link:  "https://..."                (leave "" to hide the link)
const ACHIEVEMENT_CATEGORIES = [
  "Academic", "Programming", "Project", "Technical Event", "Learning", "Leadership"
];

const ACHIEVEMENTS = [
  { category: "Academic", title: "Good Semester Result (sample)", sample: true,
    desc: "Placeholder: describe your semester result, subject topper rank or academic award here.",
    date: "Academic Year 2026-27", proof: "", link: "" },
  { category: "Academic", title: "Department Recognition (sample)", sample: true,
    desc: "Placeholder: add any department-level recognition or award you genuinely received.",
    date: "Add date", proof: "", link: "" },

  { category: "Programming", title: "HackerRank Problems Solved (sample)", sample: true,
    desc: "Placeholder: write how many problems you solved and the badges you earned on HackerRank.",
    date: "Add date", proof: "", link: "https://www.hackerrank.com/" },
  { category: "Programming", title: "Beginner Coding Challenge (sample)", sample: true,
    desc: "Placeholder: mention a coding challenge or competition you completed.",
    date: "Add date", proof: "", link: "" },

  { category: "Project", title: "Personal Portfolio Website", sample: false,
    desc: "Designed and built this portfolio using only HTML, CSS and JavaScript.",
    date: "Academic Year 2026-27", proof: "", link: "https://github.com/vishnu-bm-prog" },
  { category: "Project", title: "Mini Project Completed (sample)", sample: true,
    desc: "Placeholder: e.g. calculator, student management system or Python mini project.",
    date: "Add date", proof: "", link: "" },

  { category: "Technical Event", title: "Hackathon or Workshop (sample)", sample: true,
    desc: "Placeholder: add a hackathon, workshop or coding event you attended or took part in.",
    date: "Add date", proof: "", link: "" },
  { category: "Technical Event", title: "Project Presentation (sample)", sample: true,
    desc: "Placeholder: mention any technical project or paper you presented.",
    date: "Add date", proof: "", link: "" },

  { category: "Learning", title: "Online Course Completed (sample)", sample: true,
    desc: "Placeholder: add an online programming course, NPTEL course or certification you completed.",
    date: "Add date", proof: "", link: "" },
  { category: "Learning", title: "Learned a New Language (sample)", sample: true,
    desc: "Placeholder: describe a new programming language or tool you have learned.",
    date: "Add date", proof: "", link: "" },

  { category: "Leadership", title: "Volunteered at College Event (sample)", sample: true,
    desc: "Placeholder: add technical events you volunteered for or helped organise.",
    date: "Add date", proof: "", link: "" },
  { category: "Leadership", title: "Peer-Learning Session (sample)", sample: true,
    desc: "Placeholder: mention a coding club activity or a session where you helped classmates learn.",
    date: "Add date", proof: "", link: "" }
];

// ---------- PROJECTS ----------
// emoji is shown if no image is given. image: "images/project1.png"
// github / demo: paste your links. Leave "" if not ready (button shows a message).
const PROJECTS = [
  { title: "Personal Portfolio Website", emoji: "🌐", tech: ["HTML", "CSS", "JavaScript"], status: "Completed",
    desc: "A responsive dark-themed portfolio to showcase my learning journey.",
    extra: "Features: smooth scrolling, scroll animations, dark/light mode, validated contact form.",
    image: "", github: "https://github.com/vishnu-bm-prog", demo: "" },
  { title: "Simple Calculator", emoji: "🧮", tech: ["HTML", "CSS", "JavaScript"], status: "Sample idea",
    desc: "A basic calculator that performs addition, subtraction, multiplication and division.",
    extra: "Practice: DOM events, functions and handling user input.",
    image: "", github: "", demo: "" },
  { title: "Student Record Management System", emoji: "🎓", tech: ["Python"], status: "Sample idea",
    desc: "A console app to add, search, update and delete student records.",
    extra: "Practice: lists, dictionaries, functions and file handling.",
    image: "", github: "", demo: "" },
  { title: "To-Do List Application", emoji: "✅", tech: ["JavaScript", "HTML", "CSS"], status: "Sample idea",
    desc: "Add, complete and delete daily tasks, saved in the browser.",
    extra: "Practice: arrays, DOM updates and localStorage.",
    image: "", github: "", demo: "" },
  { title: "Library Management System", emoji: "📚", tech: ["Python", "MySQL"], status: "Sample idea",
    desc: "Manage books, members and issue/return records using a database.",
    extra: "Practice: SQL queries, tables and connecting Python to MySQL.",
    image: "", github: "", demo: "" },
  { title: "Number Guessing Game", emoji: "🎯", tech: ["Python"], status: "Sample idea",
    desc: "The computer picks a number and the player guesses with hints.",
    extra: "Practice: loops, conditions and the random module.",
    image: "", github: "", demo: "" },
  { title: "Tic-Tac-Toe Game", emoji: "❌", tech: ["HTML", "CSS", "JavaScript"], status: "Sample idea",
    desc: "A two-player game with win and draw detection in the browser.",
    extra: "Practice: game logic, arrays and event handling.",
    image: "", github: "", demo: "" }
];

// ---------- CERTIFICATIONS (all SAMPLE placeholders) ----------
// image: "images/cert1.jpg"  link: "https://..." (verification or PDF link)
const CERTIFICATES = [
  { title: "Programming Certificate (sample)", org: "Issuing organisation", date: "Add date", icon: "💻", image: "", link: "" },
  { title: "Python Certification (sample)", org: "Issuing organisation", date: "Add date", icon: "🐍", image: "", link: "" },
  { title: "Web Development Certificate (sample)", org: "Issuing organisation", date: "Add date", icon: "🌐", image: "", link: "" },
  { title: "Database Certification (sample)", org: "Issuing organisation", date: "Add date", icon: "🗄", image: "", link: "" },
  { title: "Technical Workshop Certificate (sample)", org: "Issuing organisation", date: "Add date", icon: "🛠", image: "", link: "" },
  { title: "Online Course Completion (sample)", org: "Issuing organisation", date: "Add date", icon: "🎓", image: "", link: "" }
];

// ---------- ACTIVITIES (timeline, all SAMPLE placeholders) ----------
const ACTIVITIES = [
  { type: "College Workshop", title: "Workshop participation (sample)", date: "Add date",
    desc: "Placeholder: write what you learned in a college workshop." },
  { type: "Technical Seminar", title: "Technical seminar attended (sample)", date: "Add date",
    desc: "Placeholder: mention the topic and the speaker or organisation." },
  { type: "Coding Bootcamp", title: "Coding bootcamp (sample)", date: "Add date",
    desc: "Placeholder: describe the bootcamp and the skills you practised." },
  { type: "Hackathon", title: "Hackathon participation (sample)", date: "Add date",
    desc: "Placeholder: add the hackathon name, your team and what you built." },
  { type: "Tech Fest", title: "Tech fest event (sample)", date: "Add date",
    desc: "Placeholder: mention events you joined during a tech fest." },
  { type: "Volunteering", title: "Volunteering and peer learning (sample)", date: "Add date",
    desc: "Placeholder: describe how you helped in events or taught classmates." }
];


/* =====================================================
   PART 2: HELPERS
   ===================================================== */

// Short names for finding elements
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

// Make text safe before putting it inside HTML
function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Small popup message at the bottom of the screen
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

// localStorage can fail (private mode), so wrap it safely
function saveData(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
}
function loadData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) { return fallback; }
}

// Scroll reveal: adds the class "visible" when an element enters the screen
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    // Skill bars fill up when their card becomes visible
    $$(".bar-fill", entry.target).forEach((bar) => { bar.style.width = bar.dataset.level + "%"; });
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });

function watchReveals(parent = document) {
  $$(".reveal:not(.visible)", parent).forEach((el) => revealObserver.observe(el));
}

// Certificate / proof preview popup
const modal = $("#certModal");
let lastFocused = null;

function openModal({ title, meta, note, image, icon }) {
  lastFocused = document.activeElement;
  $("#modalTitle").textContent = title;
  $("#modalMeta").textContent = meta || "";
  $("#modalNote").textContent = note || "";
  const box = $("#modalImg");
  box.innerHTML = "";
  if (image) {
    const img = document.createElement("img");
    img.src = image;
    img.alt = "Preview of " + title;
    box.appendChild(img);
  } else {
    box.innerHTML = "<div>" + (icon || "📄") + "<br><small class='muted'>Placeholder image</small></div>";
  }
  modal.hidden = false;
  $("#modalClose").focus();
}
function closeModal() {
  modal.hidden = true;
  if (lastFocused) lastFocused.focus();
}


/* =====================================================
   PART 3: RENDERING  (turn the DATA into HTML cards)
   ===================================================== */

// ---------- Skills ----------
const SKILLS_KEY = "portfolioSkills";
let skills = loadData(SKILLS_KEY, null) || JSON.parse(JSON.stringify(DEFAULT_SKILLS));
let editingSkills = false;

function renderSkills() {
  const wrap = $("#skillsContainer");
  const hasSkills = skills.some((g) => g.items.length > 0);
  if (!hasSkills) {
    wrap.innerHTML = '<p class="skills-empty">No skills listed. Use "Edit Skills" to add some.</p>';
    return;
  }

  let html = '<div class="skill-groups' + (editingSkills ? " editing" : "") + '">';
  skills.forEach((group, gi) => {
    if (group.items.length === 0) return; // hide empty categories
    html += '<article class="card glass skill-card reveal"><h3><span>' + group.icon + "</span> " + esc(group.group) + "</h3>";
    group.items.forEach((skill, si) => {
      html +=
        '<div class="skill-row">' +
          '<div class="skill-top"><span>' + esc(skill.name) + "</span>" +
            '<span><span class="skill-level">' + skill.level + "%</span> " +
            '<button class="skill-remove" data-g="' + gi + '" data-s="' + si + '" aria-label="Remove ' + esc(skill.name) + '">✕</button></span></div>' +
          '<div class="bar"><div class="bar-fill" data-level="' + skill.level + '"></div></div>' +
          '<input class="skill-slider" type="range" min="5" max="100" value="' + skill.level + '" data-g="' + gi + '" data-s="' + si + '" aria-label="Level of ' + esc(skill.name) + '" />' +
        "</div>";
    });
    html += "</article>";
  });
  html += "</div>";
  wrap.innerHTML = html;
  watchReveals(wrap);
}

function setupSkillEditor() {
  const container = $("#skillsContainer");
  const editBtn = $("#editSkillsBtn");
  const resetBtn = $("#resetSkillsBtn");
  const form = $("#skillAddForm");
  const hint = $("#skillHint");

  // Fill the category drop-down used by the "add skill" form
  $("#newSkillGroup").innerHTML = DEFAULT_SKILLS.map((g, i) => '<option value="' + i + '">' + esc(g.group) + "</option>").join("");

  // Turn edit mode on/off
  editBtn.addEventListener("click", () => {
    editingSkills = !editingSkills;
    editBtn.textContent = editingSkills ? "✔ Done Editing" : "✎ Edit Skills";
    [resetBtn, form, hint].forEach((el) => el.classList.toggle("hidden", !editingSkills));
    renderSkills();
  });

  // Remove a skill (click the ✕ button)
  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".skill-remove");
    if (!btn) return;
    skills[btn.dataset.g].items.splice(btn.dataset.s, 1);
    saveData(SKILLS_KEY, skills);
    renderSkills();
  });

  // Change a skill level with the slider
  container.addEventListener("input", (e) => {
    if (!e.target.classList.contains("skill-slider")) return;
    const skill = skills[e.target.dataset.g].items[e.target.dataset.s];
    skill.level = Number(e.target.value);
    const row = e.target.closest(".skill-row");
    $(".bar-fill", row).style.width = skill.level + "%";
    $(".skill-level", row).textContent = skill.level + "%";
    saveData(SKILLS_KEY, skills);
  });

  // Add a new skill
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#newSkillName").value.trim();
    const level = Math.min(100, Math.max(5, Number($("#newSkillLevel").value) || 30));
    if (!name) { showToast("Please type a skill name first."); return; }
    skills[$("#newSkillGroup").value].items.push({ name, level });
    saveData(SKILLS_KEY, skills);
    $("#newSkillName").value = "";
    renderSkills();
    showToast(name + " added.");
  });

  // Reset to the original list
  resetBtn.addEventListener("click", () => {
    skills = JSON.parse(JSON.stringify(DEFAULT_SKILLS));
    saveData(SKILLS_KEY, skills);
    renderSkills();
    showToast("Skills reset to default.");
  });
}

// ---------- Achievements ----------
function renderAchievements() {
  // Stats row: how many achievements per the whole list
  const real = ACHIEVEMENTS.filter((a) => !a.sample).length;
  const samples = ACHIEVEMENTS.length - real;
  $("#achStats").innerHTML =
    '<div class="stat"><b>' + real + "</b><span>Real achievements</span></div>" +
    '<div class="stat"><b>' + samples + "</b><span>Sample placeholders</span></div>" +
    '<div class="stat"><b>' + ACHIEVEMENT_CATEGORIES.length + "</b><span>Categories</span></div>";

  // Filter buttons
  const filters = ["All"].concat(ACHIEVEMENT_CATEGORIES);
  $("#achFilters").innerHTML = filters.map((c, i) =>
    '<button class="filter-btn' + (i === 0 ? " active" : "") + '" data-filter="' + esc(c) + '">' + esc(c) + "</button>").join("");

  // Achievement cards
  $("#achGrid").innerHTML = ACHIEVEMENTS.map((a, i) => {
    const proof = a.proof
      ? '<img src="' + esc(a.proof) + '" alt="Proof for ' + esc(a.title) + '" />'
      : "<span>📄 Certificate / proof placeholder<br><small>Click to preview</small></span>";
    return (
      '<article class="card glass ach-card reveal" data-category="' + esc(a.category) + '">' +
        '<button class="ach-proof" data-index="' + i + '" aria-label="Preview proof for ' + esc(a.title) + '">' + proof + "</button>" +
        '<div class="ach-body">' +
          '<div class="ach-meta"><span class="tag">' + esc(a.category) + "</span>" +
            (a.sample ? '<span class="sample-pill">SAMPLE</span>' : "") + "</div>" +
          "<h3>" + esc(a.title) + "</h3>" +
          "<p>" + esc(a.desc) + "</p>" +
          '<span class="ach-date">📅 ' + esc(a.date) + "</span>" +
          (a.link ? '<a class="ach-link" href="' + esc(a.link) + '" target="_blank" rel="noopener noreferrer">View related link →</a>' : "") +
        "</div>" +
      "</article>");
  }).join("");

  // Filtering
  $("#achFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    $$(".filter-btn", $("#achFilters")).forEach((b) => b.classList.toggle("active", b === btn));
    $$(".ach-card").forEach((card) => {
      const show = btn.dataset.filter === "All" || card.dataset.category === btn.dataset.filter;
      card.classList.toggle("hide", !show);
    });
  });

  // Proof preview
  $("#achGrid").addEventListener("click", (e) => {
    const btn = e.target.closest(".ach-proof");
    if (!btn) return;
    const a = ACHIEVEMENTS[btn.dataset.index];
    openModal({
      title: a.title, meta: a.category + " · " + a.date, image: a.proof, icon: "🏆",
      note: a.sample ? "This is a sample placeholder. Add your real proof image in script.js." : ""
    });
  });

  watchReveals($("#achGrid"));
  watchReveals($("#achStats").parentElement);
}

// ---------- Projects ----------
function renderProjects() {
  const grid = $("#projectGrid");
  grid.innerHTML = PROJECTS.map((p, i) => {
    const visual = p.image
      ? '<img src="' + esc(p.image) + '" alt="Screenshot of ' + esc(p.title) + '" />'
      : '<span class="emoji" role="img" aria-label="' + esc(p.title) + ' preview placeholder">' + p.emoji + "</span>";
    return (
      '<article class="card glass project-card reveal" data-index="' + i + '">' +
        '<div class="project-img">' + visual + "</div>" +
        '<div class="project-body">' +
          '<div class="ach-meta"><h3>' + esc(p.title) + '</h3><span class="tag">' + esc(p.status) + "</span></div>" +
          '<p class="project-desc">' + esc(p.desc) + "</p>" +
          '<div class="tech-list">' + p.tech.map((t) => '<span class="tag">' + esc(t) + "</span>").join("") + "</div>" +
          '<p class="project-extra">' + esc(p.extra) + "</p>" +
          '<button class="more-btn" data-action="more" aria-expanded="false">Show details ▾</button>' +
          '<div class="project-actions">' +
            '<a class="btn btn-outline btn-sm" data-action="github" href="' + (p.github ? esc(p.github) : "#") + '"' +
              (p.github ? ' target="_blank" rel="noopener noreferrer"' : "") + ">GitHub</a>" +
            '<a class="btn btn-primary btn-sm" data-action="demo" href="' + (p.demo ? esc(p.demo) : "#") + '"' +
              (p.demo ? ' target="_blank" rel="noopener noreferrer"' : "") + ">Live Demo</a>" +
          "</div>" +
        "</div>" +
      "</article>");
  }).join("");

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (!card) return;
    const p = PROJECTS[card.dataset.index];

    // Expand / collapse details
    const more = e.target.closest('[data-action="more"]');
    if (more) {
      const open = card.classList.toggle("open");
      more.textContent = open ? "Hide details ▴" : "Show details ▾";
      more.setAttribute("aria-expanded", open);
      return;
    }
    // Buttons without a link yet show a friendly message
    const link = e.target.closest('[data-action="github"], [data-action="demo"]');
    if (link && link.getAttribute("href") === "#") {
      e.preventDefault();
      const what = link.dataset.action === "github" ? "GitHub repository" : "live demo";
      showToast("The " + what + " for \"" + p.title + "\" is not added yet.");
    }
  });

  watchReveals(grid);
}

// ---------- Certificates ----------
function renderCertificates() {
  const grid = $("#certGrid");
  grid.innerHTML = CERTIFICATES.map((c, i) => {
    const thumb = c.image
      ? '<img src="' + esc(c.image) + '" alt="' + esc(c.title) + ' certificate" />'
      : '<span role="img" aria-label="Certificate placeholder">' + c.icon + "</span>";
    return (
      '<article class="card glass cert-card reveal">' +
        '<div class="cert-thumb" data-index="' + i + '" tabindex="0" role="button" aria-label="Preview ' + esc(c.title) + '">' + thumb + "</div>" +
        "<h3>" + esc(c.title) + "</h3>" +
        '<p class="org">' + esc(c.org) + "</p>" +
        '<p class="org">📅 ' + esc(c.date) + "</p>" +
        '<button class="btn btn-outline btn-sm" data-index="' + i + '">View Certificate</button>' +
      "</article>");
  }).join("");

  function preview(index) {
    const c = CERTIFICATES[index];
    openModal({
      title: c.title, meta: c.org + " · " + c.date, image: c.image, icon: c.icon,
      note: c.image ? "" : "Sample placeholder. Add your certificate image in script.js."
    });
  }
  grid.addEventListener("click", (e) => {
    const target = e.target.closest("[data-index]");
    if (target) preview(target.dataset.index);
  });
  grid.addEventListener("keydown", (e) => {
    const thumb = e.target.closest(".cert-thumb");
    if (thumb && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); preview(thumb.dataset.index); }
  });
  watchReveals(grid);
}

// ---------- Activities timeline ----------
function renderActivities() {
  const box = $("#activityTimeline");
  box.innerHTML = ACTIVITIES.map((a) =>
    '<div class="timeline-item reveal"><span class="timeline-dot"></span>' +
      '<div class="timeline-card glass">' +
        '<div class="timeline-top"><span class="tag">' + esc(a.type) + '</span><span class="ach-date">📅 ' + esc(a.date) + "</span></div>" +
        "<h4>" + esc(a.title) + "</h4>" +
        '<p class="muted">' + esc(a.desc) + "</p>" +
      "</div></div>").join("");
  watchReveals(box);
}


/* =====================================================
   PART 4: FEATURES
   ===================================================== */

// ---------- Navbar: hamburger menu ----------
function setupNavbar() {
  const hamburger = $("#hamburger");
  const links = $("#navLinks");

  function closeMenu() {
    links.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }
  hamburger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", open);
  });
  // Close the menu after choosing a link, or pressing Escape
  $$(".nav-link").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
}

// ---------- Scroll effects: navbar shadow, progress bar, active link, back-to-top ----------
function setupScrollEffects() {
  const navbar = $("#navbar");
  const progress = $("#scrollProgress");
  const backTop = $("#backTop");
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-link");

  function onScroll() {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    navbar.classList.toggle("scrolled", scrollTop > 20);
    progress.style.width = (maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0) + "%";
    backTop.classList.toggle("show", scrollTop > 500);

    // Active link: the last section whose top is above the middle of the screen
    let current = sections[0].id;
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= window.innerHeight * 0.4) current = s.id; });
    // At the very bottom of the page, force the last section (Contact)
    if (maxScroll > 0 && scrollTop >= maxScroll - 4) current = sections[sections.length - 1].id;
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// ---------- Hero: typing animation ----------
function setupTyping() {
  const target = $("#typedText");
  let line = 0, char = 0, deleting = false;

  function tick() {
    const text = TYPING_LINES[line];
    char += deleting ? -1 : 1;
    target.textContent = text.slice(0, char);

    let delay = deleting ? 45 : 90;
    if (!deleting && char === text.length) { deleting = true; delay = 1500; }          // pause at the end
    else if (deleting && char === 0) { deleting = false; line = (line + 1) % TYPING_LINES.length; delay = 400; }
    setTimeout(tick, delay);
  }
  // With reduced motion, just show the first line without animating
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.textContent = TYPING_LINES[0];
  } else {
    tick();
  }
}

// ---------- Hero: floating programming symbols + profile photo ----------
function setupHero() {
  const bg = $("#heroBg");
  const symbols = ["{ }", "</>", "01", "()", "#", "&&", "=>", "[ ]", ";", "if", "int", "py"];
  for (let i = 0; i < 16; i++) {
    const s = document.createElement("span");
    s.className = "float-symbol";
    s.textContent = symbols[i % symbols.length];
    s.style.left = Math.random() * 96 + "%";
    s.style.fontSize = 14 + Math.random() * 22 + "px";
    s.style.animationDuration = 9 + Math.random() * 12 + "s";
    s.style.animationDelay = Math.random() * -18 + "s";
    bg.appendChild(s);
  }

  if (PROFILE_PHOTO) {
    const img = document.createElement("img");
    img.src = PROFILE_PHOTO;
    img.alt = "Profile photo of Vishnu BM";
    img.addEventListener("load", () => { $("#photoFrame").replaceChildren(img); });
    // If the path is wrong, the VB initials stay visible.
  }
}

// ---------- Dark / light mode ----------
function setupTheme() {
  const root = document.documentElement;
  const icon = $("#themeIcon");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    icon.textContent = theme === "dark" ? "☀" : "☾";
    $("#themeToggle").setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
  applyTheme(loadData("portfolioTheme", "dark"));
  $("#themeToggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    saveData("portfolioTheme", next);
  });
}

// ---------- Modal events ----------
function setupModal() {
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); }); // click outside
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
}

// ---------- Contact form validation ----------
function setupContactForm() {
  const form = $("#contactForm");
  const fields = [
    { id: "cName", err: "errName", check: (v) => v.length >= 2 ? "" : "Please enter your name (at least 2 characters)." },
    { id: "cEmail", err: "errEmail", check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Please enter a valid email address." },
    { id: "cSubject", err: "errSubject", check: (v) => v.length >= 3 ? "" : "Please enter a subject (at least 3 characters)." },
    { id: "cMessage", err: "errMessage", check: (v) => v.length >= 10 ? "" : "Your message should be at least 10 characters." }
  ];

  // Check one field, show/hide its error message. Returns true if valid.
  function validateField(f) {
    const input = $("#" + f.id);
    const message = f.check(input.value.trim());
    $("#" + f.err).textContent = message;
    input.closest(".field").classList.toggle("invalid", message !== "");
    input.setAttribute("aria-invalid", message !== "");
    return message === "";
  }

  // Re-check a field while typing, once it has shown an error
  fields.forEach((f) => $("#" + f.id).addEventListener("input", () => {
    if ($("#" + f.id).closest(".field").classList.contains("invalid")) validateField(f);
  }));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const results = fields.map(validateField);   // check every field
    if (results.includes(false)) {
      showToast("Please fix the highlighted fields.");
      $(".invalid input, .invalid textarea", form).focus();
      return;
    }
    // There is no server, so open the visitor's email app with the message filled in.
    const subject = encodeURIComponent($("#cSubject").value.trim());
    const body = encodeURIComponent(
      "Hi Vishnu,\n\n" + $("#cMessage").value.trim() + "\n\nFrom: " + $("#cName").value.trim() + " (" + $("#cEmail").value.trim() + ")");
    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
    showToast("Validated! Your email app should open now.");
    form.reset();
  });
}

// ---------- Footer year + email link ----------
function setupMisc() {
  $("#year").textContent = new Date().getFullYear();
  const email = $("#emailLink");
  email.href = "mailto:" + CONTACT_EMAIL;
  email.textContent = CONTACT_EMAIL;
}



// ---------- Full-screen glass that cracks & shatters naturally as you scroll ----------
// How it works:
//  1. At the top of the page, a clean, reflective glass pane sits over the hero (no fake grid lines).
//  2. As you scroll down, radial + concentric spiderweb cracks spread outward from the impact point
//     along the exact shard boundaries. Scroll gently and you watch the cracks grow with your scroll;
//     scroll further (or flick with a mouse wheel) and the pane hits critical stress and shatters.
//  3. Each shard tumbles in 3D with gravity, air drag, specular light glints, and micro-splinters.
//  4. Scrolling back to the very top smoothly fades the glass back in (using Motion).
function setupGlassWall() {
  const wall = $("#glassWall");
  const canvas = $("#glassCanvas");
  const hint = $("#glassHint");
  const ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;

  // Skip the effect for people who prefer reduced motion
  if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (wall) wall.classList.add("gone");
    return;
  }

  let state = "intact"; // "intact" -> "cracking" -> "shattering" -> "broken"
  let W = 0, H = 0, dpr = 1;
  let pointerMoved = false;
  let pointerNorm = { x: 0.52, y: 0.44 };
  let impact = { x: window.innerWidth * 0.52, y: window.innerHeight * 0.44 };

  let crackTarget = 0;
  let crackProgress = 0;
  let fracture = null;
  let rafId = 0;
  let lastTime = 0;
  let shatterElapsed = 0;

  function getBreakThreshold() {
    return Math.min(115, Math.max(70, window.innerHeight * 0.13));
  }

  // Use Motion (Framer Motion's engine) for smooth opacity transitions when restoring the glass
  function fade(node, from, to, duration) {
    if (window.Motion && Motion.animate) {
      return Motion.animate(0, 1, {
        duration,
        ease: "easeOut",
        onUpdate: (t) => { node.style.opacity = from + (to - from) * t; }
      });
    }
    node.style.opacity = to;
    return null;
  }

  function isLightTheme() {
    return document.documentElement.getAttribute("data-theme") === "light";
  }

  function resizeCanvas() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!pointerMoved) {
      impact = { x: W * 0.52, y: H * 0.44 };
    }
  }

  function polygonCentroid(poly) {
    let area = 0, cx = 0, cy = 0;
    for (let i = 0; i < poly.length; i++) {
      const [x0, y0] = poly[i];
      const [x1, y1] = poly[(i + 1) % poly.length];
      const cross = x0 * y1 - x1 * y0;
      area += cross;
      cx += (x0 + x1) * cross;
      cy += (y0 + y1) * cross;
    }
    area *= 0.5;
    if (Math.abs(area) < 1e-3) {
      const sx = poly.reduce((s, p) => s + p[0], 0);
      const sy = poly.reduce((s, p) => s + p[1], 0);
      return [sx / poly.length, sy / poly.length];
    }
    return [cx / (6 * area), cy / (6 * area)];
  }

  // Build a realistic radial + concentric spiderweb fracture mesh centered at (ix, iy).
  // Every shard's boundary is part of the crack network, so cracks and shards match 1:1.
  function buildFracture(ix, iy) {
    const maxR = Math.hypot(Math.max(ix, W - ix), Math.max(iy, H - iy)) * 1.18;
    const numRays = 16;

    // Generate organic, unevenly spaced radial angles
    const rayAngles = [];
    const baseStep = (Math.PI * 2) / numRays;
    const rotOffset = Math.random() * Math.PI * 2;
    for (let i = 0; i < numRays; i++) {
      rayAngles.push(rotOffset + i * baseStep + (Math.random() - 0.5) * baseStep * 0.52);
    }
    rayAngles.sort((a, b) => a - b);

    // Concentric ring radii: tight near impact (tiny splinters), wider toward edges
    const ringRadii = [0];
    let r = 20 + Math.random() * 10;
    while (r < maxR) {
      ringRadii.push(r);
      r += 24 + r * 0.36 + Math.random() * 18;
    }
    ringRadii.push(maxR);

    // Perturbed vertices for each ring & ray
    const rings = ringRadii.map((rad, k) => {
      if (k === 0) return Array.from({ length: numRays }, () => [ix, iy]);
      return rayAngles.map((ang) => {
        const rJit = rad * (0.85 + Math.random() * 0.3);
        const aJit = ang + (Math.random() - 0.5) * 0.14;
        return [ix + Math.cos(aJit) * rJit, iy + Math.sin(aJit) * rJit];
      });
    });

    const rawPolys = [];
    const edgeMap = new Map();
    const reach = Math.hypot(W, H) * 0.82;

    function addCrackEdge(p1, p2, hairline) {
      const k1 = Math.round(p1[0]) + "," + Math.round(p1[1]);
      const k2 = Math.round(p2[0]) + "," + Math.round(p2[1]);
      if (k1 === k2) return null;
      const key = k1 < k2 ? k1 + "|" + k2 : k2 + "|" + k1;
      if (edgeMap.has(key)) return null;

      const d1 = Math.hypot(p1[0] - ix, p1[1] - iy);
      const d2 = Math.hypot(p2[0] - ix, p2[1] - iy);
      const from = d1 <= d2 ? p1 : p2;
      const to = d1 <= d2 ? p2 : p1;
      const minD = Math.min(d1, d2);
      const seg = {
        from,
        to,
        startAt: Math.min(0.86, (minD / reach) * 0.78 + Math.random() * 0.05),
        span: 0.13 + Math.random() * 0.09,
        hairline: Boolean(hairline)
      };
      edgeMap.set(key, seg);
      return seg;
    }

    function polyVisible(poly) {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (let i = 0; i < poly.length; i++) {
        const [x, y] = poly[i];
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
      return maxX >= -30 && minX <= W + 30 && maxY >= -30 && minY <= H + 30;
    }

    // Innermost wedge splinters around impact
    for (let i = 0; i < numRays; i++) {
      const next = (i + 1) % numRays;
      const tri = [[ix, iy], rings[1][i], rings[1][next]];
      if (polyVisible(tri)) rawPolys.push(tri);
    }

    // Outer rings: mix of irregular quads and diagonally split sharp triangles
    for (let k = 1; k < rings.length - 1; k++) {
      for (let i = 0; i < numRays; i++) {
        const next = (i + 1) % numRays;
        const a = rings[k][i];
        const b = rings[k][next];
        const c = rings[k + 1][next];
        const d = rings[k + 1][i];

        if (k >= 2 && Math.random() < 0.62) {
          const splitAC = Math.random() < 0.5;
          const p1 = splitAC ? [a, b, c] : [a, b, d];
          const p2 = splitAC ? [a, c, d] : [b, c, d];
          if (polyVisible(p1)) rawPolys.push(p1);
          if (polyVisible(p2)) rawPolys.push(p2);
        } else {
          const quad = [a, b, c, d];
          if (polyVisible(quad)) rawPolys.push(quad);
        }
      }
    }

    // Convert polygons into physics-ready shards + collect exact boundary cracks
    const crackLines = [];
    const shards = rawPolys.map((poly) => {
      for (let i = 0; i < poly.length; i++) {
        const seg = addCrackEdge(poly[i], poly[(i + 1) % poly.length], false);
        if (seg) crackLines.push(seg);
      }

      const [cx, cy] = polygonCentroid(poly);
      const localPts = poly.map(([x, y]) => [x - cx, y - cy]);
      const dx = cx - ix, dy = cy - iy;
      const dist = Math.hypot(dx, dy) || 1;
      const normDist = Math.min(1, dist / maxR);
      const near = Math.pow(1 - normDist, 1.35);
      const impulse = 95 + near * 340 + Math.random() * 100;
      const spinScale = 0.6 + near * 1.15;

      return {
        pts: localPts,
        x: cx,
        y: cy,
        vx: (dx / dist) * impulse + (Math.random() - 0.5) * 130,
        vy: (dy / dist) * impulse * 0.5 - (45 + near * 135) + (Math.random() - 0.5) * 85,
        gravity: 1750 + Math.random() * 480,
        rx: 0,
        ry: 0,
        rz: 0,
        vrx: (Math.random() - 0.5) * 7.2 * spinScale,
        vry: (Math.random() - 0.5) * 7.2 * spinScale,
        vrz: (Math.random() - 0.5) * 5.2 * spinScale,
        releaseDelay: normDist * 0.14 + Math.random() * 0.035,
        tintOffset: (Math.random() - 0.5) * 0.03,
        angleOffset: Math.random() * Math.PI * 2,
        tremorPhase: Math.random() * Math.PI * 2,
        alpha: 1
      };
    });

    // Short secondary stress hairline forks near impact for extra realism
    for (let k = 1; k < Math.min(4, rings.length - 1); k++) {
      for (let i = 0; i < numRays; i++) {
        if (Math.random() > 0.45) continue;
        const p = rings[k][i];
        const ang = Math.atan2(p[1] - iy, p[0] - ix) + (Math.random() - 0.5) * 1.1;
        const len = 14 + Math.random() * 28;
        const end = [p[0] + Math.cos(ang) * len, p[1] + Math.sin(ang) * len];
        const seg = addCrackEdge(p, end, true);
        if (seg) crackLines.push(seg);
      }
    }

    // Tiny micro-splinters & glass dust that burst from the impact zone
    const splinters = [];
    for (let i = 0; i < 55; i++) {
      const ang = Math.random() * Math.PI * 2;
      const startR = Math.random() * 85;
      const speed = 130 + Math.random() * 420;
      splinters.push({
        x: ix + Math.cos(ang) * startR,
        y: iy + Math.sin(ang) * startR,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed * 0.65 - (60 + Math.random() * 140),
        gravity: 1400 + Math.random() * 500,
        size: 1.5 + Math.random() * 3.8,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 18,
        life: 0.55 + Math.random() * 0.55,
        age: 0
      });
    }

    return { shards, crackLines, splinters, maxR };
  }

  // Draw unbroken pane + subtle cursor-reactive light sheen + progressive cracks
  function drawIntactOrCracking() {
    ctx.clearRect(0, 0, W, H);
    const light = isLightTheme();

    // Very subtle tempered-glass tint
    ctx.fillStyle = light ? "rgba(0, 80, 50, 0.028)" : "rgba(210, 255, 238, 0.03)";
    ctx.fillRect(0, 0, W, H);

    // Diagonal specular glass sheen that shifts subtly with the pointer
    const shift = (pointerNorm.x - 0.5) * W * 0.28;
    const sheen = ctx.createLinearGradient(shift, 0, W + shift, H);
    if (light) {
      sheen.addColorStop(0.0, "rgba(255, 255, 255, 0)");
      sheen.addColorStop(0.28, "rgba(255, 255, 255, 0.16)");
      sheen.addColorStop(0.48, "rgba(0, 194, 122, 0.03)");
      sheen.addColorStop(0.72, "rgba(255, 255, 255, 0.12)");
      sheen.addColorStop(1.0, "rgba(255, 255, 255, 0)");
    } else {
      sheen.addColorStop(0.0, "rgba(255, 255, 255, 0)");
      sheen.addColorStop(0.26, "rgba(255, 255, 255, 0.075)");
      sheen.addColorStop(0.48, "rgba(61, 255, 168, 0.02)");
      sheen.addColorStop(0.72, "rgba(255, 255, 255, 0.06)");
      sheen.addColorStop(1.0, "rgba(255, 255, 255, 0)");
    }
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, W, H);

    // Subtle outer glass bevel border
    ctx.strokeStyle = light ? "rgba(0, 90, 55, 0.14)" : "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, W - 1, H - 1);

    if (!fracture || crackProgress <= 0.002) return;

    // Subtle stress tremor right before shattering
    const tremor = crackProgress > 0.65 ? (crackProgress - 0.65) * 2.2 : 0;
    const tx = tremor ? (Math.random() - 0.5) * tremor : 0;
    const ty = tremor ? (Math.random() - 0.5) * tremor : 0;

    ctx.save();
    ctx.translate(tx, ty);

    // Soft impact stress halo
    const halo = ctx.createRadialGradient(impact.x, impact.y, 0, impact.x, impact.y, 90 * crackProgress + 20);
    halo.addColorStop(0, light ? "rgba(0, 140, 86, 0.14)" : "rgba(220, 255, 240, 0.18)");
    halo.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(impact.x, impact.y, 90 * crackProgress + 20, 0, Math.PI * 2);
    ctx.fill();

    // Pass 1: refraction edge glow along active crack lines
    ctx.lineCap = "round";
    ctx.strokeStyle = light ? "rgba(0, 75, 48, 0.42)" : "rgba(61, 255, 168, 0.42)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i < fracture.crackLines.length; i++) {
      const seg = fracture.crackLines[i];
      if (crackProgress <= seg.startAt) continue;
      const t = Math.min(1, (crackProgress - seg.startAt) / seg.span);
      const ex = seg.from[0] + (seg.to[0] - seg.from[0]) * t;
      const ey = seg.from[1] + (seg.to[1] - seg.from[1]) * t;
      ctx.moveTo(seg.from[0], seg.from[1]);
      ctx.lineTo(ex, ey);
    }
    ctx.stroke();

    // Pass 2: crisp bright crack core
    ctx.strokeStyle = light ? "rgba(255, 255, 255, 0.92)" : "rgba(255, 255, 255, 0.88)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let i = 0; i < fracture.crackLines.length; i++) {
      const seg = fracture.crackLines[i];
      if (crackProgress <= seg.startAt) continue;
      const t = Math.min(1, (crackProgress - seg.startAt) / seg.span);
      const ex = seg.from[0] + (seg.to[0] - seg.from[0]) * t;
      const ey = seg.from[1] + (seg.to[1] - seg.from[1]) * t;
      ctx.moveTo(seg.from[0], seg.from[1]);
      ctx.lineTo(ex, ey);
    }
    ctx.stroke();

    ctx.restore();
  }

  // Draw 3D-tumbling shards with gravity, drag, specular glints, and micro-splinters
  function updateAndDrawShatter(dt) {
    ctx.clearRect(0, 0, W, H);
    const light = isLightTheme();
    shatterElapsed += dt;
    let anyVisible = false;

    for (let i = 0; i < fracture.shards.length; i++) {
      const s = fracture.shards[i];
      const released = shatterElapsed >= s.releaseDelay;

      if (released) {
        s.vx *= Math.pow(0.97, dt * 60);
        s.vy += s.gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rx += s.vrx * dt;
        s.ry += s.vry * dt;
        s.rz += s.vrz * dt;
      }

      if (shatterElapsed > 1.25) {
        s.alpha = Math.max(0, 1 - (shatterElapsed - 1.25) / 0.55);
      }

      if (s.alpha <= 0.01 || s.y > H + 180 || s.x < -220 || s.x > W + 220) continue;
      anyVisible = true;

      // Subtle vibration just before the shockwave releases outer shards
      const jx = !released ? Math.sin(shatterElapsed * 90 + s.tremorPhase) * 1.1 : 0;
      const jy = !released ? Math.cos(shatterElapsed * 85 + s.tremorPhase) * 1.1 : 0;

      const cosZ = Math.cos(s.rz), sinZ = Math.sin(s.rz);
      const tiltX = Math.cos(s.rx);
      const tiltY = Math.cos(s.ry);

      // Sharp specular glint when a shard's tilted face catches the light
      const glint = released
        ? Math.pow(Math.abs(Math.sin(s.rx * 1.35 + s.ry * 0.95 + s.angleOffset)), 5)
        : 0.08;

      ctx.beginPath();
      for (let j = 0; j < s.pts.length; j++) {
        const [lx, ly] = s.pts[j];
        const rx = (lx * cosZ - ly * sinZ) * tiltY;
        const ry = (lx * sinZ + ly * cosZ) * tiltX;
        const px = s.x + jx + rx;
        const py = s.y + jy + ry;
        if (j === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      if (light) {
        const fillA = Math.min(0.45, (0.065 + s.tintOffset + glint * 0.32) * s.alpha);
        const edgeA = Math.min(0.85, (0.28 + glint * 0.45) * s.alpha);
        ctx.fillStyle = glint > 0.35
          ? "rgba(255, 255, 255, " + fillA.toFixed(3) + ")"
          : "rgba(0, 110, 70, " + fillA.toFixed(3) + ")";
        ctx.fill();
        ctx.strokeStyle = "rgba(0, 70, 45, " + edgeA.toFixed(3) + ")";
        ctx.lineWidth = 1.1;
        ctx.stroke();
      } else {
        const fillA = Math.min(0.38, (0.055 + s.tintOffset + glint * 0.28) * s.alpha);
        const edgeA = Math.min(0.92, (0.34 + glint * 0.5) * s.alpha);
        ctx.fillStyle = "rgba(220, 255, 242, " + fillA.toFixed(3) + ")";
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, " + edgeA.toFixed(3) + ")";
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }
    }

    // Update & draw micro-splinters
    for (let i = 0; i < fracture.splinters.length; i++) {
      const p = fracture.splinters[i];
      p.age += dt;
      if (p.age >= p.life) continue;
      anyVisible = true;

      p.vx *= Math.pow(0.96, dt * 60);
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;

      const alpha = (1 - p.age / p.life) * 0.9;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = light
        ? "rgba(0, 120, 75, " + (alpha * 0.75).toFixed(3) + ")"
        : "rgba(240, 255, 248, " + alpha.toFixed(3) + ")";
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.lineTo(p.size * 0.7, p.size * 0.8);
      ctx.lineTo(-p.size * 0.7, p.size * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    if (!anyVisible) {
      stopLoop();
      ctx.clearRect(0, 0, W, H);
      wall.classList.add("gone");
      state = "broken";
      fracture = null;
      if (window.scrollY <= 2) restore();
    }
  }

  function step(now) {
    const dt = Math.min(0.035, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    if (state === "cracking") {
      if (crackTarget >= 1) {
        // Fast scroll/wheel tick: let the spiderweb race outward (~170ms) before bursting
        crackProgress = Math.min(1, crackProgress + dt * 5.8);
      } else {
        crackProgress += (crackTarget - crackProgress) * Math.min(1, dt * 14);
      }
      drawIntactOrCracking();

      if (crackTarget >= 1 && crackProgress >= 0.99) {
        state = "shattering";
        shatterElapsed = 0;
      } else if (crackTarget === 0 && crackProgress <= 0.005) {
        crackProgress = 0;
        state = "intact";
        fracture = null;
        hint.classList.remove("hidden-hint");
        drawIntactOrCracking();
        stopLoop();
        return;
      }
    } else if (state === "shattering") {
      updateAndDrawShatter(dt);
      if (state !== "shattering") return;
    } else {
      stopLoop();
      return;
    }

    rafId = requestAnimationFrame(step);
  }

  function startLoop() {
    if (rafId) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(step);
  }

  function stopLoop() {
    if (!rafId) return;
    cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function restore() {
    if (state !== "broken") return;
    stopLoop();
    crackTarget = 0;
    crackProgress = 0;
    fracture = null;
    state = "intact";
    wall.classList.remove("gone");
    hint.classList.remove("hidden-hint");
    drawIntactOrCracking();
    fade(wall, 0, 1, 0.65);
  }

  // Remember pointer position for both the subtle light sheen and the impact origin
  window.addEventListener("pointermove", (e) => {
    pointerMoved = true;
    pointerNorm = { x: e.clientX / (W || 1), y: e.clientY / (H || 1) };
    if (state === "intact") {
      impact = { x: e.clientX, y: e.clientY };
      drawIntactOrCracking();
    }
  }, { passive: true });

  window.addEventListener("pointerdown", (e) => {
    pointerMoved = true;
    pointerNorm = { x: e.clientX / (W || 1), y: e.clientY / (H || 1) };
    if (state === "intact") {
      impact = { x: e.clientX, y: e.clientY };
      drawIntactOrCracking();
    }
  }, { passive: true });

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const threshold = getBreakThreshold();

    if (state === "intact" || state === "cracking") {
      if (y <= 3) {
        crackTarget = 0;
        if (state === "cracking") startLoop();
      } else {
        if (state === "intact") {
          state = "cracking";
          fracture = buildFracture(impact.x, impact.y);
          hint.classList.add("hidden-hint");
        }
        crackTarget = Math.min(1, (y - 3) / threshold);
        startLoop();
      }
    } else if (state === "broken" && y <= 2) {
      restore();
    }
  }, { passive: true });

  window.addEventListener("resize", () => {
    resizeCanvas();
    if (state === "intact") {
      drawIntactOrCracking();
    } else if (state === "cracking") {
      fracture = buildFracture(impact.x, impact.y);
      drawIntactOrCracking();
    }
  });

  // Update glass colors immediately if dark/light theme is toggled while intact
  $("#themeToggle").addEventListener("click", () => {
    requestAnimationFrame(() => {
      if (state === "intact" || state === "cracking") drawIntactOrCracking();
    });
  });

  resizeCanvas();
  if (window.scrollY > getBreakThreshold()) {
    state = "broken";
    wall.classList.add("gone");
    hint.classList.add("hidden-hint");
  } else {
    drawIntactOrCracking();
  }
}


/* =====================================================
   START EVERYTHING when the page has loaded
   ===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  setupSkillEditor();
  renderAchievements();
  renderProjects();
  renderCertificates();
  renderActivities();

  setupNavbar();
  setupScrollEffects();
  setupTyping();
  setupHero();
  setupTheme();
  setupModal();
  setupContactForm();
  setupMisc();
  setupGlassWall();

  watchReveals();   // reveal all static sections (About, Education, Contact...)
});
