VISHNU BM - BCA PORTFOLIO WEBSITE
==================================

1. FOLDER STRUCTURE
-------------------
portfolio/
  index.html        <- page structure
  css/style.css     <- all styling and animations
  js/script.js      <- all interactivity + YOUR DATA (top of file)
  js/motion.js      <- Motion animation library (Framer Motion's engine, no React). Do not edit.
  README.txt        <- this file

Optional folders you can add yourself:
  images/           <- profile photo, certificate images, project screenshots
  resume.pdf        <- your resume (next to index.html)

2. HOW TO RUN
-------------
Unzip the folder, then double-click index.html. It opens in your browser.
No installation or internet connection is needed.
(Optional: in VS Code, install "Live Server", right-click index.html -> Open with Live Server.)

3. HOW TO CUSTOMISE
-------------------
Open js/script.js. The top part (PART 1: DATA) holds almost everything you edit.

a) Profile photo
   Create an "images" folder, add your photo, then set:
   const PROFILE_PHOTO = "images/vishnu.jpg";

b) Email
   Change CONTACT_EMAIL in script.js. (The contact form has no server; after
   validation it opens the visitor's email app with the message filled in.)

c) Resume
   Save your resume as resume.pdf in the same folder as index.html.
   The "Download Resume" button will then work.

d) About / Education / Location
   Open index.html and search for "EDIT:" - replace those texts.

e) Skills
   Edit DEFAULT_SKILLS in script.js (name + level 0-100), or use the
   "Edit Skills" button on the website to remove, add or re-level skills
   (saved in that browser only).
   NOTE: levels are honest beginner estimates - change them to match you.

f) Achievements  (ACHIEVEMENTS list)
   Replace each sample entry with a REAL one:
     { category: "Programming", title: "...", sample: false,
       desc: "...", date: "March 2027",
       proof: "images/certificate1.jpg", link: "https://..." }
   - Set sample: false so the SAMPLE badge disappears.
   - Delete entries you don't need; copy one to add more.
   - Categories allowed: Academic, Programming, Project, Technical Event,
     Learning, Leadership.
   - The only non-sample entry provided is the portfolio website itself.
     Remove it if you prefer.

g) Projects  (PROJECTS list)
   Update title, desc, tech, github and demo links, image, and status
   ("Completed", "In progress", "Sample idea"). Empty links show a friendly
   "not added yet" message instead of a broken page.

h) Certifications  (CERTIFICATES list)
   Fill title, org, date, image and link. Clicking the thumbnail or the
   "View Certificate" button opens a preview popup.

i) Activities timeline  (ACTIVITIES list)
   Replace sample entries with real workshops, seminars, hackathons, etc.

j) Colours (neon green theme)
   Open css/style.css - all colours are in the :root block at the top.

IMPORTANT: Everything labelled "sample" is a placeholder, not a real achievement.
Replace or delete it before sharing your portfolio.

4. SHATTERING GLASS EFFECT
--------------------------
A transparent glass pane covers the whole screen when the page opens. As you
scroll down, radial spiderweb cracks spread from your pointer position along
the exact shard boundaries until the pane reaches critical stress and shatters
into 3D-tumbling shards with gravity and micro-splinters. Scroll back to the
very top and the glass re-forms so it can break again. It is built in
setupGlassWall() in js/script.js:
  - numRays      = number of radial fracture rays (more = finer shards)
  - To remove the effect: delete the .glass-wall <div> in index.html and the
    setupGlassWall() line at the bottom of script.js.
It is skipped automatically for visitors who prefer reduced motion.
Note: this uses Motion (motion.dev), the vanilla-JS version of Framer Motion,
because the React version of Framer Motion needs React. It is saved locally in
js/motion.js, so no internet is needed.

5. FEATURES
-----------
Responsive hamburger menu, smooth scrolling, scroll progress bar, active nav
highlighting, typing animation, floating code symbols, scroll-reveal animations,
dark/light mode (remembered), achievement category filter, editable skills,
interactive project cards, certificate preview popup, contact form validation,
back-to-top button.
