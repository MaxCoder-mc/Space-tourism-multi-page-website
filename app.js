/* -------------------------------------------------------
   MOBILE NAVIGATION
------------------------------------------------------- */

const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");
const hamburger = document.getElementById("hamburger");

if (menuBtn && navMenu && hamburger) {
  menuBtn.addEventListener("click", () => {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", (!isOpen).toString());

    // toggle menu visibility
    navMenu.classList.toggle("translate-x-0");
    navMenu.classList.toggle("translate-x-full");

    // swap icons
    hamburger.src = isOpen
      ? "./assets/shared/icon-hamburger.svg"
      : "./assets/shared/icon-close.svg";
  });
}

/* -------------------------------------------------------
   UTILITIES
------------------------------------------------------- */

// Fetch JSON data once and cache it
let dataCache = null;
async function loadData() {
  if (!dataCache) {
    const res = await fetch("./data.json");
    if (!res.ok) throw new Error("Failed to load data.json: " + res.status);
    dataCache = await res.json();
  }
  return dataCache;
}

// Add fade-out → update → fade-in animation
function fadeSwap(elements, updateFn, duration = 400) {
  const els = elements.filter(Boolean);
  els.forEach((el) => el.classList.remove("show"));

  setTimeout(() => {
    updateFn();
    els.forEach((el) => el.classList.add("show"));
  }, duration);
}

// Updates selected state for nav-like buttons
function updateButtonState(buttons, index, attrName = "aria-current") {
  buttons.forEach((btn, i) => {
    const active = i === index;
    btn.setAttribute(attrName, active.toString());
  });
}

/* -------------------------------------------------------
   AUTO ROTATION ENGINE
------------------------------------------------------- */

function createAutoRotator(updateFn, totalItems, delay = 8000) {
  let index = 0;
  let timer = null;

  function next() {
    index = (index + 1) % totalItems;
    updateFn(index);
  }

  function start() {
    stop();
    timer = setInterval(next, delay);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function reset() {
    stop();
    start();
  }

  return {
    start,
    stop,
    reset,
    getIndex: () => index,
    setIndex: (i) => {
      index = i % totalItems;
      if (index < 0) index += totalItems;
    },
  };
}

/* -------------------------------------------------------
   DESTINATION PAGE
------------------------------------------------------- */
async function initDestination() {
  const data = await loadData().catch((e) => {
    console.error(e);
    return null;
  });
  if (!data) return;

  const destinations = data.destinations || [];
  if (!destinations.length) return;

  const buttons = [...document.querySelectorAll("[data-dest-btn]")];
  const nameEl = document.querySelector("[data-dest-name]");
  const descEl = document.querySelector("[data-dest-desc]");
  const distanceEl = document.querySelector("[data-dest-distance]");
  const timeEl = document.querySelector("[data-dest-time]");
  const imgEl = document.querySelector("[data-dest-img]");
  const imgElWebp = document.querySelector("[data-dest-webp]");

  if (
    !buttons.length ||
    !nameEl ||
    !descEl ||
    !distanceEl ||
    !timeEl ||
    !imgEl
  ) {
    console.warn(
      "initDestination: missing DOM elements, skipping initialization."
    );
    return;
  }

  const fadeEls = [nameEl, descEl, distanceEl, timeEl, imgEl];

  // update function (single source of truth)
  function updateDestination(index) {
    const d = destinations[index];
    if (!d) return;
    nameEl.textContent = d.name;
    descEl.textContent = d.description;
    distanceEl.textContent = d.distance;
    timeEl.textContent = d.travel;
    imgEl.src = d.images.png;
    if (imgElWebp) imgElWebp.srcset = d.images.webp;
    imgEl.alt = d.name;
  }

  // Rotator
  const rotator = createAutoRotator(
    (i) => {
      updateButtonState(buttons, i);
      fadeSwap(fadeEls, () => updateDestination(i));
    },
    destinations.length,
    8000
  );

  // Click handlers
  buttons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      rotator.setIndex(index);
      rotator.reset();
      updateButtonState(buttons, index);
      fadeSwap(fadeEls, () => updateDestination(index));
    });
  });

  // initial render: show first item immediately (no click required)
  updateButtonState(buttons, 0);
  updateDestination(0);
  fadeEls.forEach((el) => el.classList.add("show"));
  rotator.start();
}

/* -------------------------------------------------------
   CREW PAGE
------------------------------------------------------- */
async function initCrew() {
  const data = await loadData().catch((e) => {
    console.error(e);
    return null;
  });
  if (!data) return;

  const crew = data.crew || [];
  if (!crew.length) return;

  const buttons = [...document.querySelectorAll("[data-crew-btn]")];
  const roleEl = document.querySelector("[data-crew-role]");
  const nameEl = document.querySelector("[data-crew-name]");
  const bioEl = document.querySelector("[data-crew-bio]");
  const imgEl = document.querySelector("[data-crew-img]");
  const imgSrcEl = document.querySelector("[data-crew-img-webp]");

  if (!buttons.length || !roleEl || !nameEl || !bioEl || !imgEl) {
    console.warn("initCrew: missing DOM elements, skipping initialization.");
    return;
  }

  const fadeEls = [roleEl, nameEl, bioEl, imgEl];

  // update function
  function updateCrew(index) {
    const m = crew[index];
    if (!m) return;
    roleEl.textContent = m.role;
    nameEl.textContent = m.name;
    bioEl.textContent = m.bio;
    if (imgSrcEl) imgSrcEl.srcset = m.images.webp;
    imgEl.src = m.images.png;
    imgEl.alt = m.name;
  }

  // Rotator
  const rotator = createAutoRotator(
    (i) => {
      updateButtonState(buttons, i, "aria-selected");
      fadeSwap(fadeEls, () => updateCrew(i));
    },
    crew.length,
    8000
  );

  // Click handlers
  buttons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      rotator.setIndex(index);
      rotator.reset();
      updateButtonState(buttons, index, "aria-selected");
      fadeSwap(fadeEls, () => updateCrew(index));
    });
  });

  // initial render
  updateButtonState(buttons, 0, "aria-selected");
  updateCrew(0);
  fadeEls.forEach((el) => el.classList.add("show"));
  rotator.start();
}

/* -------------------------------------------------------
   TECHNOLOGY PAGE
------------------------------------------------------- */
async function initTechnology() {
  const data = await loadData().catch((e) => {
    console.error(e);
    return null;
  });
  if (!data) return;

  const tech = data.technology || [];
  if (!tech.length) return;

  const buttons = [...document.querySelectorAll("[data-tech-btn]")];
  const nameEl = document.querySelector("[data-tech-name]");
  const descEl = document.querySelector("[data-tech-desc]");
  const imgPortrait = document.querySelector("[data-tech-img-portrait]");
  const imgLandscape = document.querySelector("[data-tech-img-landscape]");

  if (
    !buttons.length ||
    !nameEl ||
    !descEl ||
    (!imgPortrait && !imgLandscape)
  ) {
    console.warn(
      "initTechnology: missing DOM elements, skipping initialization."
    );
    return;
  }

  const fadeEls = [nameEl, descEl, imgPortrait, imgLandscape].filter(Boolean);

  // update function
  function updateTechnology(index) {
    const t = tech[index];
    if (!t) return;
    nameEl.textContent = t.name;
    descEl.textContent = t.description;
    if (imgPortrait) {
      imgPortrait.srcset = t.images.portrait;
      imgPortrait.alt = t.name;
    }
    if (imgLandscape) {
      imgLandscape.src = t.images.landscape;
      imgLandscape.alt = t.name;
    }
  }

  // Rotator
  const rotator = createAutoRotator(
    (i) => {
      updateButtonState(buttons, i);
      fadeSwap(fadeEls, () => updateTechnology(i));
    },
    tech.length,
    8000
  );

  // Click handlers
  buttons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      rotator.setIndex(index);
      rotator.reset();
      updateButtonState(buttons, index);
      fadeSwap(fadeEls, () => updateTechnology(index));
    });
  });

  // initial render
  updateButtonState(buttons, 0);
  updateTechnology(0);
  fadeEls.forEach((el) => el.classList.add("show"));
  rotator.start();
}

/* -------------------------------------------------------
   PAGE ROUTER (based on <body data-page="">)
------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  switch (page) {
    case "dest":
      initDestination();
      break;

    case "crew":
      initCrew();
      break;

    case "tech":
      initTechnology();
      break;

    default:
      // Pages without dynamic content ignore initialization
      break;
  }
});
