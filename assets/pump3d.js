/* PoolPump3D interactive viewer — Three.js ES module.
   Served as a static asset by the Blood-built site (blood-web). */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const PART_INFO = {
  lid: {
    name: 'Strainer lid',
    role: 'Threaded lid that seals the strainer chamber. The pump pulls suction through this chamber, so the lid has to be air-tight for the pump to prime.',
    check: 'Clean and lubricate the O-ring, seat it and hand-tighten. Look for cracks, a swollen ring or a cross-threaded lid.',
    patent: ['US4252249A', 'Threaded lid for a pump assembly (1979)']
  },
  basket: {
    name: 'Strainer basket',
    role: 'Coarse basket inside the strainer housing. It catches leaves, hair and debris before the water reaches the impeller.',
    check: 'Lift it out and empty it. A clogged or collapsed basket starves the impeller and the pump stops moving water.',
    patent: ['US4252249A', 'Strainer basket of a swimming pool pump']
  },
  strainer: {
    name: 'Strainer housing',
    role: 'The canister that holds the basket and forms the suction chamber of the pump.',
    check: 'Check for cracks at the lid threads and for air leaks around the unions. A cracked housing leaks air into the suction side.',
    patent: ['US8186517B2', 'Strainer housing assembly and stand (Hayward, 2012)']
  },
  inlet: {
    name: 'Suction inlet',
    role: 'Water enters here from the skimmer and main drain, straight into the strainer chamber.',
    check: 'Confirm the suction valves are open and the line is not blocked by leaves or a stuck weir.',
    patent: ['US11668329B1', 'Inlet along the basket compartment axis (Aquastar, 2023)']
  },
  volute: {
    name: 'Volute & outlet',
    role: 'The volute is the teardrop casing around the impeller. It collects the water thrown off the impeller and turns speed into pressure before it leaves through the top outlet.',
    check: 'Listen for rattles, check the outlet union and inspect for cracks after a freeze.',
    patent: ['US11668329B1', 'Teardrop volute casing with a pressure pocket below the outlet']
  },
  diffuser: {
    name: 'Diffuser',
    role: 'Stationary ring of vanes around the impeller. It slows the spinning water and recovers pressure on the way into the volute.',
    check: 'A worn or clogged diffuser lowers flow. Look for debris and melted or warped vanes after a dry run.',
    patent: ['US11668329B1', 'Diffuser blades between the impeller eye and volute']
  },
  impeller: {
    name: 'Impeller',
    role: 'The spinning disc at the heart of the pump. Its eye creates low pressure that pulls water in; its vanes throw the water outward.',
    check: 'With power off, check that it spins freely and is free of wrapped hair or debris. A jammed impeller makes the motor hum.',
    patent: ['US11668329B1', 'Impeller eye, diffuser blades and volute flow path']
  },
  seal: {
    name: 'Shaft seal',
    role: 'Mechanical seal between the wet end and the motor shaft. It keeps water out of the motor and air out of the pump.',
    check: 'A steady drip under the pump near the motor usually means the seal is worn and needs replacing.',
    patent: ['US3252575A', 'Pump and filter assembly for swimming pool systems (Jacuzzi, 1966)']
  },
  motor: {
    name: 'Motor',
    role: 'Turns the impeller through the seal. Air-cooled, with a fan at the back and a capacitor on top.',
    check: 'Humming without spinning: power, capacitor or a jammed shaft. Hot motor: blocked fan cover or a failing winding.',
    patent: ['US12655848B2', 'Motor and variable-speed drive in one pump housing (2026)']
  },
  capacitor: {
    name: 'Capacitor',
    role: 'Start/run capacitor in the box on top of the motor. It gives the motor the phase shift it needs to start spinning.',
    check: 'A bulged, leaking or dead capacitor is a classic cause of “hums but will not start”. Replace with the same rating.',
    patent: ['US12655848B2', 'Pump housing enclosing the motor and its controls']
  },
  fan: {
    name: 'Fan cover',
    role: 'Covers the cooling fan at the back of the motor and guides air over the motor body.',
    check: 'Clear dust, lint and leaves. A blocked fan cover overheats the motor and it trips on its thermal overload.',
    patent: ['US12655848B2', 'Pump housing enclosing the motor and drive']
  },
  base: {
    name: 'Base',
    role: 'Mounts the pump and motor on one frame so the impeller and motor stay aligned.',
    check: 'Check for rust, cracks and loose mounting bolts that can make the pump vibrate.',
    patent: ['US8186517B2', 'Stand for a pump (Hayward, 2012)']
  }
};

const SYMPTOMS = {
  priming: {
    name: 'Not priming',
    parts: ['lid', 'basket', 'strainer', 'inlet', 'impeller'],
    note: 'The pump runs but no water moves. Air is getting into the suction side, or the flow is blocked.'
  },
  start: {
    name: 'Won’t start',
    parts: ['capacitor', 'motor', 'impeller', 'seal'],
    note: 'Hums, buzzes or does nothing. Power, capacitor or a jammed shaft are the usual suspects.'
  },
  leak: {
    name: 'Leaking',
    parts: ['seal', 'lid', 'strainer', 'volute'],
    note: 'A drip near the motor points to the shaft seal; a drip at the top points to the lid O-ring.'
  },
  noisy: {
    name: 'Noisy',
    parts: ['basket', 'inlet', 'impeller', 'motor', 'fan'],
    note: 'Crackling is cavitation, hissing is air, whining is bearings, rattling is vibration.'
  },
  off: {
    name: 'Shuts off',
    parts: ['motor', 'fan', 'capacitor'],
    note: 'Runs for a few minutes then trips: heat, an overload or the supply voltage.'
  }
};

const COLORS = {
  glass: 0x8fe6ff, lid: 0x2f7196, lidGrip: 0x4999c2, basket: 0xd2f1ff,
  pipe: 0x5b96b3, flange: 0x86b4ca, volute: 0x2f6c8d, voluteRing: 0x3f86ab,
  diffuser: 0x9cc6d9, impeller: 0xff9c3f, hub: 0xffc37a, seal: 0x222a2f,
  motor: 0x2a5d7c, motorFin: 0x3b7899, motorCap: 0x214b64, capacitor: 0x38526b,
  capStripe: 0x61c6f2, fan: 0x1d4560, fanGrill: 0x3a7796, base: 0x1d475f,
  baseDark: 0x123245, floor: 0x0b2434
};

function start() {
  const canvas = document.getElementById('pump-canvas');
  if (!canvas) return;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    canvas.classList.add('is-failed');
    document.querySelectorAll('.viewer-fallback').forEach((el) => { el.hidden = false; });
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 120);

  // Lights
  scene.add(new THREE.HemisphereLight(0xcdefff, 0x0a2233, 1.55));
  scene.add(new THREE.AmbientLight(0x9fd8f5, 0.28));
  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(6, 10, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -7; key.shadow.camera.right = 7;
  key.shadow.camera.top = 7; key.shadow.camera.bottom = -7;
  key.shadow.camera.near = 1; key.shadow.camera.far = 30;
  key.shadow.bias = -0.0006;
  key.shadow.radius = 3;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x63d4ff, 1.9);
  rim.position.set(-7, 4, -6);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0x2d8fc4, 0.95);
  fill.position.set(2, -1, 9);
  scene.add(fill);

  // Floor
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(5.8, 64),
    new THREE.MeshStandardMaterial({ color: COLORS.floor, roughness: 0.95, metalness: 0.05 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.001;
  floor.receiveShadow = true;
  scene.add(floor);
  const grid = new THREE.GridHelper(11.6, 24, 0x2a6583, 0x14384e);
  grid.material.transparent = true;
  grid.material.opacity = 0.35;
  grid.position.y = 0.002;
  scene.add(grid);

  const root = new THREE.Group();
  scene.add(root);

  const parts = {};
  const partMeshes = [];
  const matCache = new Map();
  function mat(hex, opts = {}) {
    const k = hex + ':' + JSON.stringify(opts);
    if (matCache.has(k)) return matCache.get(k);
    const m = new THREE.MeshStandardMaterial(Object.assign({ color: hex, roughness: 0.45, metalness: 0.35 }, opts));
    m.userData.baseEmissive = 0x000000;
    matCache.set(k, m);
    return m;
  }
  function mesh(geo, material, x, y, z, rx = 0, ry = 0, rz = 0) {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }
  function part(id, dir, build) {
    const g = new THREE.Group();
    g.userData.partId = id;
    g.userData.explodeDir = new THREE.Vector3(dir[0], dir[1], dir[2]);
    build(g);
    root.add(g);
    parts[id] = g;
    g.traverse((o) => { if (o.isMesh) partMeshes.push(o); });
    return g;
  }

  // ---------- geometry ----------
  part('base', [0, -0.35, 0], (g) => {
    g.add(mesh(new THREE.BoxGeometry(7.0, 0.2, 2.0), mat(COLORS.baseDark, { metalness: 0.2, roughness: 0.75 }), -0.05, 0.10, 0));
    g.add(mesh(new THREE.BoxGeometry(7.02, 0.05, 2.02), mat(COLORS.base, { metalness: 0.2, roughness: 0.6 }), -0.05, 0.22, 0));
    g.add(mesh(new THREE.BoxGeometry(0.9, 0.12, 1.1), mat(COLORS.baseDark), 2.05, 0.28, 0));
    g.add(mesh(new THREE.BoxGeometry(2.8, 0.12, 1.25), mat(COLORS.baseDark), -0.8, 0.28, 0));
  });

  part('strainer', [1.75, 0.15, 0], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.82, 0.82, 1.25, 48), mat(COLORS.glass, { transparent: true, opacity: 0.22, roughness: 0.12, metalness: 0.0, depthWrite: false, side: THREE.DoubleSide }), 2.05, 0.95, 0));
    g.add(mesh(new THREE.TorusGeometry(0.83, 0.07, 12, 48), mat(COLORS.lidGrip), 2.05, 1.575, 0, Math.PI / 2, 0, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.08, 48), mat(COLORS.lid), 2.05, 0.34, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.36, 24), mat(COLORS.pipe), 1.58, 0.95, 0, 0, 0, Math.PI / 2));
  });

  part('lid', [0, 1.45, 0], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.22, 48), mat(COLORS.lid, { metalness: 0.4 }), 2.05, 1.74, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.14, 24), mat(COLORS.lidGrip), 2.05, 1.93, 0));
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const rib = mesh(new THREE.BoxGeometry(0.16, 0.14, 0.24), mat(COLORS.lidGrip), 2.05 + Math.cos(a) * 0.9, 1.74, Math.sin(a) * 0.9, 0, -a, 0);
      g.add(rib);
    }
    g.add(mesh(new THREE.TorusGeometry(0.84, 0.05, 10, 48), mat(0x0c2233, { roughness: 0.8, metalness: 0.0 }), 2.05, 1.62, 0, Math.PI / 2, 0, 0));
  });

  part('basket', [0, 2.35, 0], (g) => {
    const wire = mat(COLORS.basket, { wireframe: true, transparent: true, opacity: 0.85, metalness: 0.1, roughness: 0.6 });
    g.add(mesh(new THREE.CylinderGeometry(0.6, 0.6, 1.0, 18, 5, true), wire, 2.05, 0.95, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.04, 24), mat(COLORS.basket, { transparent: true, opacity: 0.5, metalness: 0.1 }), 2.05, 0.46, 0));
    g.add(mesh(new THREE.TorusGeometry(0.6, 0.035, 8, 36), mat(COLORS.basket, { metalness: 0.15, roughness: 0.5 }), 2.05, 1.44, 0, Math.PI / 2, 0, 0));
  });

  part('inlet', [2.1, 0.1, 0], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.95, 28), mat(COLORS.pipe), 3.42, 0.85, 0, 0, 0, Math.PI / 2));
    g.add(mesh(new THREE.TorusGeometry(0.33, 0.06, 10, 32), mat(COLORS.flange), 2.96, 0.85, 0, 0, Math.PI / 2, 0));
    g.add(mesh(new THREE.TorusGeometry(0.33, 0.06, 10, 32), mat(COLORS.flange), 3.89, 0.85, 0, 0, Math.PI / 2, 0));
  });

  part('volute', [0.25, 0.30, 0], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.62, 40), mat(COLORS.volute), 1.0, 0.95, 0, 0, 0, Math.PI / 2));
    g.add(mesh(new THREE.TorusGeometry(0.62, 0.24, 16, 48), mat(COLORS.voluteRing), 1.0, 0.95, 0, 0, Math.PI / 2, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.05, 28), mat(COLORS.pipe), 1.0, 2.05, 0));
    g.add(mesh(new THREE.TorusGeometry(0.33, 0.06, 10, 32), mat(COLORS.flange), 1.0, 2.56, 0, Math.PI / 2, 0, 0));
  });

  part('diffuser', [1.35, 0.05, 0], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.14, 32), mat(COLORS.diffuser), 1.38, 0.95, 0, 0, 0, Math.PI / 2));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const vane = mesh(new THREE.BoxGeometry(0.06, 0.24, 0.12), mat(COLORS.diffuser), 1.38, 0.95 + Math.cos(a) * 0.34, Math.sin(a) * 0.34, a, 0, 0);
      g.add(vane);
    }
  });

  part('impeller', [0.95, 0.05, 0], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.26, 20), mat(COLORS.hub), 1.16, 0.95, 0, 0, 0, Math.PI / 2));
    g.add(mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 28), mat(COLORS.impeller), 1.19, 0.95, 0, 0, 0, Math.PI / 2));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const blade = mesh(new THREE.BoxGeometry(0.16, 0.3, 0.05), mat(COLORS.impeller), 1.12, 0.95 + Math.cos(a) * 0.2, Math.sin(a) * 0.2, a, 0, 0);
      g.add(blade);
    }
  });

  part('seal', [0.5, 0.05, 0], (g) => {
    g.add(mesh(new THREE.TorusGeometry(0.24, 0.07, 10, 32), mat(COLORS.seal, { roughness: 0.8, metalness: 0.2 }), 0.66, 0.95, 0, 0, Math.PI / 2, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.72, 16), mat(0x9aa7ad, { metalness: 0.7, roughness: 0.3 }), 0.34, 0.95, 0, 0, 0, Math.PI / 2));
  });

  part('motor', [-1.2, 0.05, 0], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.7, 0.7, 1.5, 44), mat(COLORS.motor), -0.65, 0.95, 0, 0, 0, Math.PI / 2));
    g.add(mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.12, 40), mat(COLORS.motorCap), 0.07, 0.95, 0, 0, 0, Math.PI / 2));
    g.add(mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.1, 40), mat(COLORS.motorCap), -1.38, 0.95, 0, 0, 0, Math.PI / 2));
    for (let i = 0; i < 9; i++) {
      const x = -1.28 + i * 0.165;
      g.add(mesh(new THREE.TorusGeometry(0.715, 0.022, 8, 44), mat(COLORS.motorFin), x, 0.95, 0, 0, Math.PI / 2, 0));
    }
  });

  part('capacitor', [-0.5, 0.75, 0], (g) => {
    g.add(mesh(new THREE.BoxGeometry(0.46, 0.32, 0.52), mat(COLORS.capacitor, { roughness: 0.6, metalness: 0.2 }), -0.78, 1.81, 0));
    g.add(mesh(new THREE.BoxGeometry(0.48, 0.06, 0.54), mat(COLORS.capStripe), -0.78, 1.81, 0));
  });

  part('fan', [-1.85, 0.05, 0], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.24, 40), mat(COLORS.fan), -1.56, 0.95, 0, 0, 0, Math.PI / 2));
    for (let i = 0; i < 3; i++) {
      g.add(mesh(new THREE.TorusGeometry(0.26 + i * 0.16, 0.02, 6, 28), mat(COLORS.fanGrill), -1.69, 0.95, 0, 0, Math.PI / 2, 0));
    }
  });

  // ---------- state ----------
  const state = {
    theta: 0.62, phi: 1.16, radius: 9.6,
    target: new THREE.Vector3(0.55, 0.92, 0),
    autoRotate: !reduceMotion,
    explode: 0,
    selected: null,
    symptom: null,
    dragging: false, moved: 0, lastX: 0, lastY: 0
  };

  const panel = {
    kicker: document.querySelector('.panel-kicker'),
    name: document.getElementById('part-name'),
    role: document.getElementById('part-role'),
    check: document.getElementById('part-check'),
    patent: document.getElementById('part-patent'),
    patentRow: document.getElementById('patent-row')
  };

  function updateCamera() {
    const t = state.target;
    const sp = Math.sin(state.phi), cp = Math.cos(state.phi);
    camera.position.set(
      t.x + state.radius * sp * Math.sin(state.theta),
      t.y + state.radius * cp,
      t.z + state.radius * sp * Math.cos(state.theta)
    );
    camera.lookAt(t);
  }

  function setExplode(v) {
    state.explode = v;
    for (const id in parts) {
      const g = parts[id];
      g.position.copy(g.userData.explodeDir).multiplyScalar(v * 1.0);
    }
  }

  function paintEmissive() {
    for (const id in parts) {
      const g = parts[id];
      let color = 0x000000, strength = 0;
      if (state.selected === id) { color = 0xffb347; strength = 1.15; }
      else if (state.symptom && SYMPTOMS[state.symptom] && SYMPTOMS[state.symptom].parts.includes(id)) { color = 0xffa63d; strength = 0.5; }
      g.traverse((o) => {
        if (o.isMesh && o.material && o.material.emissive) {
          o.material.emissive.setHex(color);
          o.material.emissiveIntensity = strength;
        }
      });
    }
  }

  function showDefaultPanel() {
    if (!panel.name) return;
    if (panel.kicker) panel.kicker.textContent = state.symptom ? 'Symptom' : 'Part inspector';
    if (state.symptom) {
      const s = SYMPTOMS[state.symptom];
      panel.name.textContent = s.name;
      panel.role.textContent = s.note;
      panel.check.textContent = 'Likely parts: ' + s.parts.map((id) => PART_INFO[id] ? PART_INFO[id].name : id).join(', ') + '.';
    } else {
      panel.name.textContent = 'Click a part of the pump';
      panel.role.textContent = 'Drag to orbit, scroll to zoom. Click any component to see what it does, how it fails, and the patent it is described in.';
      panel.check.textContent = '—';
    }
    if (panel.patent) { panel.patent.textContent = 'Browse the patents'; panel.patent.setAttribute('href', '/patents/'); }
  }

  function selectPart(id) {
    state.selected = id;
    // internal parts sit inside the housings: pop the pump open a little so the highlight is visible
    if ((id === 'impeller' || id === 'diffuser' || id === 'seal' || id === 'basket') && state.explode < 0.05) {
      const ex = document.getElementById('explode');
      if (ex) ex.value = '75';
      setExplode(0.75);
    }
    document.querySelectorAll('.pchip[data-part]').forEach((el) => {
      el.setAttribute('aria-pressed', el.getAttribute('data-part') === id ? 'true' : 'false');
    });
    const info = PART_INFO[id];
    if (!info || !panel.name) { paintEmissive(); return; }
    if (panel.kicker) panel.kicker.textContent = 'Part';
    panel.name.textContent = info.name;
    panel.role.textContent = info.role;
    panel.check.textContent = info.check;
    if (panel.patent) {
      panel.patent.textContent = info.patent[0] + ' — ' + info.patent[1];
      panel.patent.setAttribute('href', 'https://patents.google.com/patent/' + info.patent[0] + '/en');
      panel.patent.setAttribute('target', '_blank');
      panel.patent.setAttribute('rel', 'noopener');
    }
    paintEmissive();
  }

  function setSymptom(id) {
    state.symptom = id;
    state.selected = null;
    document.querySelectorAll('.pchip[data-part]').forEach((el) => el.setAttribute('aria-pressed', 'false'));
    document.querySelectorAll('[data-symptom]').forEach((el) => {
      const on = el.getAttribute('data-symptom') === id;
      if (el.classList.contains('chip')) el.setAttribute('aria-pressed', on ? 'true' : 'false');
      el.classList.toggle('is-on', on);
    });
    showDefaultPanel();
    paintEmissive();
  }

  function clearSymptom() {
    state.symptom = null;
    document.querySelectorAll('.chip[data-symptom]').forEach((el) => { el.setAttribute('aria-pressed', 'false'); el.classList.remove('is-on'); });
    document.querySelectorAll('.pchip[data-part]').forEach((el) => el.setAttribute('aria-pressed', 'false'));
    showDefaultPanel();
    paintEmissive();
  }

  // ---------- picking ----------
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  function pick(ev) {
    const rect = canvas.getBoundingClientRect();
    ndc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(partMeshes, false);
    if (hits.length === 0) { state.selected = null; paintEmissive(); return; }
    let obj = hits[0].object;
    while (obj && !obj.userData.partId) obj = obj.parent;
    if (obj && obj.userData.partId) selectPart(obj.userData.partId);
  }

  canvas.addEventListener('pointerdown', (ev) => {
    state.dragging = true; state.moved = 0; state.lastX = ev.clientX; state.lastY = ev.clientY;
    state.autoRotate = false;
    if (canvas.setPointerCapture) { try { canvas.setPointerCapture(ev.pointerId); } catch (err) {} }
  });
  canvas.addEventListener('pointermove', (ev) => {
    if (!state.dragging) return;
    const dx = ev.clientX - state.lastX, dy = ev.clientY - state.lastY;
    state.lastX = ev.clientX; state.lastY = ev.clientY;
    state.moved += Math.abs(dx) + Math.abs(dy);
    state.theta -= dx * 0.006;
    state.phi = Math.min(1.52, Math.max(0.28, state.phi - dy * 0.005));
    updateCamera();
  });
  const endDrag = (ev) => {
    if (!state.dragging) return;
    state.dragging = false;
    if (state.moved < 6) pick(ev);
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', () => { state.dragging = false; });
  canvas.addEventListener('wheel', (ev) => {
    ev.preventDefault();
    state.radius = Math.min(22, Math.max(6.5, state.radius * (1 + ev.deltaY * 0.0012)));
    updateCamera();
  }, { passive: false });

  // ---------- controls ----------
  const explodeInput = document.getElementById('explode');
  if (explodeInput) explodeInput.addEventListener('input', () => setExplode(Number(explodeInput.value) / 100));

  document.querySelectorAll('.chip[data-symptom]').forEach((btn) => {
    btn.addEventListener('click', () => setSymptom(btn.getAttribute('data-symptom')));
  });

  const resetBtn = document.getElementById('reset-view');
  if (resetBtn) resetBtn.addEventListener('click', () => {
    state.theta = 0.62; state.phi = 1.16; state.radius = 9.6;
    state.selected = null; state.symptom = null; state.autoRotate = !reduceMotion;
    if (explodeInput) explodeInput.value = '0';
    setExplode(0);
    document.querySelectorAll('.chip[data-symptom]').forEach((el) => { el.setAttribute('aria-pressed', 'false'); el.classList.remove('is-on'); });
    document.querySelectorAll('.pchip[data-part]').forEach((el) => el.setAttribute('aria-pressed', 'false'));
    showDefaultPanel();
    paintEmissive();
    updateCamera();
  });

  // ---------- sizing & loop ----------
  function resize() {
    const w = canvas.clientWidth || 640, h = canvas.clientHeight || 420;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas); else window.addEventListener('resize', resize);

  // initial symptom from the page (guide pages pre-select one)
  const holder = document.getElementById('viewer');
  const initial = (holder && holder.getAttribute('data-symptom')) || '';
  document.querySelectorAll('.pchip[data-part]').forEach((btn) => {
    btn.addEventListener('click', () => selectPart(btn.getAttribute('data-part')));
  });

  resize(); setExplode(0); updateCamera();
  if (initial && SYMPTOMS[initial]) setSymptom(initial); else { showDefaultPanel(); selectPart('impeller'); }

  const clock = new THREE.Clock();
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (state.autoRotate && !state.dragging) state.theta += dt * 0.16;
    updateCamera();
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  window.__pump3dReady = true;
  function screenPoint(partId) {
    const g = parts[partId]; if (!g) return null;
    const box = new THREE.Box3().setFromObject(g);
    const c = box.getCenter(new THREE.Vector3());
    c.project(camera);
    const r = canvas.getBoundingClientRect();
    return { x: (c.x * 0.5 + 0.5) * r.width + r.left, y: (-c.y * 0.5 + 0.5) * r.height + r.top };
  }
  window.__pump3d = { selectPart, setSymptom, clearSymptom, state, parts, screenPoint };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
