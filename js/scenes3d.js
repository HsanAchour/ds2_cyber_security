/**
 * Realistic 3D WebGL Engine & Interactive 3D Charts
 * Uses Three.js r158 with procedural studio reflections, raycasting tooltips, and drag-to-orbit
 */
window.Scene3D = (function () {
  let renderer, scene, camera, clock;
  let currentGroup = null;
  let stageGroup = null; // rotatable by user drag
  let currentSceneKey = '';
  let bgParticles = null;
  let gridHelper = null;
  let raycaster = new THREE.Raycaster();
  let pointer = new THREE.Vector2(-99, -99);
  let interactables = [];
  let hoveredObj = null;
  let tooltipEl = null;

  let mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let drag = { active: false, sx: 0, sy: 0, rotY: 0, rotX: 0, targetRotY: 0, targetRotX: 0 };
  let camTarget = { x: 0, y: 0.4, z: 12 };
  let camLook = { x: 0, y: 0, z: 0 };
  let animCallbacks = [];
  let interactiveState = {
    tampered: false,
    bobCheat: false,
    highlightLayer: -1,
    byteFlipped: false
  };

  const COLORS = {
    verm: 0xE4572E,
    must: 0xF2C14E,
    teal: 0x2DD4BF,
    indigo: 0x6366F1,
    lilac: 0xB9A6FF,
    emerald: 0x10B981,
    rose: 0xF43F5E,
    dark: 0x07060B,
    lightBg: 0xF5F0E8
  };

  function createStudioEnvMap() {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x090710);

    const panels = [
      { pos: [0, 8, 0], rot: [Math.PI / 2, 0, 0], col: 0xffe4b5, w: 16, h: 16 },
      { pos: [-10, 2, 4], rot: [0, Math.PI / 2, 0], col: 0xff7b54, w: 12, h: 10 },
      { pos: [10, 3, -2], rot: [0, -Math.PI / 2, 0], col: 0x38bdf8, w: 12, h: 10 },
      { pos: [0, -6, 6], rot: [-Math.PI / 2, 0, 0], col: 0x312e81, w: 16, h: 16 }
    ];
    panels.forEach(p => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(p.w, p.h),
        new THREE.MeshBasicMaterial({ color: p.col, side: THREE.DoubleSide })
      );
      m.position.set(...p.pos);
      m.rotation.set(...p.rot);
      envScene.add(m);
    });

    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  function init() {
    tooltipEl = document.getElementById('tooltip3d');
    const canvas = document.getElementById('gl');
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(COLORS.dark, 0.022);
    scene.environment = createStudioEnvMap();

    camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0.5, 12);

    clock = new THREE.Clock();

    // Rich 3-point studio lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.2);
    keyLight.position.set(8, 14, 10);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(COLORS.verm, 3.2, 40);
    rimLight.position.set(-8, -2, 6);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(COLORS.teal, 2.6, 40);
    fillLight.position.set(9, 5, -4);
    scene.add(fillLight);

    buildParticles();
    buildFloorGrid();

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    animate();
  }

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function onMouseDown(e) {
    if (e.target.closest('button, input, .glass, #ctrl, #drawer, #help, #brand')) return;
    drag.active = true;
    drag.sx = e.clientX;
    drag.sy = e.clientY;
  }

  function onMouseUp() {
    drag.active = false;
  }

  function onMouseMove(e) {
    mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;

    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

    if (drag.active) {
      const dx = e.clientX - drag.sx;
      const dy = e.clientY - drag.sy;
      drag.sx = e.clientX;
      drag.sy = e.clientY;
      drag.targetRotY += dx * 0.008;
      drag.targetRotX = Math.max(-0.55, Math.min(0.55, drag.targetRotX + dy * 0.006));
    }

    if (tooltipEl && tooltipEl.classList.contains('show')) {
      tooltipEl.style.left = e.clientX + 'px';
      tooltipEl.style.top = e.clientY + 'px';
    }
  }

  function buildParticles() {
    const count = 360;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color(COLORS.must);
    const c2 = new THREE.Color(COLORS.teal);
    const c3 = new THREE.Color(COLORS.verm);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 36;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 22 - 5;
      const pick = i % 3 === 0 ? c1 : (i % 3 === 1 ? c2 : c3);
      col[i * 3] = pick.r;
      col[i * 3 + 1] = pick.g;
      col[i * 3 + 2] = pick.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    bgParticles = new THREE.Points(geo, new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    }));
    scene.add(bgParticles);
  }

  function buildFloorGrid() {
    gridHelper = new THREE.GridHelper(52, 40, 0x4c3a6e, 0x181226);
    gridHelper.position.y = -4.3;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.35;
    scene.add(gridHelper);
  }

  function makeLabel(text, opts = {}) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const fontSize = opts.fontSize || 34;
    const font = `800 ${fontSize}px Manrope, Segoe UI, sans-serif`;
    ctx.font = font;
    const padX = 22, padY = 12;
    const metrics = ctx.measureText(text);
    canvas.width = Math.ceil(metrics.width + padX * 2);
    canvas.height = Math.ceil(fontSize * 1.4 + padY * 2);

    if (opts.bg !== false) {
      ctx.fillStyle = opts.bg || 'rgba(12, 10, 20, 0.85)';
      roundRect(ctx, 2, 2, canvas.width - 4, canvas.height - 4, 12);
      ctx.fill();
      ctx.strokeStyle = opts.border || 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    ctx.font = font;
    ctx.fillStyle = opts.color || '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    const scale = opts.scale || 0.01;
    sprite.scale.set(canvas.width * scale, canvas.height * scale, 1);
    return sprite;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Realistic Crystal Glass Cube with glowing inner core
  function createCrystalCube(size = 1.4, glowColor = COLORS.must) {
    const grp = new THREE.Group();
    const outerGeo = new THREE.BoxGeometry(size, size, size);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0xeef2ff,
      metalness: 0.05,
      roughness: 0.06,
      transmission: 0.72,
      ior: 1.52,
      thickness: 1.2,
      transparent: true,
      opacity: 0.88,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 2.0
    });
    grp.add(new THREE.Mesh(outerGeo, outerMat));

    const edges = new THREE.EdgesGeometry(outerGeo);
    const edgeMat = new THREE.LineBasicMaterial({ color: glowColor, transparent: true, opacity: 0.9 });
    grp.add(new THREE.LineSegments(edges, edgeMat));

    const coreGeo = new THREE.BoxGeometry(size * 0.46, size * 0.46, size * 0.46);
    const coreMat = new THREE.MeshStandardMaterial({
      color: glowColor,
      emissive: glowColor,
      emissiveIntensity: 1.2,
      roughness: 0.18,
      metalness: 0.3
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    grp.add(core);
    grp.userData.core = core;
    grp.userData.edgeMat = edgeMat;
    return grp;
  }

  // Helper: 3D Glossy Chart Pedestal & Axes
  function createChartStage(w, d, h, xLabel, yLabel) {
    const stage = new THREE.Group();
    // Glossy dark baseplate
    const baseGeo = new THREE.BoxGeometry(w, 0.18, d);
    const baseMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f0c1a,
      metalness: 0.4,
      roughness: 0.18,
      clearcoat: 1.0,
      envMapIntensity: 1.4
    });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = -0.1;
    stage.add(base);

    const border = new THREE.LineSegments(
      new THREE.EdgesGeometry(baseGeo),
      new THREE.LineBasicMaterial({ color: COLORS.lilac, transparent: true, opacity: 0.35 })
    );
    border.position.y = -0.1;
    stage.add(border);

    // Subtle gridlines on back wall
    for (let i = 1; i <= 4; i++) {
      const y = (h / 4) * i;
      const pts = [new THREE.Vector3(-w / 2 + 0.3, y, -d / 2 + 0.1), new THREE.Vector3(w / 2 - 0.3, y, -d / 2 + 0.1)];
      stage.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14 })
      ));
    }

    // Y Axis tube
    const yAxis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, h, 12),
      new THREE.MeshBasicMaterial({ color: COLORS.lilac })
    );
    yAxis.position.set(-w / 2 + 0.3, h / 2, -d / 2 + 0.1);
    stage.add(yAxis);

    if (yLabel) {
      const yl = makeLabel(yLabel, { scale: 0.0072, color: '#B9A6FF', bg: 'rgba(12,10,20,0.75)' });
      yl.position.set(-w / 2 + 0.3, h + 0.48, -d / 2 + 0.1);
      stage.add(yl);
    }
    if (xLabel) {
      const xl = makeLabel(xLabel, { scale: 0.0072, color: '#B9A6FF', bg: 'rgba(12,10,20,0.75)' });
      xl.position.set(0, -0.75, d / 2);
      stage.add(xl);
    }
    return stage;
  }

  function registerHover(mesh, title, detail) {
    mesh.userData.hoverTitle = title;
    mesh.userData.hoverDetail = detail;
    mesh.userData.baseEmissive = mesh.material.emissiveIntensity || 0.45;
    interactables.push(mesh);
  }

  function clearCurrent() {
    if (currentGroup) {
      scene.remove(currentGroup);
      currentGroup.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
          else obj.material.dispose();
        }
      });
    }
    animCallbacks = [];
    interactables = [];
    hoveredObj = null;
    if (tooltipEl) tooltipEl.classList.remove('show');
    drag.rotX = 0; drag.rotY = 0; drag.targetRotX = 0; drag.targetRotY = 0;

    currentGroup = new THREE.Group();
    stageGroup = new THREE.Group();
    currentGroup.add(stageGroup);
    scene.add(currentGroup);
  }

  function setTheme(isLight) {
    if (isLight) {
      scene.background = new THREE.Color(COLORS.lightBg);
      scene.fog.color.setHex(COLORS.lightBg);
      scene.fog.density = 0.016;
      if (gridHelper) gridHelper.material.opacity = 0.12;
    } else {
      scene.background = new THREE.Color(COLORS.dark);
      scene.fog.color.setHex(COLORS.dark);
      scene.fog.density = 0.022;
      if (gridHelper) gridHelper.material.opacity = 0.35;
    }
  }

  // =========================================================
  // SCENE BUILDERS (Strictly aligned to PowerPoint slides)
  // =========================================================

  function buildAmbientCyber() {
    camTarget = { x: 0, y: 0.3, z: 12 };
    // Clean, calm cyber rings in deep background so text/code slides stay crystal clear
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(6.5, 0.02, 12, 90),
      new THREE.MeshBasicMaterial({ color: COLORS.indigo, transparent: true, opacity: 0.18 })
    );
    ring.position.set(2.5, 0, -6);
    stageGroup.add(ring);

    animCallbacks.push((t) => {
      ring.rotation.x = Math.sin(t * 0.2) * 0.3 + 0.6;
      ring.rotation.y = t * 0.1;
    });
  }

  function buildBlockchainHero(isFinale = false) {
    camTarget = { x: 0, y: 0.4, z: 12.2 };
    // Positioned cleanly on the right for Slide 1 so it NEVER overlaps left text!
    stageGroup.position.set(isFinale ? 0 : 3.1, isFinale ? 1.85 : 0.0, isFinale ? -2.2 : 0);
    if (isFinale) stageGroup.scale.setScalar(0.75);

    const blocks = [];
    const colors = [COLORS.must, COLORS.verm, COLORS.must, COLORS.teal];
    for (let i = 0; i < 4; i++) {
      const b = createCrystalCube(1.38, colors[i]);
      // Isometric diagonal progression like the PPTX cover image!
      b.position.set((i - 1.5) * 2.15, (i - 1.5) * 0.65, (i - 1.5) * -0.95);
      b.rotation.set(0.32, 0.72, 0.08);
      stageGroup.add(b);
      blocks.push(b);

      if (i > 0) {
        const linkGeo = new THREE.TorusGeometry(0.42, 0.075, 18, 40);
        const linkMat = new THREE.MeshStandardMaterial({
          color: COLORS.must,
          emissive: COLORS.verm,
          emissiveIntensity: 0.85,
          metalness: 0.9,
          roughness: 0.15
        });
        const link = new THREE.Mesh(linkGeo, linkMat);
        link.position.lerpVectors(blocks[i - 1].position, b.position, 0.5);
        link.lookAt(b.position);
        stageGroup.add(link);
      }
    }

    // Glowing circuit trace lines beneath the chain
    for (let j = -1; j <= 1; j++) {
      const pts = [
        new THREE.Vector3(-4.5, -2.1 + j * 0.25, 1.5),
        new THREE.Vector3(0, -1.2 + j * 0.25, 0),
        new THREE.Vector3(4.5, -0.3 + j * 0.25, -1.5)
      ];
      stageGroup.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: j === 0 ? COLORS.must : COLORS.indigo, transparent: true, opacity: 0.4 })
      ));
    }

    animCallbacks.push((t) => {
      blocks.forEach((b, idx) => {
        b.position.y = (idx - 1.5) * 0.65 + Math.sin(t * 1.2 + idx * 1.1) * 0.18;
        b.rotation.y = 0.72 + Math.sin(t * 0.4 + idx) * 0.12;
      });
    });
  }

  function buildP2PLedger() {
    camTarget = { x: 0, y: 0.2, z: 12.4 };
    stageGroup.position.set(3.35, 0.05, 0);
    stageGroup.scale.setScalar(0.86);

    const nodes = [
      { name: 'Nœud · Tunis', info: 'Copie valide (Alice → Carole : 15 ✓)', pos: [-2.3, 1.9, 0.4], color: COLORS.teal },
      { name: 'Nœud · Paris', info: 'Copie valide (Alice → Carole : 15 ✓)', pos: [2.3, 1.9, -0.4], color: COLORS.indigo },
      { name: 'Nœud · Tokyo', info: 'Copie valide (Alice → Carole : 15 ✓)', pos: [-2.3, -1.9, -0.4], color: COLORS.teal },
      { name: 'Nœud · Bob (Tricheur)', info: 'Tente de falsifier 250 → 2500', pos: [2.3, -1.9, 0.4], color: COLORS.verm }
    ];

    const meshes = [];
    nodes.forEach((n) => {
      const grp = new THREE.Group();
      grp.position.set(...n.pos);
      const sphere = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.62, 2),
        new THREE.MeshPhysicalMaterial({
          color: n.color,
          emissive: n.color,
          emissiveIntensity: 0.55,
          roughness: 0.15,
          metalness: 0.4,
          clearcoat: 1.0
        })
      );
      registerHover(sphere, n.name, n.info);
      grp.add(sphere);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.92, 0.03, 12, 48),
        new THREE.MeshBasicMaterial({ color: n.color, transparent: true, opacity: 0.55 })
      );
      grp.add(ring);

      const lbl = makeLabel(n.name, { scale: 0.0085, border: '#' + n.color.toString(16).padStart(6, '0') });
      lbl.position.set(0, 1.15, 0);
      grp.add(lbl);

      stageGroup.add(grp);
      meshes.push({ grp, sphere, ring, baseColor: n.color });
    });

    // Central Diffusion P2P hub
    const hub = createCrystalCube(0.85, COLORS.must);
    stageGroup.add(hub);
    const hubLbl = makeLabel('Diffusion P2P', { scale: 0.0075, color: '#F2C14E' });
    hubLbl.position.set(0, -0.85, 0);
    hub.add(hubLbl);

    nodes.forEach((n) => {
      const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(...n.pos)];
      stageGroup.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: n.color, transparent: true, opacity: 0.35 })
      ));
    });

    const pkt = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), new THREE.MeshBasicMaterial({ color: COLORS.teal }));
    stageGroup.add(pkt);

    animCallbacks.push((t) => {
      hub.rotation.y = t * 0.6;
      meshes.forEach((m, i) => {
        m.sphere.rotation.y = t * 0.6 + i;
        m.ring.rotation.x = t * 0.5 + i;
        if (i === 3 && interactiveState.bobCheat) {
          m.sphere.material.emissive.setHex(COLORS.rose);
          m.sphere.material.emissiveIntensity = 1.5 + Math.sin(t * 10) * 0.5;
          m.grp.scale.setScalar(1.22);
        } else {
          m.sphere.material.emissive.setHex(m.baseColor);
          m.grp.scale.setScalar(1.0);
        }
      });

      const prog = (t * 0.65) % 1;
      if (interactiveState.bobCheat) {
        pkt.material.color.setHex(COLORS.rose);
        const p0 = new THREE.Vector3(...nodes[3].pos);
        const bounce = prog < 0.5 ? prog * 2 : (1 - prog) * 2;
        pkt.position.lerpVectors(p0, new THREE.Vector3(0, 0, 0), bounce * 0.75);
      } else {
        pkt.material.color.setHex(COLORS.teal);
        const p1 = new THREE.Vector3(...nodes[Math.floor((t * 0.65) % 3)].pos);
        pkt.position.lerpVectors(new THREE.Vector3(0, 0, 0), p1, prog);
      }
    });
  }

  function buildBlockAnatomy() {
    camTarget = { x: 0, y: 0.2, z: 12.0 };
    stageGroup.position.set(2.9, 0.1, 0);

    const layers = [
      { name: 'version (4 o / 32 bits)', desc: 'Numéro de version des règles', color: 0x7E6B8F, h: 0.42 },
      { name: 'previousBlockHash (32 o)', desc: 'Empreinte du bloc précédent', color: 0x334155, h: 0.52 },
      { name: 'merkleRootHash (32 o)', desc: 'Racine des transactions', color: COLORS.indigo, h: 0.52 },
      { name: 'time (4 o)', desc: 'Horodatage Unix en secondes', color: COLORS.teal, h: 0.42 },
      { name: 'bits (4 o)', desc: 'Cible de difficulté compacte', color: COLORS.must, h: 0.42 },
      { name: 'nonce (4 o LE)', desc: 'Compteur cherché par les mineurs', color: COLORS.verm, h: 0.42 },
      { name: 'Transactions + Merkle (Corps)', desc: 'Ensemble des transactions du bloc', color: 0xD6CEC0, h: 1.05 }
    ];

    const slabs = [];
    let yCursor = 2.6;
    layers.forEach((l, idx) => {
      const geo = new THREE.BoxGeometry(3.2, l.h, 2.0);
      const mat = new THREE.MeshPhysicalMaterial({
        color: l.color,
        emissive: l.color,
        emissiveIntensity: 0.28,
        roughness: 0.18,
        metalness: 0.25,
        clearcoat: 0.9,
        transparent: true,
        opacity: 0.92
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = yCursor - l.h / 2;
      registerHover(mesh, l.name, l.desc);
      stageGroup.add(mesh);

      mesh.add(new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 })
      ));

      const lbl = makeLabel(l.name, { scale: 0.008 });
      lbl.position.set(2.7, 0, 0);
      mesh.add(lbl);

      slabs.push({ mesh, baseY: mesh.position.y, idx });
      yCursor -= (l.h + (idx === 5 ? 0.38 : 0.18));
    });

    animCallbacks.push((t) => {
      slabs.forEach((s) => {
        const isHi = interactiveState.highlightLayer === s.idx || hoveredObj === s.mesh;
        s.mesh.position.x = THREE.MathUtils.lerp(s.mesh.position.x, isHi ? -0.45 : 0, 0.14);
        s.mesh.position.y = s.baseY + Math.sin(t * 1.4 + s.idx * 0.5) * 0.035;
        s.mesh.material.emissiveIntensity = isHi ? 0.9 : 0.28;
      });
    });
  }

  function buildMerkleDomino() {
    camTarget = { x: 0, y: 0.2, z: 12.6 };
    stageGroup.position.set(3.55, 0.0, 0);
    stageGroup.scale.setScalar(0.84);

    const blocks = [];
    for (let i = 0; i < 4; i++) {
      const b = createCrystalCube(1.2, i === 0 ? COLORS.teal : COLORS.indigo);
      b.position.set((i - 1.5) * 2.05, -0.5, 0);
      stageGroup.add(b);
      const lbl = makeLabel(`Bloc ${i}`, { scale: 0.0085 });
      lbl.position.set(0, 1.05, 0);
      b.add(lbl);
      blocks.push(b);
    }

    const mRoot = createCrystalCube(0.72, COLORS.must);
    mRoot.position.set(0, 2.2, 0);
    stageGroup.add(mRoot);
    const mLbl = makeLabel('merkleRootHash', { scale: 0.008, color: '#F2C14E' });
    mLbl.position.set(0, 0.75, 0);
    mRoot.add(mLbl);

    animCallbacks.push((t) => {
      mRoot.rotation.y = t * 0.8;
      blocks.forEach((b, i) => {
        if (interactiveState.tampered && i >= 1) {
          b.userData.core.material.color.setHex(COLORS.rose);
          b.userData.core.material.emissive.setHex(COLORS.rose);
          b.userData.edgeMat.color.setHex(COLORS.rose);
          b.rotation.z = THREE.MathUtils.lerp(b.rotation.z, -0.28 * i, 0.08);
          b.position.y = THREE.MathUtils.lerp(b.position.y, -0.5 - i * 0.35, 0.08);
        } else {
          const col = i === 0 ? COLORS.teal : COLORS.indigo;
          b.userData.core.material.color.setHex(col);
          b.userData.core.material.emissive.setHex(col);
          b.userData.edgeMat.color.setHex(col);
          b.rotation.z = THREE.MathUtils.lerp(b.rotation.z, 0, 0.1);
          b.position.y = -0.5 + Math.sin(t * 1.3 + i) * 0.1;
        }
        b.rotation.y = t * 0.35;
      });
    });
  }

  function buildPowCharts3D() {
    camTarget = { x: 0, y: 1.2, z: 14.8 };
    stageGroup.position.set(0, -1.85, 0);
    stageGroup.scale.setScalar(0.86);

    const leftStage = createChartStage(6.4, 2.2, 4.6, 'Nb de zéros hexa (1 → 6)', 'Essais moyens (log)');
    leftStage.position.set(-3.45, 0, 0);
    stageGroup.add(leftStage);

    const leftData = [
      { lbl: '1 zéro', val: '16 essais', short: '16', h: 0.8, col: COLORS.teal },
      { lbl: '2 zéros', val: '256 essais', short: '256', h: 1.5, col: COLORS.teal },
      { lbl: '3 zéros', val: '4 096 essais', short: '4 096', h: 2.2, col: COLORS.indigo },
      { lbl: '4 zéros', val: '65 536 essais', short: '65 536', h: 2.95, col: COLORS.indigo },
      { lbl: '5 zéros', val: '1 048 576 essais', short: '1.05 M', h: 3.7, col: COLORS.verm },
      { lbl: '6 zéros', val: '16 777 216 essais', short: '16.7 M', h: 4.4, col: 0x991B1B }
    ];

    const bars = [];
    leftData.forEach((d, i) => {
      const x = -2.4 + i * 0.96;
      const geo = new THREE.BoxGeometry(0.62, 1, 0.62);
      geo.translate(0, 0.5, 0);
      const mat = new THREE.MeshPhysicalMaterial({
        color: d.col, emissive: d.col, emissiveIntensity: 0.42, roughness: 0.15, metalness: 0.35, clearcoat: 1.0
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, 0, 0);
      mesh.scale.y = 0.05;
      registerHover(mesh, `Preuve : ${d.lbl}`, d.val);
      leftStage.add(mesh);

      const topLbl = makeLabel(d.short, { scale: 0.0082, bg: false });
      topLbl.position.set(x, 0.35, 0);
      leftStage.add(topLbl);

      const botLbl = makeLabel(d.lbl, { scale: 0.0072, bg: false });
      botLbl.position.set(x, -0.38, 0.8);
      leftStage.add(botLbl);

      bars.push({ mesh, topLbl, targetH: d.h, delay: i * 0.08 });
    });

    const rightStage = createChartStage(5.6, 2.2, 4.6, 'Préfixe visé ("00" → "00000")', 'Temps Node.js (ms log)');
    rightStage.position.set(3.55, 0, 0);
    stageGroup.add(rightStage);

    const rightData = [
      { lbl: '"00"', val: '1 ms (nonce 0e)', short: '1 ms', h: 0.6, col: COLORS.must },
      { lbl: '"000"', val: '254 ms (nonce 1f0a)', short: '254 ms', h: 2.1, col: COLORS.must },
      { lbl: '"0000"', val: '1 486 ms (nonce fca8)', short: '1486 ms', h: 3.25, col: COLORS.verm },
      { lbl: '"00000"', val: '12 241 ms (584 051 essais)', short: '12 241 ms', h: 4.4, col: COLORS.rose }
    ];

    const ribbonPts = [];
    rightData.forEach((d, i) => {
      const x = -1.8 + i * 1.2;
      const geo = new THREE.CylinderGeometry(0.32, 0.38, 1, 28);
      geo.translate(0, 0.5, 0);
      const mat = new THREE.MeshPhysicalMaterial({
        color: d.col, emissive: d.col, emissiveIntensity: 0.48, roughness: 0.16, metalness: 0.4, clearcoat: 1.0
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, 0, 0);
      mesh.scale.y = 0.05;
      registerHover(mesh, `Préfixe ${d.lbl}`, d.val);
      rightStage.add(mesh);

      const topLbl = makeLabel(d.short, { scale: 0.0085, color: '#F2C14E', bg: false });
      topLbl.position.set(x, 0.35, 0);
      rightStage.add(topLbl);

      const botLbl = makeLabel(d.lbl, { scale: 0.0075, bg: false });
      botLbl.position.set(x, -0.38, 0.8);
      rightStage.add(botLbl);

      bars.push({ mesh, topLbl, targetH: d.h, delay: 0.32 + i * 0.1 });
      ribbonPts.push(new THREE.Vector3(x, d.h, 0.55));
    });

    const curve = new THREE.CatmullRomCurve3(ribbonPts);
    rightStage.add(new THREE.Mesh(
      new THREE.TubeGeometry(curve, 36, 0.055, 10, false),
      new THREE.MeshStandardMaterial({ color: COLORS.verm, emissive: COLORS.verm, emissiveIntensity: 0.9 })
    ));

    let start = null;
    animCallbacks.push((t) => {
      if (start === null) start = t;
      const elapsed = t - start;
      bars.forEach((b) => {
        const p = Math.max(0, Math.min(1, (elapsed - b.delay) / 0.85));
        const ease = 1 - Math.pow(1 - p, 3);
        const curH = Math.max(0.05, b.targetH * ease);
        b.mesh.scale.y = curH;
        b.topLbl.position.y = curH + 0.32;
      });
    });
  }

  function buildHalving3D() {
    camTarget = { x: 0, y: 1.1, z: 14.2 };
    stageGroup.position.set(2.3, -2.05, 0);
    stageGroup.scale.setScalar(0.84);

    const stage = createChartStage(9.4, 2.8, 4.7, 'Années de Halving (210 000 blocs)', 'BTC / bloc & Offre cumulée');
    stageGroup.add(stage);

    const years = [
      { yr: '2009', btc: 50, cum: 0.1 },
      { yr: '2012', btc: 25, cum: 10.5 },
      { yr: '2016', btc: 12.5, cum: 15.75 },
      { yr: '2020', btc: 6.25, cum: 18.375 },
      { yr: '2024', btc: 3.125, cum: 19.68 },
      { yr: '2028', btc: 1.5625, cum: 20.34 },
      { yr: '2032', btc: 0.78125, cum: 20.67 }
    ];

    const bars = [];
    const curvePts = [];
    years.forEach((d, i) => {
      const x = (i - 3) * 1.22;
      const h = Math.max(0.18, (d.btc / 50) * 4.3);
      const geo = new THREE.BoxGeometry(0.68, 1, 0.68);
      geo.translate(0, 0.5, 0);
      const mesh = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({
        color: COLORS.verm, emissive: COLORS.verm, emissiveIntensity: 0.45, roughness: 0.16, metalness: 0.3, clearcoat: 1.0
      }));
      mesh.position.set(x, 0, 0.45);
      mesh.scale.y = 0.05;
      registerHover(mesh, `Halving ${d.yr}`, `Récompense : ${d.btc} BTC · Offre : ${d.cum} M BTC`);
      stage.add(mesh);

      const vLbl = makeLabel(`${d.btc}`, { scale: 0.008, color: '#ff9d7e', bg: false });
      vLbl.position.set(x, 0.35, 0.45);
      stage.add(vLbl);

      const yLbl = makeLabel(d.yr, { scale: 0.0076, bg: false });
      yLbl.position.set(x, -0.38, 0.95);
      stage.add(yLbl);

      bars.push({ mesh, topLbl: vLbl, targetH: h, delay: i * 0.09 });
      curvePts.push(new THREE.Vector3(x, (d.cum / 21) * 4.4, -0.65));
    });

    const curve = new THREE.CatmullRomCurve3(curvePts);
    stage.add(new THREE.Mesh(
      new THREE.TubeGeometry(curve, 52, 0.075, 12, false),
      new THREE.MeshStandardMaterial({ color: COLORS.indigo, emissive: COLORS.indigo, emissiveIntensity: 0.85 })
    ));

    // Data spheres along the cumulative supply curve
    curvePts.forEach((pt, i) => {
      const sph = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 16, 16),
        new THREE.MeshStandardMaterial({ color: COLORS.lilac, emissive: COLORS.indigo, emissiveIntensity: 0.9 })
      );
      sph.position.copy(pt);
      registerHover(sph, `Offre cumulée (${years[i].yr})`, `${years[i].cum} Millions de BTC émis`);
      stage.add(sph);
    });

    const ceil = new THREE.Mesh(
      new THREE.PlaneGeometry(8.8, 2.2),
      new THREE.MeshBasicMaterial({ color: COLORS.teal, transparent: true, opacity: 0.15, side: THREE.DoubleSide })
    );
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(0, 4.65, -0.15);
    stage.add(ceil);

    const ceilLbl = makeLabel('Plafond absolu : 21 M BTC', { scale: 0.0078, color: '#2DD4BF', border: '#2DD4BF' });
    ceilLbl.position.set(2.4, 4.95, -0.15);
    stage.add(ceilLbl);

    let start = null;
    animCallbacks.push((t) => {
      if (start === null) start = t;
      const elapsed = t - start;
      bars.forEach((b) => {
        const p = Math.max(0, Math.min(1, (elapsed - b.delay) / 0.85));
        const ease = 1 - Math.pow(1 - p, 3);
        const curH = Math.max(0.06, b.targetH * ease);
        b.mesh.scale.y = curH;
        if (b.topLbl) b.topLbl.position.y = curH + 0.32;
      });
    });
  }

  function buildDoubleSpend3D() {
    camTarget = { x: 0, y: 1.15, z: 14.2 };
    stageGroup.position.set(2.35, -1.95, 0);
    stageGroup.scale.setScalar(0.84);

    const stage = createChartStage(9.2, 3.6, 4.6, 'Confirmations (z = 0 → 10)', 'Probabilité de succès (%)');
    stageGroup.add(stage);

    const curves = [
      { q: 'q = 10%', col: COLORS.teal, zOff: 1.1, vals: [1, 0.20, 0.05, 0.013, 0.003, 0.0009, 0.0002, 0, 0, 0, 0] },
      { q: 'q = 25%', col: COLORS.indigo, zOff: 0.35, vals: [1, 0.52, 0.31, 0.19, 0.12, 0.078, 0.05, 0.032, 0.02, 0.013, 0.008] },
      { q: 'q = 40%', col: COLORS.must, zOff: -0.4, vals: [1, 0.83, 0.73, 0.66, 0.60, 0.55, 0.50, 0.46, 0.42, 0.39, 0.36] },
      { q: 'q = 48%', col: COLORS.verm, zOff: -1.15, vals: [1, 0.97, 0.95, 0.94, 0.93, 0.92, 0.91, 0.905, 0.90, 0.895, 0.89] }
    ];

    curves.forEach((c) => {
      const pts = c.vals.map((v, z) => new THREE.Vector3((z - 5) * 0.78, v * 4.2, c.zOff));
      const curve = new THREE.CatmullRomCurve3(pts);
      stage.add(new THREE.Mesh(
        new THREE.TubeGeometry(curve, 52, 0.065, 10, false),
        new THREE.MeshStandardMaterial({ color: c.col, emissive: c.col, emissiveIntensity: 0.75 })
      ));

      pts.forEach((pt, z) => {
        if (z % 2 === 0 || z === 6) {
          const sph = new THREE.Mesh(
            new THREE.SphereGeometry(z === 6 ? 0.16 : 0.11, 14, 14),
            new THREE.MeshStandardMaterial({ color: c.col, emissive: c.col, emissiveIntensity: 0.9 })
          );
          sph.position.copy(pt);
          registerHover(sph, `${c.q} à z = ${z} blocs`, `Probabilité de double dépense : ${(c.vals[z] * 100).toFixed(2)} %`);
          stage.add(sph);
        }
      });

      const lbl = makeLabel(c.q, { scale: 0.0078, color: '#' + c.col.toString(16).padStart(6, '0') });
      const yExtra = c.q === 'q = 25%' ? 0.55 : (c.q === 'q = 10%' ? 0.1 : 0.25);
      lbl.position.set(4.45, c.vals[10] * 4.2 + yExtra, c.zOff);
      stage.add(lbl);
    });

    // Vertical plane at z = 6 confirmations
    const x6 = (6 - 5) * 0.78;
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 4.5),
      new THREE.MeshBasicMaterial({ color: COLORS.must, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
    );
    plane.rotation.y = Math.PI / 2;
    plane.position.set(x6, 2.25, 0);
    stage.add(plane);

    const lbl6 = makeLabel('z = 6 confirmations (~1h)', { scale: 0.0078, color: '#F2C14E', border: '#F2C14E' });
    lbl6.position.set(x6, 4.85, 0);
    stage.add(lbl6);
  }

  function buildDicp3D() {
    camTarget = { x: 0, y: 1.1, z: 13.8 };
    stageGroup.position.set(3.45, -1.85, 0);
    stageGroup.scale.setScalar(0.8);

    const stage = createChartStage(8.4, 2.6, 4.8, 'Critères de sécurité DICP', 'Robustesse (/10)');
    stageGroup.add(stage);

    const metrics = [
      { lbl: 'Disponibilité', proto: 9.5, human: 6.0 },
      { lbl: 'Intégrité', proto: 9.8, human: 6.5 },
      { lbl: 'Confidentialité', proto: 5.5, human: 4.0 },
      { lbl: 'Preuve', proto: 9.8, human: 4.5 }
    ];

    const bars = [];
    metrics.forEach((m, i) => {
      const x = (i - 1.5) * 1.85;
      const g1 = new THREE.BoxGeometry(0.58, 1, 0.58);
      g1.translate(0, 0.5, 0);
      const b1 = new THREE.Mesh(g1, new THREE.MeshPhysicalMaterial({
        color: COLORS.teal, emissive: COLORS.teal, emissiveIntensity: 0.45, roughness: 0.15, clearcoat: 1.0
      }));
      b1.position.set(x - 0.35, 0, 0.25);
      b1.scale.y = 0.05;
      registerHover(b1, `${m.lbl} — Protocole`, `Score : ${m.proto} / 10`);
      stage.add(b1);

      const l1 = makeLabel(`${m.proto}`, { scale: 0.0085, color: '#2DD4BF', bg: false });
      l1.position.set(x - 0.35, 0.35, 0.25);
      stage.add(l1);

      const g2 = new THREE.BoxGeometry(0.58, 1, 0.58);
      g2.translate(0, 0.5, 0);
      const b2 = new THREE.Mesh(g2, new THREE.MeshPhysicalMaterial({
        color: COLORS.verm, emissive: COLORS.verm, emissiveIntensity: 0.45, roughness: 0.15, clearcoat: 1.0
      }));
      b2.position.set(x + 0.35, 0, -0.25);
      b2.scale.y = 0.05;
      registerHover(b2, `${m.lbl} — Usage & Humain`, `Score : ${m.human} / 10`);
      stage.add(b2);

      const l2 = makeLabel(`${m.human}`, { scale: 0.0085, color: '#ff8b6a', bg: false });
      l2.position.set(x + 0.35, 0.35, -0.25);
      stage.add(l2);

      const catLbl = makeLabel(m.lbl, { scale: 0.0078, bg: false });
      catLbl.position.set(x, -0.38, 0.85);
      stage.add(catLbl);

      bars.push({ mesh: b1, topLbl: l1, targetH: m.proto * 0.44, delay: i * 0.1 });
      bars.push({ mesh: b2, topLbl: l2, targetH: m.human * 0.44, delay: i * 0.1 + 0.08 });
    });

    let start = null;
    animCallbacks.push((t) => {
      if (start === null) start = t;
      const elapsed = t - start;
      bars.forEach((b) => {
        const p = Math.max(0, Math.min(1, (elapsed - b.delay) / 0.85));
        const ease = 1 - Math.pow(1 - p, 3);
        b.mesh.scale.y = Math.max(0.05, b.targetH * ease);
      });
    });
  }

  function buildEndian3D() {
    camTarget = { x: 0, y: 0.2, z: 11.4 };
    stageGroup.position.set(2.8, 0.2, 0);

    const bytes = [
      { txt: '00', role: 'Octet 0 (MSB)', col: 0x64748b },
      { txt: '00', role: 'Octet 1', col: 0x64748b },
      { txt: '03', role: 'Octet 2', col: COLORS.indigo },
      { txt: 'E8', role: 'Octet 3 (LSB)', col: COLORS.verm }
    ];

    const cubes = [];
    bytes.forEach((b, i) => {
      const grp = new THREE.Group();
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 1.15, 0.65),
        new THREE.MeshPhysicalMaterial({ color: b.col, emissive: b.col, emissiveIntensity: 0.42, roughness: 0.15, clearcoat: 1.0 })
      );
      registerHover(mesh, `Octet 0x${b.txt}`, b.role);
      grp.add(mesh);

      const lbl = makeLabel(b.txt, { scale: 0.011, bg: false });
      lbl.position.set(0, 0, 0.45);
      grp.add(lbl);
      grp.position.set((i - 1.5) * 1.48, 0, 0);
      stageGroup.add(grp);
      cubes.push({ grp, idx: i });
    });

    const modeLbl = makeLabel('Big-Endian ↔ Little-Endian (Bitcoin)', { scale: 0.008, color: '#F2C14E' });
    modeLbl.position.set(0, 1.55, 0);
    stageGroup.add(modeLbl);

    animCallbacks.push((t) => {
      const flipped = interactiveState.byteFlipped || (Math.sin(t * 0.9) > 0);
      cubes.forEach((c) => {
        const targetIdx = flipped ? (3 - c.idx) : c.idx;
        const targetX = (targetIdx - 1.5) * 1.48;
        c.grp.position.x = THREE.MathUtils.lerp(c.grp.position.x, targetX, 0.08);
        c.grp.position.y = Math.sin(t * 2 + c.idx) * 0.12;
      });
    });
  }

  function buildRustArchitecture3D() {
    camTarget = { x: 0, y: 0.15, z: 13.6 };
    stageGroup.position.set(3.25, 0.1, 0);
    stageGroup.scale.setScalar(0.84);

    // Central Cargo + sha2 core
    const core = createCrystalCube(1.2, COLORS.verm);
    stageGroup.add(core);
    const coreHit = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 1.3, 1.3),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 })
    );
    coreHit.material.emissiveIntensity = 0;
    registerHover(coreHit, 'Cargo.toml · blockchain_tp', 'Edition 2021 · crate sha2 = "0.10" · --release');
    stageGroup.add(coreHit);

    const coreLbl = makeLabel('Cargo.toml · sha2', { scale: 0.007, color: '#F2C14E', border: '#E4572E' });
    coreLbl.position.set(0, -1.05, 0.3);
    stageGroup.add(coreLbl);

    // Subtle 3D ring connecting the 6 modules in XY plane
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.028, 14, 72),
      new THREE.MeshBasicMaterial({ color: COLORS.verm, transparent: true, opacity: 0.35 })
    );
    stageGroup.add(ring);

    const modules = [
      { name: 'src/main.rs', desc: 'Orchestrateur & 6 démonstrations (142 L)', col: COLORS.verm },
      { name: 'src/hash.rs', desc: 'SHA-256, sha256d, hex & Little-Endian (28 L)', col: COLORS.teal },
      { name: 'src/pow.rs', desc: 'Minage nonce u32 & chrono --release (32 L)', col: COLORS.must },
      { name: 'src/target.rs', desc: 'Décodage bits, difficulté & retarget (32 L)', col: COLORS.indigo },
      { name: 'src/header.rs', desc: 'Struct Header 80 octets & serialize() (27 L)', col: COLORS.lilac },
      { name: 'src/chain.rs', desc: 'Block, mine() & verify_chain() (48 L)', col: COLORS.emerald }
    ];

    const nodes = [];
    const rx = 3.15, ry = 2.65;
    modules.forEach((m, i) => {
      // Offset by 30 deg (PI/6) so no module is directly on top of center label
      const ang = (i / modules.length) * Math.PI * 2 + Math.PI / 6;
      const x = Math.cos(ang) * rx;
      const y = Math.sin(ang) * ry;
      const z = (i % 2 === 0 ? 0.35 : -0.35);

      const cube = createCrystalCube(0.84, m.col);
      cube.position.set(x, y, z);
      stageGroup.add(cube);

      const hit = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.95, 0.95),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 })
      );
      hit.position.copy(cube.position);
      registerHover(hit, m.name, m.desc);
      stageGroup.add(hit);

      const lbl = makeLabel(m.name, { scale: 0.0068, border: '#' + m.col.toString(16).padStart(6, '0') });
      lbl.position.set(0, y >= 0 ? 0.78 : -0.78, 0);
      cube.add(lbl);

      const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, y, z)];
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: m.col, transparent: true, opacity: 0.45 })
      );
      stageGroup.add(line);

      nodes.push({ cube, hit, baseY: y });
    });

    animCallbacks.push((t) => {
      core.rotation.y = t * 0.45;
      core.rotation.x = Math.sin(t * 0.6) * 0.15;
      nodes.forEach((n, i) => {
        n.cube.rotation.y = t * 0.5 + i;
        n.cube.position.y = n.baseY + Math.sin(t * 1.4 + i) * 0.1;
        n.hit.position.copy(n.cube.position);
      });
    });
  }

  function buildRustVsJs3D() {
    camTarget = { x: 0, y: 1.1, z: 14.0 };
    stageGroup.position.set(3.25, -1.8, 0);
    stageGroup.scale.setScalar(0.82);

    const stage = createChartStage(8.6, 2.6, 4.7, 'Préfixe PoW ("00" → "00000")', 'Temps (ms · échelle log)');
    stageGroup.add(stage);

    const data = [
      { lbl: '"00"', js: 1, rust: 0.2, jsTxt: '1 ms', rustTxt: '0 ms', hJs: 0.55, hRust: 0.18 },
      { lbl: '"000"', js: 254, rust: 32, jsTxt: '254 ms', rustTxt: '32 ms', hJs: 2.0, hRust: 1.05 },
      { lbl: '"0000"', js: 1486, rust: 162, jsTxt: '1 486 ms', rustTxt: '162 ms', hJs: 3.15, hRust: 1.85 },
      { lbl: '"00000"', js: 12241, rust: 1899, jsTxt: '12 241 ms', rustTxt: '1 899 ms', hJs: 4.35, hRust: 2.85 }
    ];

    const bars = [];
    data.forEach((d, i) => {
      const x = (i - 1.5) * 1.9;

      // Node.js bar (Teal)
      const g1 = new THREE.CylinderGeometry(0.28, 0.34, 1, 24);
      g1.translate(0, 0.5, 0);
      const b1 = new THREE.Mesh(g1, new THREE.MeshPhysicalMaterial({
        color: COLORS.teal, emissive: COLORS.teal, emissiveIntensity: 0.42, roughness: 0.16, clearcoat: 1.0
      }));
      b1.position.set(x - 0.36, 0, 0.25);
      b1.scale.y = 0.05;
      registerHover(b1, `Node.js · ${d.lbl}`, `Temps mesuré : ${d.jsTxt}`);
      stage.add(b1);

      const l1 = makeLabel(d.jsTxt, { scale: 0.0078, color: '#2DD4BF', bg: false });
      l1.position.set(x - 0.36, 0.35, 0.25);
      stage.add(l1);

      // Rust --release bar (Vermilion/Orange)
      const g2 = new THREE.CylinderGeometry(0.28, 0.34, 1, 24);
      g2.translate(0, 0.5, 0);
      const b2 = new THREE.Mesh(g2, new THREE.MeshPhysicalMaterial({
        color: COLORS.verm, emissive: COLORS.verm, emissiveIntensity: 0.55, roughness: 0.16, clearcoat: 1.0
      }));
      b2.position.set(x + 0.36, 0, -0.25);
      b2.scale.y = 0.05;
      const ratio = d.rust > 1 ? ` (~${(d.js / d.rust).toFixed(1)}× plus rapide)` : '';
      registerHover(b2, `Rust --release · ${d.lbl}`, `Temps mesuré : ${d.rustTxt}${ratio}`);
      stage.add(b2);

      const l2 = makeLabel(d.rustTxt, { scale: 0.0078, color: '#ff9d7e', bg: false });
      l2.position.set(x + 0.36, 0.35, -0.25);
      stage.add(l2);

      const catLbl = makeLabel(d.lbl, { scale: 0.0078, bg: false });
      catLbl.position.set(x, -0.38, 0.85);
      stage.add(catLbl);

      bars.push({ mesh: b1, topLbl: l1, targetH: d.hJs, delay: i * 0.1 });
      bars.push({ mesh: b2, topLbl: l2, targetH: d.hRust, delay: i * 0.1 + 0.08 });
    });

    const speedBadge = makeLabel('Rust --release : ~6,4× plus rapide !', { scale: 0.0078, color: '#F2C14E', border: '#E4572E' });
    speedBadge.position.set(0.8, 4.95, 0);
    stage.add(speedBadge);

    let start = null;
    animCallbacks.push((t) => {
      if (start === null) start = t;
      const elapsed = t - start;
      bars.forEach((b) => {
        const p = Math.max(0, Math.min(1, (elapsed - b.delay) / 0.85));
        const ease = 1 - Math.pow(1 - p, 3);
        const curH = Math.max(0.05, b.targetH * ease);
        b.mesh.scale.y = curH;
        b.topLbl.position.y = curH + 0.32;
      });
    });
  }

  const BUILDERS = {
    ambient_cyber: buildAmbientCyber,
    blockchain_hero: () => buildBlockchainHero(false),
    blockchain_finale: () => buildBlockchainHero(true),
    p2p_ledger: buildP2PLedger,
    block_anatomy: buildBlockAnatomy,
    merkle_domino: buildMerkleDomino,
    pow_charts_3d: buildPowCharts3D,
    halving_3d: buildHalving3D,
    double_spend_3d: buildDoubleSpend3D,
    dicp_3d: buildDicp3D,
    endian_3d: buildEndian3D,
    rust_architecture_3d: buildRustArchitecture3D,
    rust_vs_js_3d: buildRustVsJs3D
  };

  function setScene(key, isLight) {
    setTheme(isLight);
    if (key === currentSceneKey) return;
    currentSceneKey = key;
    clearCurrent();
    const fn = BUILDERS[key] || BUILDERS.ambient_cyber;
    fn();
  }

  function updateRaycaster() {
    if (!interactables.length) return;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactables, false);
    const hit = hits.length ? hits[0].object : null;

    if (hoveredObj && hoveredObj !== hit) {
      hoveredObj.material.emissiveIntensity = hoveredObj.userData.baseEmissive;
      hoveredObj.scale.x = 1;
      hoveredObj.scale.z = 1;
    }

    if (hit) {
      hoveredObj = hit;
      hit.material.emissiveIntensity = 1.05;
      if (tooltipEl) {
        tooltipEl.innerHTML = `<b>${hit.userData.hoverTitle}</b><br>${hit.userData.hoverDetail}`;
        tooltipEl.classList.add('show');
      }
      document.body.style.cursor = 'pointer';
    } else {
      hoveredObj = null;
      if (tooltipEl) tooltipEl.classList.remove('show');
      document.body.style.cursor = drag.active ? 'grabbing' : 'default';
    }
  }

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;

    drag.rotY += (drag.targetRotY - drag.rotY) * 0.1;
    drag.rotX += (drag.targetRotX - drag.rotX) * 0.1;

    if (stageGroup) {
      stageGroup.rotation.y = drag.rotY + Math.sin(t * 0.25) * 0.04;
      stageGroup.rotation.x = drag.rotX;
    }

    camera.position.x += (camTarget.x + mouse.x * 0.55 - camera.position.x) * 0.06;
    camera.position.y += (camTarget.y - mouse.y * 0.38 - camera.position.y) * 0.06;
    camera.position.z += (camTarget.z - camera.position.z) * 0.06;
    camera.lookAt(camLook.x, camLook.y, camLook.z);

    if (bgParticles) {
      bgParticles.rotation.y = t * 0.02;
    }

    for (let i = 0; i < animCallbacks.length; i++) {
      animCallbacks[i](t);
    }

    updateRaycaster();
    renderer.render(scene, camera);
  }

  return {
    init,
    setScene,
    setTampered: (val) => { interactiveState.tampered = val; },
    setBobCheat: (val) => { interactiveState.bobCheat = val; },
    setHighlightLayer: (idx) => { interactiveState.highlightLayer = idx; },
    setByteFlipped: (val) => { interactiveState.byteFlipped = val; },
    bumpHash: () => {}
  };
})();
