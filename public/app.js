// ============================================================================
// EASY-TO-EDIT DEMO DATA (prices, home types, and room photos)
// ============================================================================
const ROOM_PHOTOS = [
  'photos/rooms/room1.jpg',
  'photos/rooms/room2.jpg'
];

const FLOOR_CATALOG = {
  8:  { type: '2 Bed · River',     price: '$1,450,000' },
  9:  { type: '2 Bed · River',     price: '$1,520,000' },
  10: { type: '2 Bed + Study',     price: '$1,610,000' },
  11: { type: '3 Bed · Corner',    price: '$1,890,000' },
  12: { type: '3 Bed · Corner',    price: '$1,980,000' },
  13: { type: '3 Bed · Sky',       price: '$2,150,000' },
  14: { type: '3 Bed · Sky',       price: '$2,290,000' },
  15: { type: 'Half-Floor Suite',  price: '$2,850,000' },
  16: { type: 'Penthouse',         price: '$4,200,000' }
};

function getFloorInfo(level) {
  if (FLOOR_CATALOG[level]) return FLOOR_CATALOG[level];
  const base = 1200000 + (level - 1) * 95000;
  return {
    type: level >= 15 ? 'Penthouse' : level >= 12 ? '3 Bed · Sky' : '2 Bed · River',
    price: '$' + base.toLocaleString('en-US')
  };
}

// ============================================================================
// STATE & ELEMENTS
// ============================================================================
const cameraRig = document.getElementById('camera-rig');
const floorOverlay = document.getElementById('floor-overlay');
const hoverLabel = document.getElementById('hover-label');

const panelLevel = document.getElementById('panel-level');
const panelType = document.getElementById('panel-type');
const panelPrice = document.getElementById('panel-price');
const floorSlider = document.getElementById('floor-slider');
const tickMin = document.getElementById('tick-min');
const tickMax = document.getElementById('tick-max');
const enterBtn = document.getElementById('enter-btn');

const warmFlash = document.getElementById('warm-flash');
const interiorView = document.getElementById('interior-view');
const roomTabs = document.getElementById('room-tabs');
const roomHint = document.getElementById('room-hint');
const backBtn = document.getElementById('back-btn');
const interiorBadge = document.getElementById('interior-badge');

let floors = [];
let selectedIndex = 0;
let isInside = false;
let panoViewer = null;

async function init() {
  const res = await fetch('floors.json');
  const data = await res.json();
  const [imgW, imgH] = data.image;

  const floorCount = Math.max(0, data.lines.length - 1);
  const parsed = [];

  for (let i = 0; i < floorCount; i++) {
    const topLine = data.lines[i];
    const bottomLine = data.lines[i + 1];
    const polyPoints = [...topLine, ...[...bottomLine].reverse()];
    const level = data.firstLevel + (floorCount - 1 - i);
    parsed.push({ level, points: polyPoints });
  }

  floors = parsed.sort((a, b) => a.level - b.level);

  floorOverlay.setAttribute('viewBox', `0 0 ${imgW} ${imgH}`);
  syncContainOverlay(imgW, imgH);
  window.addEventListener('resize', () => syncContainOverlay(imgW, imgH));

  floors.forEach((f, idx) => {
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly.setAttribute('points', f.points.map(p => p.join(',')).join(' '));
    poly.classList.add('floor-poly');

    poly.addEventListener('pointerenter', () => {
      selectFloor(idx);
      hoverLabel.textContent = `Level ${f.level}`;
      hoverLabel.classList.add('visible');
    });

    poly.addEventListener('pointermove', (e) => {
      hoverLabel.style.left = `${e.clientX}px`;
      hoverLabel.style.top = `${e.clientY}px`;
    });

    poly.addEventListener('pointerleave', () => {
      hoverLabel.classList.remove('visible');
    });

    poly.addEventListener('click', () => {
      selectFloor(idx);
      enterFloor();
    });

    floorOverlay.appendChild(poly);
  });

  floorSlider.min = 0;
  floorSlider.max = Math.max(0, floors.length - 1);
  tickMin.textContent = floors[0]?.level ?? '';
  tickMax.textContent = floors[floors.length - 1]?.level ?? '';

  floorSlider.addEventListener('input', (e) => selectFloor(Number(e.target.value)));
  enterBtn.addEventListener('click', enterFloor);
  backBtn.addEventListener('click', exitFloor);

  selectFloor(Math.floor(floors.length / 2));
}

function syncContainOverlay(imgW, imgH) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const imgRatio = imgW / imgH;
  const viewRatio = vw / vh;

  let renderW, renderH, offsetX, offsetY;
  if (viewRatio > imgRatio) {
    renderH = vh;
    renderW = vh * imgRatio;
    offsetX = (vw - renderW) / 2;
    offsetY = 0;
  } else {
    renderW = vw;
    renderH = vw / imgRatio;
    offsetX = 0;
    offsetY = (vh - renderH) / 2;
  }

  floorOverlay.style.width = `${renderW}px`;
  floorOverlay.style.height = `${renderH}px`;
  floorOverlay.style.left = `${offsetX}px`;
  floorOverlay.style.top = `${offsetY}px`;
}

function selectFloor(idx) {
  if (!floors[idx]) return;
  selectedIndex = idx;
  const f = floors[idx];
  const info = getFloorInfo(f.level);

  panelLevel.textContent = f.level;
  panelType.textContent = info.type;
  panelPrice.textContent = info.price;
  floorSlider.value = idx;

  document.querySelectorAll('.floor-poly').forEach((el, i) => {
    el.classList.toggle('active', i === idx);
  });
}

function enterFloor() {
  if (isInside || !floors[selectedIndex]) return;
  isInside = true;
  hoverLabel.classList.remove('visible');

  const f = floors[selectedIndex];
  interiorBadge.textContent = `Level ${f.level}`;

  const polys = floorOverlay.querySelectorAll('.floor-poly');
  const rect = polys[selectedIndex].getBoundingClientRect();
  const dx = window.innerWidth / 2 - (rect.left + rect.width / 2);
  const dy = window.innerHeight / 2 - (rect.top + rect.height / 2);

  const tl = gsap.timeline();
  tl.to(cameraRig, {
    x: dx * 2.2,
    y: dy * 2.2,
    scale: 3.4,
    duration: 1.35,
    ease: 'power3.inOut'
  })
  .to(warmFlash, { opacity: 0.92, duration: 0.4, ease: 'power2.in' }, '-=0.45')
  .call(() => {
    const floorRooms = f.level % 2 === 0
      ? ['photos/rooms/room1.jpg']
      : ['photos/rooms/room2.jpg'];
    buildRoomTabs(floorRooms);
    interiorView.classList.add('active');
    interiorView.setAttribute('aria-hidden', 'false');
    gsap.set(interiorView, { opacity: 1 });
    loadRoom(floorRooms[0], 0);
  })
  .to(warmFlash, { opacity: 0, duration: 0.75, ease: 'power2.out' });
}

function exitFloor() {
  if (!isInside) return;
  isInside = false;

  const tl = gsap.timeline();
  tl.to(warmFlash, { opacity: 0.85, duration: 0.3, ease: 'power2.in' })
  .call(() => {
    interiorView.classList.remove('active');
    interiorView.setAttribute('aria-hidden', 'true');
    gsap.set(interiorView, { opacity: 0 });
  })
  .to(warmFlash, { opacity: 0, duration: 0.55, ease: 'power2.out' })
  .to(cameraRig, { x: 0, y: 0, scale: 1, duration: 1.15, ease: 'power3.out' }, '-=0.45');
}

function buildRoomTabs(rooms = ROOM_PHOTOS) {
  roomTabs.innerHTML = '';
  rooms.forEach((src, i) => {
    const name = src.split('/').pop().replace(/\.[^/.]+$/, '');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'room-tab' + (i === 0 ? ' active' : '');
    btn.textContent = name;
    btn.addEventListener('click', () => loadRoom(src, i));
    roomTabs.appendChild(btn);
  });
}

function loadRoom(src, activeIdx) {
  document.querySelectorAll('.room-tab').forEach((b, i) => {
    b.classList.toggle('active', i === activeIdx);
  });

  if (panoViewer) {
    panoViewer.destroy();
    panoViewer = null;
  }

  panoViewer = pannellum.viewer('room-stage', {
    type: 'equirectangular',
    panorama: src,
    autoLoad: true,
    showControls: false,
    compass: false,
    hfov: 122,
    minHfov: 50,
    maxHfov: 135
  });

  roomHint.textContent = 'Drag to rotate 360°';
  roomHint.classList.add('visible');
}

init();
