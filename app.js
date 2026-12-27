/* ==========================================================================
   EASY-TO-EDIT DEMO DATA: Prices, Home Types, and Room Photos
   ========================================================================== */
const DEMO_UNITS = [
  { type: "1-Bedroom Garden",  price: "$980,000" },
  { type: "1-Bedroom Podium",  price: "$1,050,000" },
  { type: "2-Bedroom Horizon", price: "$1,450,000" },
  { type: "2-Bedroom Horizon", price: "$1,510,000" },
  { type: "2-Bedroom Corner",  price: "$1,620,000" },
  { type: "3-Bedroom Sky",     price: "$1,980,000" },
  { type: "3-Bedroom Sky",     price: "$2,060,000" },
  { type: "3-Bedroom Corner",  price: "$2,240,000" },
  { type: "Half-Floor Suite",  price: "$2,850,000" },
  { type: "Half-Floor Suite",  price: "$2,980,000" },
  { type: "Sky Residence",     price: "$3,450,000" },
  { type: "Sky Residence",     price: "$3,620,000" },
  { type: "Sub-Penthouse",     price: "$4,350,000" },
  { type: "Crown Penthouse",   price: "$5,900,000" }
];

const ROOM_PHOTOS = [
  "photos/rooms/room1.jpg",
  "photos/rooms/room2.jpg"
];

/* ==========================================================================
   DOM ELEMENTS & STATE
   ========================================================================== */
const towerStage = document.getElementById("towerStage");
const towerImg = document.getElementById("towerImg");
const floorOverlay = document.getElementById("floorOverlay");
const floorTooltip = document.getElementById("floorTooltip");

const panelLevel = document.getElementById("panelLevel");
const panelPrice = document.getElementById("panelPrice");
const panelType = document.getElementById("panelType");
const floorSlider = document.getElementById("floorSlider");
const sliderMinLabel = document.getElementById("sliderMinLabel");
const sliderMaxLabel = document.getElementById("sliderMaxLabel");
const enterBtn = document.getElementById("enterBtn");

const warmFlash = document.getElementById("warmFlash");
const apartmentView = document.getElementById("apartmentView");
const apartmentBadge = document.getElementById("apartmentBadge");
const backBtn = document.getElementById("backBtn");
const roomSwitcher = document.getElementById("roomSwitcher");
const roomImageNormal = document.getElementById("roomImageNormal");
const roomCanvas360 = document.getElementById("roomCanvas360");
const roomHint = document.getElementById("roomHint");

let floorsData = null;
let floors = []; // { level, points, centerX, centerY, polyEl }
let selectedLevel = 8;
let isTransitioning = false;
let driftTween = null;

// 360° viewer state
let panoImg = null;
let isDragging360 = false;
let lastPointerX = 0;
let lastPointerY = 0;
let yaw = 0;   // 0..1 normalized horizontal offset
let pitch = 0.5; // 0..1 normalized vertical offset
let panoRaf = null;

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
async function init() {
  try {
    const res = await fetch("floors.json");
    floorsData = await res.json();
    buildFloors();
    layoutOverlay();
    buildRoomButtons();
    selectFloor(floors[0]?.level ?? floorsData.firstLevel);
  } catch (err) {
    console.error("Could not load floors.json:", err);
  }

  window.addEventListener("resize", () => {
    layoutOverlay();
    if (roomCanvas360.style.display === "block") {
      resize360Canvas();
    }
  });

  floorSlider.addEventListener("input", (e) => {
    selectFloor(Number(e.target.value));
  });

  enterBtn.addEventListener("click", enterApartment);
  backBtn.addEventListener("click", exitApartment);
}

/* ==========================================================================
   BUILD FLOOR POLYGONS FROM floors.json
   ========================================================================== */
function buildFloors() {
  const { firstLevel, lines } = floorsData;
  const numFloors = Math.max(0, lines.length - 1);
  floors = [];
  floorOverlay.innerHTML = "";

  // Lines are ordered from TOP of building down.
  // So index 0..1 is the highest floor, and the last pair is firstLevel.
  for (let i = 0; i < numFloors; i++) {
    const topLine = lines[i];
    const bottomLine = lines[i + 1];
    const polygonPoints = [...topLine, ...[...bottomLine].reverse()];
    const level = firstLevel + (numFloors - 1 - i);

    const xs = polygonPoints.map((p) => p[0]);
    const ys = polygonPoints.map((p) => p[1]);
    const centerX = (Math.min(...xs) + Math.max(...xs)) / 2;
    const centerY = (Math.min(...ys) + Math.max(...ys)) / 2;

    const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    poly.classList.add("floor-poly");
    poly.dataset.level = String(level);

    poly.addEventListener("mouseenter", (e) => {
      if (isTransitioning) return;
      selectFloor(level);
      showTooltip(level, e.clientX, e.clientY);
    });

    poly.addEventListener("mousemove", (e) => {
      if (isTransitioning) return;
      showTooltip(level, e.clientX, e.clientY);
    });

    poly.addEventListener("mouseleave", () => {
      hideTooltip();
    });

    poly.addEventListener("click", () => {
      if (isTransitioning) return;
      selectFloor(level);
    });

    floorOverlay.appendChild(poly);
    floors.push({ level, points: polygonPoints, centerX, centerY, polyEl: poly });
  }

  // Sort ascending by level for slider bounds
  const levels = floors.map((f) => f.level);
  const minLevel = Math.min(...levels);
  const maxLevel = Math.max(...levels);
  floorSlider.min = String(minLevel);
  floorSlider.max = String(maxLevel);
  sliderMinLabel.textContent = `Level ${minLevel}`;
  sliderMaxLabel.textContent = `Level ${maxLevel}`;
}

/* Map original photo pixel coordinates onto the cover-fitted <img> */
function layoutOverlay() {
  if (!floorsData || !floors.length) return;
  const [imgW, imgH] = floorsData.image;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const scale = Math.max(vw / imgW, vh / imgH);
  const renderedW = imgW * scale;
  const renderedH = imgH * scale;
  const offsetX = (vw - renderedW) / 2;
  const offsetY = (vh - renderedH) / 2;

  floorOverlay.setAttribute("viewBox", `0 0 ${vw} ${vh}`);

  for (const f of floors) {
    const pts = f.points
      .map(([x, y]) => `${(x * scale + offsetX).toFixed(1)},${(y * scale + offsetY).toFixed(1)}`)
      .join(" ");
    f.polyEl.setAttribute("points", pts);
    f.screenCenterX = f.centerX * scale + offsetX;
    f.screenCenterY = f.centerY * scale + offsetY;
  }
}

function getUnitInfo(level) {
  const minLevel = Number(floorSlider.min) || 8;
  const idx = Math.max(0, Math.min(DEMO_UNITS.length - 1, level - minLevel));
  return DEMO_UNITS[idx];
}

function selectFloor(level) {
  selectedLevel = level;
  floorSlider.value = String(level);

  for (const f of floors) {
    f.polyEl.classList.toggle("is-active", f.level === level);
  }

  const unit = getUnitInfo(level);
  panelLevel.textContent = String(level);
  panelType.textContent = unit.type;
  panelPrice.textContent = unit.price;
}

function showTooltip(level, x, y) {
  floorTooltip.textContent = `Level ${level}`;
  floorTooltip.style.left = `${x}px`;
  floorTooltip.style.top = `${y}px`;
  floorTooltip.classList.add("is-visible");
}

function hideTooltip() {
  floorTooltip.classList.remove("is-visible");
}

/* ==========================================================================
   CAMERA FLY-IN & FLY-OUT TRANSITIONS (GSAP)
   ========================================================================== */
function enterApartment() {
  if (isTransitioning) return;
  isTransitioning = true;
  hideTooltip();

  const floor = floors.find((f) => f.level === selectedLevel) || floors[0];
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const dx = vw / 2 - (floor?.screenCenterX ?? vw / 2);
  const dy = vh / 2 - (floor?.screenCenterY ?? vh / 2);

  const unit = getUnitInfo(selectedLevel);
  apartmentBadge.textContent = `Level ${selectedLevel} — ${unit.type}`;

  const tl = gsap.timeline({
    onComplete: () => {
      isTransitioning = false;
    }
  });

  tl.to(towerStage, {
    duration: 1.35,
    scale: 3.1,
    x: dx * 2.1,
    y: dy * 2.1,
    ease: "power3.inOut"
  }, 0)
  .to(warmFlash, {
    duration: 0.45,
    opacity: 1,
    ease: "power2.in"
  }, 0.85)
  .add(() => {
    apartmentView.classList.add("is-open");
    apartmentView.setAttribute("aria-hidden", "false");
    loadRoom(0);
  })
  .to(apartmentView, {
    duration: 0.5,
    opacity: 1,
    ease: "power2.out"
  })
  .to(warmFlash, {
    duration: 0.75,
    opacity: 0,
    ease: "power2.out"
  }, "-=0.35");
}

function exitApartment() {
  if (isTransitioning) return;
  isTransitioning = true;

  const tl = gsap.timeline({
    onComplete: () => {
      apartmentView.classList.remove("is-open");
      apartmentView.setAttribute("aria-hidden", "true");
      stopRoomAnimations();
      isTransitioning = false;
    }
  });

  tl.to(apartmentView, {
    duration: 0.55,
    opacity: 0,
    ease: "power2.inOut"
  })
  .to(towerStage, {
    duration: 1.15,
    scale: 1,
    x: 0,
    y: 0,
    ease: "power3.out"
  }, "-=0.25");
}

/* ==========================================================================
   INSIDE APARTMENT: ROOM SWITCHER, 360° PANORAMA & CALM DRIFT
   ========================================================================== */
function buildRoomButtons() {
  roomSwitcher.innerHTML = "";
  ROOM_PHOTOS.forEach((src, index) => {
    const fileName = src.split("/").pop().replace(/\.[^.]+$/, "");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "room-btn";
    btn.textContent = fileName;
    btn.addEventListener("click", () => loadRoom(index));
    roomSwitcher.appendChild(btn);
  });
}

function loadRoom(index) {
  const buttons = roomSwitcher.querySelectorAll(".room-btn");
  buttons.forEach((b, i) => b.classList.toggle("is-active", i === index));

  stopRoomAnimations();
  const src = ROOM_PHOTOS[index];
  const probe = new Image();
  probe.onload = () => {
    const is360 = probe.naturalWidth >= probe.naturalHeight * 1.9;
    if (is360) {
      setup360Viewer(probe);
    } else {
      setupNormalDrift(src);
    }
  };
  probe.src = src;
}

function stopRoomAnimations() {
  if (driftTween) {
    driftTween.kill();
    driftTween = null;
  }
  if (panoRaf) {
    cancelAnimationFrame(panoRaf);
    panoRaf = null;
  }
}

function setupNormalDrift(src) {
  roomCanvas360.style.display = "none";
  roomHint.classList.remove("is-visible");
  roomImageNormal.style.display = "block";
  roomImageNormal.src = src;

  gsap.set(roomImageNormal, { scale: 1, xPercent: -0.4, yPercent: 0 });
  driftTween = gsap.to(roomImageNormal, {
    duration: 22,
    xPercent: 0.4,
    yPercent: -0.3,
    scale: 1.02,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
}

function setup360Viewer(img) {
  roomImageNormal.style.display = "none";
  roomCanvas360.style.display = "block";
  roomHint.classList.add("is-visible");

  panoImg = img;
  yaw = 0.25;
  pitch = 0.5;
  resize360Canvas();
  render360();
}

function resize360Canvas() {
  roomCanvas360.width = window.innerWidth * window.devicePixelRatio;
  roomCanvas360.height = window.innerHeight * window.devicePixelRatio;
}

function render360() {
  if (!panoImg) return;
  const ctx = roomCanvas360.getContext("2d");
  const cw = roomCanvas360.width;
  const ch = roomCanvas360.height;
  const iw = panoImg.naturalWidth;
  const ih = panoImg.naturalHeight;

  // Slice width based on viewport aspect ratio (zoomed out for a spacious view)
  const viewH = ih * 0.94;
  const viewW = viewH * (cw / ch);
  const sy = Math.max(0, Math.min(ih - viewH, pitch * (ih - viewH)));
  const sx = ((yaw % 1) + 1) % 1 * iw;

  ctx.clearRect(0, 0, cw, ch);
  if (sx + viewW <= iw) {
    ctx.drawImage(panoImg, sx, sy, viewW, viewH, 0, 0, cw, ch);
  } else {
    const firstW = iw - sx;
    const secondW = viewW - firstW;
    const firstCanvasW = (firstW / viewW) * cw;
    ctx.drawImage(panoImg, sx, sy, firstW, viewH, 0, 0, firstCanvasW, ch);
    ctx.drawImage(panoImg, 0, sy, secondW, viewH, firstCanvasW, 0, cw - firstCanvasW, ch);
  }

  panoRaf = requestAnimationFrame(render360);
}

roomCanvas360.addEventListener("pointerdown", (e) => {
  isDragging360 = true;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  roomCanvas360.setPointerCapture(e.pointerId);
});

roomCanvas360.addEventListener("pointermove", (e) => {
  if (!isDragging360) return;
  const dx = e.clientX - lastPointerX;
  const dy = e.clientY - lastPointerY;
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;

  yaw -= dx / (window.innerWidth * 1.4);
  pitch = Math.max(0, Math.min(1, pitch - dy / (window.innerHeight * 1.4)));
});

roomCanvas360.addEventListener("pointerup", () => {
  isDragging360 = false;
});

roomCanvas360.addEventListener("pointercancel", () => {
  isDragging360 = false;
});

init();
