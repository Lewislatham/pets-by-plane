// Pets By Plane — Journey Globe
// Sketched hand-drawn globe with animated great-circle arcs + live journey ticker.
//
// Approach:
//   • THREE.js sphere (transparent) — invisible, used only as the underlying
//     drag surface and to orient the line geometry.
//   • Country borders are loaded from a TopoJSON atlas, converted to LineSegments
//     projected onto the sphere. Drawn twice with slight offsets + low opacity
//     to mimic pencil hatching.
//   • Graticule (lat/lon grid) drawn behind, thinner, warmer color.
//   • Animated flight arcs interpolate along great circles between city pairs;
//     each arc is a short sliding "comet" dash; a small plane + a dot mark
//     origin/destination.
//   • The user can drag the globe to spin. Auto-rotate resumes on release.
//
// No build step; imports via importmap.

import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// ─────────────────────────────────────────────────────────────────────────────
// Config
// ─────────────────────────────────────────────────────────────────────────────

const COLORS = {
  land:      "#3f2e20",   // pbp ink-brown
  landSoft:  "#6f6458",   // ink-soft (for second pass)
  graticule: "rgba(63, 46, 32, 0.10)",
  arc:       "#e65334",   // brand orange
  arcTrail:  "rgba(230, 83, 52, 0.35)",
  city:      "#e65334",
  cityRing:  "rgba(230, 83, 52, 0.25)",
  bg:        "#f1efe8",
};

const RADIUS = 1;

// City coordinates [lat, lon, name, country]
const CITIES = [
  ["London",       51.5074, -0.1278,  "UK"],
  ["New York",     40.7128, -74.006,  "USA"],
  ["Los Angeles",  34.0522, -118.2437,"USA"],
  ["Dubai",        25.2048,  55.2708, "UAE"],
  ["Sydney",      -33.8688, 151.2093, "Australia"],
  ["Singapore",     1.3521, 103.8198, "Singapore"],
  ["Tokyo",        35.6762, 139.6503, "Japan"],
  ["Toronto",      43.6532, -79.3832, "Canada"],
  ["Paris",        48.8566,   2.3522, "France"],
  ["Madrid",       40.4168,  -3.7038, "Spain"],
  ["Johannesburg",-26.2041,  28.0473, "South Africa"],
  ["Mumbai",       19.0760,  72.8777, "India"],
  ["Auckland",    -36.8485, 174.7633, "New Zealand"],
  ["Hong Kong",    22.3193, 114.1694, "Hong Kong"],
];

// Pre-scripted journey feed. (In production these would stream from the API.)
const JOURNEYS = [
  { name: "George",  pet: "dog",     from: "London",   to: "New York",     tone: "peach"  },
  { name: "Amelia",  pet: "cat",     from: "London",   to: "Dubai",        tone: "mint"   },
  { name: "Noah",    pet: "golden retriever", from: "Madrid", to: "Toronto",     tone: "yellow" },
  { name: "Priya",   pet: "two cats",from: "Mumbai",   to: "Singapore",    tone: "mint"   },
  { name: "Thomas",  pet: "labrador",from: "Paris",    to: "Sydney",       tone: "peach"  },
  { name: "Sofia",   pet: "beagle",  from: "London",   to: "Los Angeles",  tone: "peach"  },
  { name: "Mia",     pet: "Persian", from: "London",   to: "Tokyo",        tone: "mint"   },
  { name: "Oliver",  pet: "spaniel", from: "London",   to: "Hong Kong",    tone: "peach"  },
  { name: "Chloe",   pet: "cat",     from: "Johannesburg", to: "Auckland", tone: "mint"   },
  { name: "Lucas",   pet: "border collie", from: "Madrid", to: "New York", tone: "yellow" },
];

const cityByName = Object.fromEntries(CITIES.map(c => [c[0], { lat: c[1], lon: c[2], country: c[3] }]));

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function latLonToVec3(lat, lon, r = RADIUS) {
  const phi = (90 - lat) * Math.PI / 180;
  const theta = (lon + 180) * Math.PI / 180;
  const x = -r * Math.sin(phi) * Math.cos(theta);
  const z =  r * Math.sin(phi) * Math.sin(theta);
  const y =  r * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Great-circle arc between two unit vectors, lifted off-sphere into a dome.
function greatCircleArc(aVec, bVec, steps = 64, lift = 0.18) {
  const pts = [];
  const a = aVec.clone().normalize();
  const b = bVec.clone().normalize();
  const omega = Math.acos(Math.min(1, Math.max(-1, a.dot(b))));
  const sinO = Math.sin(omega);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    let p;
    if (sinO < 1e-6) {
      p = a.clone().lerp(b, t);
    } else {
      const s1 = Math.sin((1 - t) * omega) / sinO;
      const s2 = Math.sin(t * omega) / sinO;
      p = a.clone().multiplyScalar(s1).add(b.clone().multiplyScalar(s2));
    }
    // Lift: sin-based dome. Short arcs get a smaller dome than long ones.
    const bulge = Math.sin(t * Math.PI) * lift * Math.max(0.4, omega / Math.PI);
    p.multiplyScalar(1 + bulge);
    pts.push(p);
  }
  return pts;
}

// ─────────────────────────────────────────────────────────────────────────────
// Renderer setup
// ─────────────────────────────────────────────────────────────────────────────

const canvas = document.getElementById("globe");
const wrap   = document.getElementById("globe-wrap");
const labelsLayer = document.getElementById("city-labels");

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
camera.position.set(0, 0, 3.4);

const root = new THREE.Group();
scene.add(root);

// Invisible sphere — hit test for drag + optional face-cull of back-side strokes.
const sphereGeom = new THREE.SphereGeometry(RADIUS * 0.998, 64, 64);
const sphereMat  = new THREE.MeshBasicMaterial({
  color: 0xf6f3ec, transparent: true, opacity: 0.0001
});
const sphere = new THREE.Mesh(sphereGeom, sphereMat);
root.add(sphere);

// Paper-backdrop: very subtle fill so the globe reads as "on" something.
const paperGeom = new THREE.SphereGeometry(RADIUS * 0.988, 48, 48);
const paperMat  = new THREE.MeshBasicMaterial({
  color: 0xf6f3ec, transparent: true, opacity: 0.95, depthWrite: true,
});
const paper = new THREE.Mesh(paperGeom, paperMat);
root.add(paper);

// ─────────────────────────────────────────────────────────────────────────────
// Graticule (lat/lon grid)
// ─────────────────────────────────────────────────────────────────────────────

function buildGraticule() {
  const grp = new THREE.Group();
  const mat = new THREE.LineBasicMaterial({
    color: 0x3f2e20, transparent: true, opacity: 0.10,
  });
  // Meridians
  for (let lon = -180; lon < 180; lon += 15) {
    const pts = [];
    for (let lat = -90; lat <= 90; lat += 2) pts.push(latLonToVec3(lat, lon, RADIUS * 1.001));
    grp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
  }
  // Parallels
  for (let lat = -75; lat <= 75; lat += 15) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 2) pts.push(latLonToVec3(lat, lon, RADIUS * 1.001));
    grp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
  }
  return grp;
}
root.add(buildGraticule());

// ─────────────────────────────────────────────────────────────────────────────
// Land — loaded from a world atlas (TopoJSON → GeoJSON)
// ─────────────────────────────────────────────────────────────────────────────

async function loadCountries() {
  const url = "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";
  const topoLib = "https://unpkg.com/topojson-client@3/dist/topojson-client.min.js";
  const [topo, _] = await Promise.all([
    fetch(url).then(r => r.json()),
    new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = topoLib; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    }),
  ]);
  const countries = topojson.feature(topo, topo.objects.countries);
  return countries.features;
}

function buildLandLines(features) {
  const grp = new THREE.Group();
  // Two passes — slightly offset and with different opacities, to emulate
  // the "drawn twice" sketch feel.
  const passes = [
    { r: RADIUS * 1.002, opacity: 0.82, color: 0x3f2e20, jitter: 0    },
    { r: RADIUS * 1.004, opacity: 0.28, color: 0x6f6458, jitter: 0.003 },
  ];

  for (const pass of passes) {
    const positions = [];
    const mat = new THREE.LineBasicMaterial({
      color: pass.color, transparent: true, opacity: pass.opacity,
      linewidth: 1,
    });

    for (const feat of features) {
      const geom = feat.geometry;
      if (!geom) continue;
      const polygons = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
      for (const polygon of polygons) {
        for (const ring of polygon) {
          for (let i = 0; i < ring.length - 1; i++) {
            const [lon1, lat1] = ring[i];
            const [lon2, lat2] = ring[i + 1];
            const v1 = latLonToVec3(lat1, lon1, pass.r);
            const v2 = latLonToVec3(lat2, lon2, pass.r);
            if (pass.jitter) {
              v1.x += (Math.random() - 0.5) * pass.jitter;
              v1.y += (Math.random() - 0.5) * pass.jitter;
              v2.x += (Math.random() - 0.5) * pass.jitter;
              v2.y += (Math.random() - 0.5) * pass.jitter;
            }
            positions.push(v1.x, v1.y, v1.z, v2.x, v2.y, v2.z);
          }
        }
      }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    grp.add(new THREE.LineSegments(g, mat));
  }

  return grp;
}

// ─────────────────────────────────────────────────────────────────────────────
// Cities (dot + ring)
// ─────────────────────────────────────────────────────────────────────────────

function buildCities() {
  const grp = new THREE.Group();
  const dotGeom  = new THREE.SphereGeometry(0.012, 12, 12);
  const dotMat   = new THREE.MeshBasicMaterial({ color: 0xe65334 });
  const haloMat  = new THREE.MeshBasicMaterial({
    color: 0xe65334, transparent: true, opacity: 0.22
  });

  const items = [];
  for (const [name, lat, lon, country] of CITIES) {
    const pos = latLonToVec3(lat, lon, RADIUS * 1.01);
    const dot = new THREE.Mesh(dotGeom, dotMat);
    dot.position.copy(pos);
    grp.add(dot);

    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 12), haloMat);
    halo.position.copy(pos);
    grp.add(halo);

    items.push({ name, country, lat, lon, pos, halo });
  }
  return { group: grp, items };
}

// ─────────────────────────────────────────────────────────────────────────────
// Flight arcs — animated
// ─────────────────────────────────────────────────────────────────────────────

const arcGroup = new THREE.Group();
root.add(arcGroup);

function spawnArc(fromName, toName, tone = "peach") {
  const a = cityByName[fromName];
  const b = cityByName[toName];
  if (!a || !b) return null;
  const aVec = latLonToVec3(a.lat, a.lon);
  const bVec = latLonToVec3(b.lat, b.lon);
  const pts  = greatCircleArc(aVec, bVec, 96, 0.22);

  // Full arc as a faint trail line
  const trailGeom = new THREE.BufferGeometry().setFromPoints(pts);
  const trailMat  = new THREE.LineDashedMaterial({
    color: 0xe65334, transparent: true, opacity: 0.35,
    dashSize: 0.03, gapSize: 0.025, linewidth: 1,
  });
  const trail = new THREE.Line(trailGeom, trailMat);
  trail.computeLineDistances();
  arcGroup.add(trail);

  // Animated "comet" — a short slice of the arc that slides along
  const cometGeom = new THREE.BufferGeometry();
  const cometMat  = new THREE.LineBasicMaterial({
    color: 0xe65334, transparent: true, opacity: 1, linewidth: 2,
  });
  const comet = new THREE.Line(cometGeom, cometMat);
  arcGroup.add(comet);

  // Moving plane (small cone)
  const planeGeom = new THREE.SphereGeometry(0.014, 10, 10);
  const planeMat  = new THREE.MeshBasicMaterial({ color: 0x3f2e20 });
  const plane = new THREE.Mesh(planeGeom, planeMat);
  arcGroup.add(plane);

  const state = {
    pts, trail, comet, cometGeom, plane, startT: performance.now(),
    duration: 3200 + Math.random() * 1400,
    alive: true,
    tone,
  };
  activeArcs.push(state);
  return state;
}

const activeArcs = [];

function updateArcs(nowMs) {
  for (let i = activeArcs.length - 1; i >= 0; i--) {
    const a = activeArcs[i];
    const t = (nowMs - a.startT) / a.duration;
    if (t >= 1.15) {
      arcGroup.remove(a.trail, a.comet, a.plane);
      a.trail.geometry.dispose();
      a.comet.geometry.dispose();
      activeArcs.splice(i, 1);
      continue;
    }

    // Comet: a 15% slice of the arc, leading edge at progress t (clamped 0..1)
    const tc = Math.min(Math.max(t, 0), 1);
    const headIdx = Math.floor(tc * (a.pts.length - 1));
    const tailIdx = Math.max(0, headIdx - 14);
    const slice = a.pts.slice(tailIdx, headIdx + 1);
    a.comet.geometry.setFromPoints(slice);

    // Plane at head
    if (a.pts[headIdx]) a.plane.position.copy(a.pts[headIdx]);

    // Fade trail in and out
    a.trail.material.opacity = 0.35 * Math.min(1, t * 2) * Math.min(1, (1.15 - t) * 4);
    a.comet.material.opacity  = Math.min(1, t * 3) * Math.min(1, (1.1 - t) * 5);
    a.plane.material.opacity  = a.comet.material.opacity;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Drag to spin
// ─────────────────────────────────────────────────────────────────────────────

const rot = { x: 0.25, y: -0.6 };  // start tilted, Africa centered
const target = { x: rot.x, y: rot.y };
let auto = true;

let pointerDown = false;
let lastX = 0, lastY = 0;

wrap.addEventListener("pointerdown", e => {
  pointerDown = true; auto = false;
  lastX = e.clientX; lastY = e.clientY;
  wrap.setPointerCapture(e.pointerId);
});
wrap.addEventListener("pointerup",   () => { pointerDown = false; setTimeout(() => auto = true, 2200); });
wrap.addEventListener("pointercancel",() => { pointerDown = false; auto = true; });
wrap.addEventListener("pointermove", e => {
  if (!pointerDown) return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  lastX = e.clientX; lastY = e.clientY;
  target.y += dx * 0.005;
  target.x += dy * 0.005;
  target.x = Math.max(-1.1, Math.min(1.1, target.x));
});

// ─────────────────────────────────────────────────────────────────────────────
// Resize
// ─────────────────────────────────────────────────────────────────────────────

function resize() {
  const r = wrap.getBoundingClientRect();
  renderer.setSize(r.width, r.height, false);
  camera.aspect = r.width / r.height;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);

// ─────────────────────────────────────────────────────────────────────────────
// Boot
// ─────────────────────────────────────────────────────────────────────────────

(async () => {
  resize();
  const features = await loadCountries();
  root.add(buildLandLines(features));
  const citiesBuilt = buildCities();
  root.add(citiesBuilt.group);

  // Ticker setup
  setupTicker(citiesBuilt.items);

  animate();
})();

// ─────────────────────────────────────────────────────────────────────────────
// Animate loop
// ─────────────────────────────────────────────────────────────────────────────

function animate(t = 0) {
  // Auto-rotate when idle
  if (auto) target.y += 0.0015;

  // Ease rotation
  rot.x += (target.x - rot.x) * 0.12;
  rot.y += (target.y - rot.y) * 0.12;
  root.rotation.x = rot.x;
  root.rotation.y = rot.y;

  // Pulse the city halos
  for (const h of arcGroup.children) {} // no-op; reserved
  updateArcs(performance.now());

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

// ─────────────────────────────────────────────────────────────────────────────
// Ticker — cycles journeys, triggers arcs, orients globe toward the route
// ─────────────────────────────────────────────────────────────────────────────

function setupTicker(cityItems) {
  const feed = document.getElementById("ticker-feed");

  // Pre-build items
  const nodes = JOURNEYS.map((j, i) => {
    const el = document.createElement("div");
    el.className = "ticker-item";
    el.dataset.tone = j.tone;
    el.innerHTML = `
      <div class="ticker-avatar">${j.name[0]}</div>
      <div class="ticker-text">
        <b>${j.name}</b> moved ${pronoun(j.name)} ${j.pet}
        <span class="route">
          ${abbr(j.from)}
          <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
            <path d="M1 6 L17 6 M12 1 L17 6 L12 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          ${abbr(j.to)}
        </span>
      </div>`;
    feed.appendChild(el);
    return el;
  });

  let idx = 0;
  function step() {
    nodes.forEach(n => n.classList.remove("is-active"));
    nodes[idx].classList.add("is-active");

    const j = JOURNEYS[idx];
    spawnArc(j.from, j.to, j.tone);

    // Orient globe to the midpoint between the two cities
    const a = cityByName[j.from], b = cityByName[j.to];
    if (a && b) {
      const mid = latLonToVec3(a.lat, a.lon).add(latLonToVec3(b.lat, b.lon)).multiplyScalar(0.5).normalize();
      const lon = Math.atan2(mid.z, -mid.x);
      const lat = Math.asin(mid.y);
      // Convert to root rotation
      target.y = -lon - Math.PI;
      target.x = lat * 0.6; // keep tilt subtle
      auto = false;
      setTimeout(() => auto = true, 2600);
    }

    idx = (idx + 1) % JOURNEYS.length;
  }
  step();
  setInterval(step, 3600);
}

function pronoun(name) {
  // Not trying to be clever. Everyone's pet is "their" pet.
  return "their";
}
function abbr(city) {
  const map = {
    "London": "UK", "New York": "USA", "Los Angeles": "USA",
    "Dubai": "UAE", "Sydney": "Australia", "Singapore": "Singapore",
    "Tokyo": "Japan", "Toronto": "Canada", "Paris": "France",
    "Madrid": "Spain", "Johannesburg": "South Africa",
    "Mumbai": "India", "Auckland": "New Zealand", "Hong Kong": "Hong Kong",
  };
  return map[city] || city;
}
