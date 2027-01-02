/* PoolPump3D heater viewer — Three.js ES module.
   Served as a static asset by the Blood-built site (blood-web). */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const PART_INFO = {
  cabinet: {
    name: 'Cabinet',
    role: 'Sheet-metal jacket with louvered panels. It houses the burner, heat exchanger and controls, and channels air into the combustion chamber.',
    check: 'Keep the louvres clear of leaves and lint. Rust at the base or water stains inside mean a leak to find before it reaches the burner.',
    patent: ['US11649650B2', 'Compact universal gas pool heater — cabinet and layout (2023)']
  },
  vent: {
    name: 'Exhaust vent',
    role: 'The flue at the top of the heater that carries combustion gases outside. Indoor heaters also have a draught hood here.',
    check: 'Check the outlet for nests, leaves or ice. A blocked vent trips the high-limit switches and is a carbon-monoxide hazard.',
    patent: ['US5201307A', 'Insulated firebox for pool or spa heaters (1993)']
  },
  blower: {
    name: 'Combustion blower',
    role: 'On forced-draft heaters a blower pushes air into the burner canister so the gas burns cleanly and exhaust leaves through the vent.',
    check: 'If the blower does not spin, an air switch keeps the gas valve closed. Check for debris, a failed motor or a stuck fan.',
    patent: ['US11649650B2', 'Combustion blower feeding the burner (2023)']
  },
  exchanger: {
    name: 'Heat exchanger',
    role: 'A bundle of copper or cupronickel tubes above the burner. Hot gas passes over the tubes and heats the pool water running inside them.',
    check: 'Scale or soot cuts the heat output; a pinhole leaks water into the cabinet. Descale or replace.',
    patent: ['US4501232A', 'Pool or spa water heater — tube heat exchanger (1985)']
  },
  burner: {
    name: 'Burner tray',
    role: 'The burners where gas mixes with air and burns in a line under the heat exchanger.',
    check: 'Look for rust, blocked ports, soot or flame rolling out of the burner. Clean or replace the tray; a rusty tray usually means a leak above.',
    patent: ['US4501232A', 'Gas burner beneath the combustion chamber (1985)']
  },
  gas_valve: {
    name: 'Gas valve',
    role: 'The valve that opens when the control calls for heat, and regulates gas pressure into the burner manifold.',
    check: 'Confirm the knob is ON and the supply valve open. No gas at the burner? Check the valve, the orifice and inlet pressure — gas work needs a licensed tech.',
    patent: ['US11649650B2', 'Gas valve inlet, body and outlet (2023)']
  },
  igniter: {
    name: 'Igniter & flame sensor',
    role: 'The igniter lights the gas at the burner; the flame sensor proves the flame is there and shuts the gas valve if it is not.',
    check: 'A hot-surface igniter should glow through the sight glass. No glow = igniter or control; flame dies after a few seconds = flame sensor.',
    patent: ['US11649650B2', 'Igniter and flame sensor mounted with the burner (2023)']
  },
  pressure_switch: {
    name: 'Water pressure switch',
    role: 'A safety switch that closes only when the pump is moving water. Wired in series with the thermostat, it blocks the heater when flow stops.',
    check: 'Pump running and filter clean? If the switch stays open, clean the filter, open the valves, then test the switch and its tube.',
    patent: ['US4368549A', 'Pool heater control with pressure switch (1983)']
  },
  high_limit: {
    name: 'High-limit switch',
    role: 'A temperature limit switch that opens when the water inside the heater gets too hot — low flow, a blocked flue or a failed bypass.',
    check: 'Many are manual reset. Find out why it tripped (filter, valves, vent) before you reset it; never bypass it.',
    patent: ['US6981650B2', 'Pool/spa heater high-temperature limit switches (2005)']
  },
  bypass: {
    name: 'Bypass / thermal regulator',
    role: 'A flow-control valve that lets part of the water bypass the heat exchanger to keep flow up and the temperature rise in check.',
    check: 'A bypass stuck open leaves the water colder than the set point. Replace a worn regulator cartridge.',
    patent: ['US9074383B2', 'Flow control and heat-rise control for water heaters (2015)']
  },
  control: {
    name: 'Control board & thermostat',
    role: 'Reads the temperature sensor, shows the error code and switches the gas valve, blower and igniter in sequence.',
    check: 'Check the set point, mode and error code first. No display with power on points to the board, fuse or transformer.',
    patent: ['US20030168516A1', 'Integrated pool heater control system (2003)']
  },
  unions: {
    name: 'Water inlet & outlet',
    role: 'The PVC unions and header where pool water enters and leaves the heat exchanger. The header feeds a row of tube inlets and outlets.',
    check: 'A leak at a union is usually its O-ring — hand-tighten, grease or replace the ring.',
    patent: ['US5318007A', 'Heat exchanger manifold for pool or spa heaters (1994)']
  },
  drain: {
    name: 'Drain plug',
    role: 'A plug at the bottom of the water header that lets you drain the heater for winter.',
    check: 'A weeping plug is a missing or perished gasket; refit with a new gasket after winter.',
    patent: ['US6295980B1', 'Composite polymer manifold for water heating unit (2001)']
  }
};

const SYMPTOMS = {
  noheat: {
    name: 'Not heating',
    parts: ['gas_valve', 'igniter', 'exchanger', 'pressure_switch', 'high_limit', 'bypass', 'control'],
    note: 'It runs but the water stays cold: gas, ignition, flow, a tripped limit or a stuck bypass.'
  },
  leak: {
    name: 'Leaking',
    parts: ['exchanger', 'unions', 'bypass', 'drain'],
    note: 'Water inside the cabinet means the heat exchanger; a drip at the pipes is usually a union O-ring.'
  },
  wonstart: {
    name: 'Won’t turn on',
    parts: ['control', 'pressure_switch', 'high_limit', 'gas_valve', 'igniter', 'blower'],
    note: 'No display, no fan or no click: power, a safety switch, the blower or the gas supply.'
  }
};

const COLORS = {
  glass: 0x9fe8ff, cabinet: 0x25516b, cabinetDark: 0x153649, cabinetTrim: 0x3f86ab,
  copper: 0xc97b3c, copperDark: 0x9a5b28, copperLight: 0xe0a15e, brass: 0xd9b25c,
  burner: 0x8f6b4a, burnerDark: 0x5b4630, valve: 0x6a7f92, valveKnob: 0xccd6df,
  igniter: 0xffc37a, sensor: 0xcdd6dd, switch: 0x3a6d88, switchCap: 0x89c4dd,
  bypass: 0x7ea8bc, control: 0x1f3d52, display: 0x1ec8ff, pvc: 0xd7dde0,
  pvcDark: 0xa9b3ba, floor: 0x0b2434
};

function start() {
  const canvas = document.getElementById('heater-canvas');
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
  part('cabinet', [0, -0.25, 0], (g) => {
    g.add(mesh(new THREE.BoxGeometry(3.3, 0.14, 2.3), mat(COLORS.cabinetDark, { metalness: 0.2, roughness: 0.75 }), 0, 0.07, 0));
    g.add(mesh(new THREE.BoxGeometry(3.3, 0.1, 2.3), mat(COLORS.cabinetTrim), 0, 2.96, 0));
    for (const x of [-1.56, 1.56]) for (const z of [-1.06, 1.06]) {
      g.add(mesh(new THREE.BoxGeometry(0.13, 2.8, 0.13), mat(COLORS.cabinet), x, 1.48, z));
    }
    g.add(mesh(new THREE.BoxGeometry(3.0, 2.7, 0.05), mat(COLORS.cabinetDark, { metalness: 0.2, roughness: 0.7 }), 0, 1.48, -1.08));
    const glass = mat(COLORS.glass, { transparent: true, opacity: 0.12, roughness: 0.15, metalness: 0.0, depthWrite: false, side: THREE.DoubleSide });
    g.add(mesh(new THREE.BoxGeometry(0.04, 2.6, 2.05), glass, -1.6, 1.48, 0));
    g.add(mesh(new THREE.BoxGeometry(0.04, 2.6, 2.05), glass, 1.6, 1.48, 0));
  });

  part('vent', [0, 1.1, 0], (g) => {
    g.add(mesh(new THREE.BoxGeometry(1.5, 0.34, 1.15), mat(COLORS.cabinet), 0, 3.18, 0));
    for (let i = 0; i < 5; i++) {
      g.add(mesh(new THREE.BoxGeometry(1.34, 0.045, 0.09), mat(COLORS.cabinetTrim), 0, 3.06 + i * 0.07, -0.42 + i * 0.21));
    }
    g.add(mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.18, 32), mat(COLORS.cabinetDark), 0, 3.42, 0));
  });

  part('blower', [-0.65, 0.55, -0.35], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.5, 32), mat(COLORS.valve), -0.95, 2.52, -0.55, 0, 0, Math.PI / 2));
    g.add(mesh(new THREE.BoxGeometry(0.32, 0.28, 0.42), mat(COLORS.valve), -0.55, 2.36, -0.55));
    g.add(mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 24), mat(COLORS.valveKnob), -1.24, 2.52, -0.55, 0, 0, Math.PI / 2));
  });

  part('exchanger', [0, 0.25, -0.1], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.7, 24), mat(COLORS.copper), 0, 2.44, -0.42, 0, 0, Math.PI / 2));
    g.add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.7, 24), mat(COLORS.copper), 0, 1.1, -0.42, 0, 0, Math.PI / 2));
    for (let i = 0; i < 7; i++) {
      const x = -1.0 + i * 0.33;
      for (const z of [-0.42, 0, 0.42]) {
        g.add(mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.34, 12), mat(COLORS.copperLight, { metalness: 0.55, roughness: 0.35 }), x, 1.77, z));
      }
    }
    g.add(mesh(new THREE.BoxGeometry(2.52, 0.16, 1.1), mat(COLORS.copperDark), 0, 2.5, 0));
    g.add(mesh(new THREE.BoxGeometry(2.52, 0.16, 1.1), mat(COLORS.copperDark), 0, 1.04, 0));
  });

  part('burner', [0, -0.28, 0.35], (g) => {
    g.add(mesh(new THREE.BoxGeometry(2.5, 0.09, 1.5), mat(COLORS.burnerDark), 0, 0.36, 0));
    for (let i = 0; i < 4; i++) {
      g.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.45, 16), mat(COLORS.burner), -0.9 + i * 0.6, 0.52, 0, Math.PI / 2, 0, 0));
    }
  });

  part('gas_valve', [0.95, -0.1, 0.35], (g) => {
    g.add(mesh(new THREE.BoxGeometry(0.55, 0.42, 0.5), mat(COLORS.valve), 1.18, 0.56, 0.62));
    g.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.7, 16), mat(COLORS.valveKnob), 1.82, 0.56, 0.62, 0, 0, Math.PI / 2));
    g.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 16), mat(COLORS.valveKnob), 1.18, 0.56, 0.92, Math.PI / 2, 0, 0));
    g.add(mesh(new THREE.BoxGeometry(0.09, 0.12, 0.55), mat(COLORS.valve), 0.9, 0.56, 0.3));
  });

  part('igniter', [0.25, -0.45, 0.5], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.36, 12), mat(COLORS.igniter), 0.38, 0.56, 0.5));
    g.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.4, 10), mat(COLORS.sensor), -0.32, 0.58, 0.5));
    g.add(mesh(new THREE.BoxGeometry(0.9, 0.05, 0.08), mat(COLORS.valve), 0.03, 0.38, 0.5));
  });

  part('pressure_switch', [0.45, 0.35, 0.45], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 20), mat(COLORS.switch), 1.12, 1.1, 0.66, 0, 0, Math.PI / 2));
    g.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.16, 12), mat(COLORS.switchCap), 1.04, 1.1, 0.66, 0, 0, Math.PI / 2));
    g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 8), mat(COLORS.switchCap), 1.12, 1.2, 0.66));
  });

  part('high_limit', [0.05, 0.5, 0.1], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 20), mat(COLORS.switch), 0.55, 2.6, 0.25));
    g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 12), mat(COLORS.switchCap), 0.55, 2.67, 0.25));
  });

  part('bypass', [-0.5, -0.35, 0.4], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.5, 20), mat(COLORS.bypass), -0.85, 1.1, 0.72, 0, 0, Math.PI / 2));
    g.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.62, 12), mat(COLORS.copperDark), -0.85, 1.1, 0.72, 0, 0, Math.PI / 2));
  });

  part('control', [0, 0.45, 0.95], (g) => {
    g.add(mesh(new THREE.BoxGeometry(0.95, 0.45, 0.12), mat(COLORS.control), 0, 2.72, 1.03));
    g.add(mesh(new THREE.BoxGeometry(0.42, 0.2, 0.03), mat(COLORS.display, { emissive: 0x1ec8ff, emissiveIntensity: 0.9 }), -0.12, 2.74, 1.1));
    g.add(mesh(new THREE.BoxGeometry(0.2, 0.08, 0.03), mat(COLORS.valveKnob), 0.26, 2.72, 1.1));
    g.add(mesh(new THREE.BoxGeometry(0.06, 0.14, 0.06), mat(COLORS.valve), 0.4, 2.59, 1.03));
  });

  part('unions', [0.85, -0.25, 0.45], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.62, 20), mat(COLORS.pvc), -0.8, 0.86, 1.2, Math.PI / 2, 0, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.62, 20), mat(COLORS.pvc), 0.35, 0.86, 1.2, Math.PI / 2, 0, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.14, 20), mat(COLORS.pvcDark), -0.8, 0.86, 1.05, Math.PI / 2, 0, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.14, 20), mat(COLORS.pvcDark), 0.35, 0.86, 1.05, Math.PI / 2, 0, 0));
  });

  part('drain', [0.2, -0.45, 0.35], (g) => {
    g.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.2, 16), mat(COLORS.pvcDark), 0.35, 0.7, 1.2, Math.PI / 2, 0, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 16), mat(COLORS.valveKnob), 0.35, 0.7, 1.32, Math.PI / 2, 0, 0));
  });

  // ---------- state ----------
  const state = {
    theta: 0.62, phi: 1.15, radius: 10.4,
    target: new THREE.Vector3(0, 1.55, 0),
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
      panel.name.textContent = 'Click a part of the heater';
      panel.role.textContent = 'Drag to orbit, scroll to zoom. Click any component to see what it does, how it fails, and the patent it is described in.';
      panel.check.textContent = '—';
    }
    if (panel.patent) { panel.patent.textContent = 'Browse the patents'; panel.patent.setAttribute('href', '/patents/'); }
  }

  function selectPart(id) {
    state.selected = id;
    // internal parts sit inside the housings: pop the pump open a little so the highlight is visible
    if ((id === 'exchanger' || id === 'burner' || id === 'gas_valve' || id === 'igniter' || id === 'bypass' || id === 'pressure_switch') && state.explode < 0.05) {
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
    state.theta = 0.62; state.phi = 1.15; state.radius = 10.4;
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
  if (initial && SYMPTOMS[initial]) setSymptom(initial); else { showDefaultPanel(); selectPart('exchanger'); }

  const clock = new THREE.Clock();
  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (state.autoRotate && !state.dragging) state.theta += dt * 0.16;
    updateCamera();
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  window.__heater3dReady = true;
  function screenPoint(partId) {
    const g = parts[partId]; if (!g) return null;
    const box = new THREE.Box3().setFromObject(g);
    const c = box.getCenter(new THREE.Vector3());
    c.project(camera);
    const r = canvas.getBoundingClientRect();
    return { x: (c.x * 0.5 + 0.5) * r.width + r.left, y: (-c.y * 0.5 + 0.5) * r.height + r.top };
  }
  window.__heater3d = { selectPart, setSymptom, clearSymptom, state, parts, screenPoint };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
