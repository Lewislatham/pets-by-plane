// Mountable sketched 3D journey globe. Extracted from preview/globe.js and
// wrapped as mountGlobe(mountEl, labelsEl, onFeed) — so the homepage can
// drop it into a div and wire the ticker into React state.

(function () {
  const THREE_URL = "https://unpkg.com/three@0.160.0/build/three.module.js";

  async function mountGlobe(canvas, wrap, onJourney) {
    const THREE = await import(THREE_URL);

    const CITIES = [
      ["London",       51.5074,  -0.1278,  "UK"],
      ["New York",     40.7128, -74.006,   "USA"],
      ["Los Angeles",  34.0522, -118.2437, "USA"],
      ["Dubai",        25.2048,  55.2708,  "UAE"],
      ["Sydney",      -33.8688, 151.2093,  "Australia"],
      ["Singapore",     1.3521, 103.8198,  "Singapore"],
      ["Tokyo",        35.6762, 139.6503,  "Japan"],
      ["Toronto",      43.6532, -79.3832,  "Canada"],
      ["Paris",        48.8566,   2.3522,  "France"],
      ["Madrid",       40.4168,  -3.7038,  "Spain"],
      ["Johannesburg",-26.2041,  28.0473,  "South Africa"],
      ["Mumbai",       19.0760,  72.8777,  "India"],
      ["Auckland",    -36.8485, 174.7633,  "New Zealand"],
      ["Hong Kong",    22.3193, 114.1694,  "Hong Kong"],
    ];
    const byName = Object.fromEntries(CITIES.map(c => [c[0], { lat: c[1], lon: c[2] }]));
    const RADIUS = 1;

    function latLonToVec3(lat, lon, r = RADIUS) {
      const phi = (90 - lat) * Math.PI / 180;
      const theta = (lon + 180) * Math.PI / 180;
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
         r * Math.cos(phi),
         r * Math.sin(phi) * Math.sin(theta)
      );
    }

    function greatCircle(a, b, steps = 96, lift = 0.22) {
      const A = a.clone().normalize();
      const B = b.clone().normalize();
      const omega = Math.acos(Math.max(-1, Math.min(1, A.dot(B))));
      const sinO = Math.sin(omega);
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        let p;
        if (sinO < 1e-6) {
          p = A.clone().lerp(B, t);
        } else {
          const s1 = Math.sin((1 - t) * omega) / sinO;
          const s2 = Math.sin(t * omega) / sinO;
          p = A.clone().multiplyScalar(s1).add(B.clone().multiplyScalar(s2));
        }
        const bulge = Math.sin(t * Math.PI) * lift * Math.max(0.4, omega / Math.PI);
        p.multiplyScalar(1 + bulge);
        pts.push(p);
      }
      return pts;
    }

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 3.4);
    const root = new THREE.Group();
    scene.add(root);

    // paper sphere
    const paper = new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS * 0.988, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0xf6f3ec, transparent: true, opacity: 0.95 })
    );
    root.add(paper);

    // graticule
    const grat = new THREE.Group();
    const gmat = new THREE.LineBasicMaterial({ color: 0x3f2e20, transparent: true, opacity: 0.10 });
    for (let lon = -180; lon < 180; lon += 15) {
      const pts = [];
      for (let lat = -90; lat <= 90; lat += 2) pts.push(latLonToVec3(lat, lon, 1.001));
      grat.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gmat));
    }
    for (let lat = -75; lat <= 75; lat += 15) {
      const pts = [];
      for (let lon = -180; lon <= 180; lon += 2) pts.push(latLonToVec3(lat, lon, 1.001));
      grat.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gmat));
    }
    root.add(grat);

    // countries
    const topo = await fetch("https://unpkg.com/world-atlas@2.0.2/countries-110m.json").then(r => r.json());
    if (!window.topojson) await new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://unpkg.com/topojson-client@3/dist/topojson-client.min.js";
      s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
    const features = topojson.feature(topo, topo.objects.countries).features;

    const passes = [
      { r: 1.002, opacity: 0.82, color: 0x3f2e20, jitter: 0 },
      { r: 1.004, opacity: 0.28, color: 0x6f6458, jitter: 0.003 },
    ];
    for (const pass of passes) {
      const pos = [];
      for (const feat of features) {
        const geom = feat.geometry; if (!geom) continue;
        const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
        for (const poly of polys) for (const ring of poly)
          for (let i = 0; i < ring.length - 1; i++) {
            const v1 = latLonToVec3(ring[i][1], ring[i][0], pass.r);
            const v2 = latLonToVec3(ring[i+1][1], ring[i+1][0], pass.r);
            if (pass.jitter) {
              v1.x += (Math.random()-0.5)*pass.jitter; v1.y += (Math.random()-0.5)*pass.jitter;
              v2.x += (Math.random()-0.5)*pass.jitter; v2.y += (Math.random()-0.5)*pass.jitter;
            }
            pos.push(v1.x, v1.y, v1.z, v2.x, v2.y, v2.z);
          }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      root.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({
        color: pass.color, transparent: true, opacity: pass.opacity,
      })));
    }

    // cities
    const cityGrp = new THREE.Group();
    const dotGeom = new THREE.SphereGeometry(0.012, 12, 12);
    const dotMat  = new THREE.MeshBasicMaterial({ color: 0xe65334 });
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xe65334, transparent: true, opacity: 0.22 });
    for (const [, lat, lon] of CITIES) {
      const p = latLonToVec3(lat, lon, 1.01);
      const d = new THREE.Mesh(dotGeom, dotMat); d.position.copy(p); cityGrp.add(d);
      const h = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 12), haloMat); h.position.copy(p); cityGrp.add(h);
    }
    root.add(cityGrp);

    // arcs
    const arcGrp = new THREE.Group(); root.add(arcGrp);
    const arcs = [];
    function spawnArc(from, to) {
      const a = byName[from], b = byName[to]; if (!a || !b) return;
      const pts = greatCircle(latLonToVec3(a.lat, a.lon), latLonToVec3(b.lat, b.lon), 96, 0.22);
      const trail = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0xe65334, transparent: true, opacity: 0.35 })
      );
      arcGrp.add(trail);
      const comet = new THREE.Line(
        new THREE.BufferGeometry(),
        new THREE.LineBasicMaterial({ color: 0xe65334, transparent: true, opacity: 1 })
      );
      arcGrp.add(comet);
      const plane = new THREE.Mesh(
        new THREE.SphereGeometry(0.016, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0x3f2e20 })
      );
      arcGrp.add(plane);
      arcs.push({ pts, trail, comet, plane, start: performance.now(), dur: 3400 + Math.random()*1200 });
    }

    function updateArcs(t) {
      for (let i = arcs.length - 1; i >= 0; i--) {
        const a = arcs[i];
        const u = (t - a.start) / a.dur;
        if (u >= 1.15) {
          arcGrp.remove(a.trail, a.comet, a.plane);
          a.trail.geometry.dispose(); a.comet.geometry.dispose();
          arcs.splice(i, 1); continue;
        }
        const tc = Math.max(0, Math.min(1, u));
        const head = Math.floor(tc * (a.pts.length - 1));
        const tail = Math.max(0, head - 14);
        a.comet.geometry.setFromPoints(a.pts.slice(tail, head + 1));
        if (a.pts[head]) a.plane.position.copy(a.pts[head]);
        a.trail.material.opacity = 0.35 * Math.min(1, u*2) * Math.min(1, (1.15 - u) * 4);
        a.comet.material.opacity = Math.min(1, u*3) * Math.min(1, (1.1 - u) * 5);
        a.plane.material.opacity = a.comet.material.opacity;
      }
    }

    // drag
    const rot = { x: 0.25, y: -0.6 };
    const target = { x: rot.x, y: rot.y };
    let auto = true;
    let down = false, lx = 0, ly = 0;
    wrap.addEventListener("pointerdown", e => { down = true; auto = false; lx = e.clientX; ly = e.clientY; wrap.setPointerCapture(e.pointerId); });
    wrap.addEventListener("pointerup", () => { down = false; setTimeout(() => auto = true, 2500); });
    wrap.addEventListener("pointercancel", () => { down = false; auto = true; });
    wrap.addEventListener("pointermove", e => {
      if (!down) return;
      target.y += (e.clientX - lx) * 0.005;
      target.x += (e.clientY - ly) * 0.005;
      target.x = Math.max(-1.1, Math.min(1.1, target.x));
      lx = e.clientX; ly = e.clientY;
    });

    function resize() {
      const r = wrap.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
    }
    window.addEventListener("resize", resize); resize();

    function tick() {
      if (auto) target.y += 0.0015;
      rot.x += (target.x - rot.x) * 0.12;
      rot.y += (target.y - rot.y) * 0.12;
      root.rotation.x = rot.x; root.rotation.y = rot.y;
      updateArcs(performance.now());
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    }
    tick();

    // api
    return {
      fly(from, to) {
        spawnArc(from, to);
        const a = byName[from], b = byName[to];
        if (a && b) {
          const mid = latLonToVec3(a.lat, a.lon).add(latLonToVec3(b.lat, b.lon)).multiplyScalar(0.5).normalize();
          target.y = -Math.atan2(mid.z, -mid.x) - Math.PI;
          target.x = Math.asin(mid.y) * 0.6;
          auto = false; setTimeout(() => auto = true, 2600);
        }
      },
    };
  }

  window.mountGlobe = mountGlobe;
})();
