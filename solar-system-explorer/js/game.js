// Cosmic Explorer — Full 3D Universe, Comets, Solar Flares, Voice Guide, Quizzes & Surface Landing
(function () {
  if (typeof THREE === "undefined") {
    alert("Three.js failed to load. Please check your internet connection and reload.");
    return;
  }

  // --- DOM References ---
  const canvas = document.getElementById("space-canvas");
  const radarCanvas = document.getElementById("radar-canvas");
  const radarCtx = radarCanvas.getContext("2d");
  const compassHeadingEl = document.getElementById("compass-heading");
  const labelsLayer = document.getElementById("labels-layer");
  const welcomeOverlay = document.getElementById("welcome-overlay");
  const startBtn = document.getElementById("start-btn");
  const topHud = document.getElementById("top-hud");
  const quickJumpEl = document.getElementById("quick-jump");
  const flightHud = document.getElementById("flight-hud");
  const controlsHud = document.getElementById("controls-hud");
  const speedValueEl = document.getElementById("speed-value");
  const speedBarFill = document.getElementById("speed-bar-fill");
  const boostBadge = document.getElementById("boost-badge");
  const nearestNameEl = document.getElementById("nearest-name");
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  const constellationsToggle = document.getElementById("constellations-toggle");
  const labelsToggle = document.getElementById("labels-toggle");
  const levelBtn = document.getElementById("level-btn");
  const audioToggle = document.getElementById("audio-toggle");
  const volumeSlider = document.getElementById("volume-slider");
  const autopilotBanner = document.getElementById("autopilot-banner");
  const autopilotText = document.getElementById("autopilot-text");
  const cancelAutopilotBtn = document.getElementById("cancel-autopilot");

  // Info Card & Interactive Quiz / Voice / Land
  const infoCard = document.getElementById("info-card");
  const infoEmoji = document.getElementById("info-emoji");
  const infoName = document.getElementById("info-name");
  const infoCategory = document.getElementById("info-category");
  const infoDesc = document.getElementById("info-description");
  const infoStats = document.getElementById("info-stats");
  const infoTrivia = document.getElementById("info-trivia");
  const closeInfoBtn = document.getElementById("close-info");
  const flyAroundBtn = document.getElementById("fly-around-btn");
  const landBtn = document.getElementById("land-btn");
  const narratePlayBtn = document.getElementById("narrate-play");
  const narratePauseBtn = document.getElementById("narrate-pause");
  const narrateStopBtn = document.getElementById("narrate-stop");
  const tabFactsBtn = document.getElementById("tab-facts");
  const tabQuizBtn = document.getElementById("tab-quiz");
  const panelFacts = document.getElementById("panel-facts");
  const panelQuiz = document.getElementById("panel-quiz");
  const quizQuestionEl = document.getElementById("quiz-question");
  const quizOptionsEl = document.getElementById("quiz-options");
  const quizFeedbackEl = document.getElementById("quiz-feedback");

  // Surface Mode HUD
  const surfaceHud = document.getElementById("surface-hud");
  const surfaceEmojiEl = document.getElementById("surface-emoji");
  const surfaceTitleEl = document.getElementById("surface-title");
  const surfaceGravityEl = document.getElementById("surface-gravity-label");
  const blastoffBtn = document.getElementById("blastoff-btn");

  // --- Three.js Core ---
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02030a);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.2, 6500);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  scene.add(new THREE.AmbientLight(0x4b5c8a, 0.8));
  const sunLight = new THREE.PointLight(0xfff5e0, 2.3, 2400, 0.45);
  sunLight.position.set(0, 0, 0);
  scene.add(sunLight);
  scene.add(new THREE.HemisphereLight(0x88b8ff, 0x1a1a2e, 0.48));

  // --- State ---
  let gameStarted = false;
  let showLabels = true;
  let showConstellations = true;
  let isMuted = false;
  let currentInfoData = null;

  // Surface Landing State
  let inSurfaceMode = false;
  let surfaceScene = null;
  let surfaceCamera = null;
  let surfacePlayer = { pos: new THREE.Vector3(0, 2.2, 0), velY: 0, yaw: 0, pitch: 0, gravity: 1.0, onGround: true };

  const bodies = [];
  const bodyMap = {};
  const clickableMeshes = [];
  const constellationLineObjects = [];
  const solarFlares = [];

  // Rocket & 3D Flight Physics
  const rocketGroup = new THREE.Group();
  rocketGroup.position.set(0, 12, 82);
  scene.add(rocketGroup);

  let rocketYaw = 0, rocketPitch = -0.1, speed = 0;
  const maxNormalSpeed = 2.6, maxBoostSpeed = 7.8;
  const keys = {};

  let camZoom = 11, isDragging = false, dragDistance = 0;
  let prevMouse = { x: 0, y: 0 };

  let autopilot = { active: false, targetBody: null, progress: 0, startPos: new THREE.Vector3(), duration: 1.5 };
  const UP_VEC = new THREE.Vector3(0, 1, 0), lookMatrix = new THREE.Matrix4();

  function aimRocketAt(targetPos) {
    lookMatrix.lookAt(rocketGroup.position, targetPos, UP_VEC);
    rocketGroup.quaternion.setFromRotationMatrix(lookMatrix);
    const euler = new THREE.Euler().setFromQuaternion(rocketGroup.quaternion, "YXZ");
    rocketYaw = euler.y;
    rocketPitch = Math.max(-1.35, Math.min(1.35, euler.x));
  }

  // --- Starfield ---
  function buildStarfield() {
    const starCount = 4800;
    const positions = new Float32Array(starCount * 3), colors = new Float32Array(starCount * 3);
    const palette = [new THREE.Color(0xffffff), new THREE.Color(0xffe9c4), new THREE.Color(0xcce6ff), new THREE.Color(0xffd2a1), new THREE.Color(0xa8d8ff)];
    for (let i = 0; i < starCount; i++) {
      const r = 1000 + Math.random() * 2500, theta = Math.random() * Math.PI * 2, phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    scene.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: 2.2, vertexColors: true, transparent: true, opacity: 0.9 })));
  }

  // --- Solar Flares on the Sun ---
  function addSolarFlares(sunGroup, sunRadius) {
    const flareMat = new THREE.MeshBasicMaterial({ color: 0xff6b00, transparent: true, opacity: 0.78, side: THREE.DoubleSide });
    for (let i = 0; i < 6; i++) {
      const arcGeo = new THREE.TorusGeometry(6 + Math.random() * 5, 0.85, 8, 24, Math.PI);
      const flare = new THREE.Mesh(arcGeo, flareMat.clone());
      const phi = Math.acos(2 * Math.random() - 1), theta = Math.random() * Math.PI * 2;
      flare.position.set(
        Math.sin(phi) * Math.cos(theta) * (sunRadius - 1),
        Math.cos(phi) * (sunRadius - 1),
        Math.sin(phi) * Math.sin(theta) * (sunRadius - 1)
      );
      flare.lookAt(0, 0, 0);
      flare.userData = { phase: Math.random() * Math.PI * 2, speed: 1.5 + Math.random() * 1.5 };
      sunGroup.add(flare);
      solarFlares.push(flare);
    }
  }

  // --- Build Comet (Nucleus + Coma + Dynamic Tail) ---
  function buildCometMesh() {
    const group = new THREE.Group();
    const nucleus = new THREE.Mesh(
      new THREE.DodecahedronGeometry(2.2, 1),
      new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.6, roughness: 0.5 })
    );
    group.add(nucleus);

    const coma = new THREE.Sprite(new THREE.SpriteMaterial({
      map: window.TextureFactory.createGlowTexture("rgba(255,255,255,1)", "rgba(56,189,248,0.6)"),
      transparent: true, blending: THREE.AdditiveBlending
    }));
    coma.scale.set(16, 16, 1);
    group.add(coma);

    // Streaming Comet Tail (points along +Z locally, rotated away from Sun each frame)
    const tailGeo = new THREE.ConeGeometry(4.5, 42, 16, 1, true);
    tailGeo.translate(0, 21, 0);
    tailGeo.rotateX(Math.PI / 2);
    const tailMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc, transparent: true, opacity: 0.35, side: THREE.DoubleSide, blending: THREE.AdditiveBlending
    });
    const tail = new THREE.Mesh(tailGeo, tailMat);
    group.add(tail);

    const hit = new THREE.Mesh(new THREE.SphereGeometry(8, 12, 12), new THREE.MeshBasicMaterial({ visible: false }));
    group.add(hit);
    scene.add(group);
    return { group, mesh: hit, tail };
  }

  // --- Build Nebula ---
  function buildNebula(pos) {
    const group = new THREE.Group();
    group.position.set(pos[0], pos[1], pos[2]);
    const colors = ["rgba(236,72,153,0.45)", "rgba(139,92,246,0.45)", "rgba(56,189,248,0.45)"];
    for (let i = 0; i < 18; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: window.TextureFactory.createGlowTexture("rgba(255,255,255,0.6)", colors[i % colors.length]),
        transparent: true, blending: THREE.AdditiveBlending
      }));
      sp.position.set((Math.random() - 0.5) * 85, (Math.random() - 0.5) * 65, (Math.random() - 0.5) * 65);
      const s = 55 + Math.random() * 60;
      sp.scale.set(s, s, 1);
      group.add(sp);
    }
    const hit = new THREE.Mesh(new THREE.SphereGeometry(50, 12, 12), new THREE.MeshBasicMaterial({ visible: false }));
    group.add(hit);
    scene.add(group);
    return { group, mesh: hit };
  }

  // --- Build Black Hole (Event Horizon + Accretion Disk) ---
  function buildBlackHole(pos) {
    const group = new THREE.Group();
    group.position.set(pos[0], pos[1], pos[2]);
    const core = new THREE.Mesh(new THREE.SphereGeometry(16, 32, 32), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    group.add(core);
    const disk = new THREE.Mesh(
      new THREE.RingGeometry(19, 44, 64),
      new THREE.MeshBasicMaterial({ color: 0xff7b00, side: THREE.DoubleSide, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending })
    );
    disk.rotation.x = Math.PI / 2.4;
    group.add(disk);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: window.TextureFactory.createGlowTexture("rgba(255,160,60,0.9)", "rgba(255,60,0,0.35)"),
      transparent: true, blending: THREE.AdditiveBlending
    }));
    glow.scale.set(85, 85, 1);
    group.add(glow);
    scene.add(group);
    return { group, mesh: core };
  }

  // --- Milky Way ---
  function buildMilkyWay(centerPos) {
    const group = new THREE.Group();
    group.position.set(centerPos[0], centerPos[1], centerPos[2]);
    const count = 2600, positions = new Float32Array(count * 3), colors = new Float32Array(count * 3);
    const innerCol = new THREE.Color(0xfff0b3), outerCol = new THREE.Color(0x7c3aed);
    for (let i = 0; i < count; i++) {
      const radius = Math.random() * 145, angle = (i % 4) * (Math.PI / 2) + radius * 0.055;
      positions[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = Math.sin(angle) * radius + (Math.random() - 0.5) * 14;
      const mixed = innerCol.clone().lerp(outerCol, radius / 145);
      colors[i * 3] = mixed.r; colors[i * 3 + 1] = mixed.g; colors[i * 3 + 2] = mixed.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    group.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: 2.8, vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })));
    const hitSphere = new THREE.Mesh(new THREE.SphereGeometry(46, 16, 16), new THREE.MeshBasicMaterial({ visible: false }));
    group.add(hitSphere);
    scene.add(group);
    return { group, mesh: hitSphere };
  }

  // --- 3D Constellations ---
  function buildConstellation(data) {
    const group = new THREE.Group();
    group.position.set(data.fixedPos[0], data.fixedPos[1], data.fixedPos[2]);
    group.lookAt(0, 0, 0);
    const starGlowTex = window.TextureFactory.createGlowTexture("rgba(255,255,255,1)", "rgba(167,139,250,0.55)");
    const starVectors = data.stars.map((s) => new THREE.Vector3(s[0], s[1], s[2]));
    starVectors.forEach((v) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: starGlowTex, transparent: true, blending: THREE.AdditiveBlending }));
      sp.position.copy(v); sp.scale.set(22, 22, 1); group.add(sp);
    });
    const linePts = [];
    data.edges.forEach(([a, b]) => linePts.push(starVectors[a], starVectors[b]));
    const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(linePts), new THREE.LineBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.72 }));
    group.add(lines); constellationLineObjects.push(lines);
    const hitSphere = new THREE.Mesh(new THREE.SphereGeometry(75, 14, 14), new THREE.MeshBasicMaterial({ visible: false }));
    group.add(hitSphere); scene.add(group);
    return { group, mesh: hitSphere };
  }

  // --- ISS ---
  function buildISSMesh() {
    const iss = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6, roughness: 0.3 });
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, emissive: 0x1e3a8a, metalness: 0.4, roughness: 0.25 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.3 });
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.4, 12), bodyMat);
    core.rotation.z = Math.PI / 2; iss.add(core);
    iss.add(new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.16, 0.16), goldMat));
    [-1.9, -1.2, 1.2, 1.9].forEach((x) => {
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.6, 0.04), panelMat); top.position.set(x, 0.95, 0); iss.add(top);
      const bot = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.6, 0.04), panelMat); bot.position.set(x, -0.95, 0); iss.add(bot);
    });
    const hit = new THREE.Mesh(new THREE.SphereGeometry(2.6, 12, 12), new THREE.MeshBasicMaterial({ visible: false }));
    iss.add(hit);
    return { group: iss, hitMesh: hit };
  }

  // --- Glowing Asteroid Belts ---
  const mainBeltGroup = new THREE.Group(), kuiperBeltGroup = new THREE.Group();
  function createGlowingBelt(group, count, innerR, outerR, rockColor, glowColor, dustColor) {
    const rockGeo = new THREE.DodecahedronGeometry(1.0, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: rockColor, emissive: glowColor, emissiveIntensity: 0.55, roughness: 0.65, metalness: 0.25 });
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(rockGeo, rockMat);
      const angle = Math.random() * Math.PI * 2, r = innerR + Math.random() * (outerR - innerR);
      mesh.position.set(Math.cos(angle) * r, (Math.random() - 0.5) * 16, -Math.sin(angle) * r);
      const s = 0.5 + Math.random() * 1.8; mesh.scale.set(s, s * 0.78, s * 1.15);
      mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      group.add(mesh);
    }
    const dustCount = count * 3, dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const angle = Math.random() * Math.PI * 2, r = innerR - 4 + Math.random() * (outerR - innerR + 8);
      dustPos[i * 3] = Math.cos(angle) * r; dustPos[i * 3 + 1] = (Math.random() - 0.5) * 14; dustPos[i * 3 + 2] = -Math.sin(angle) * r;
    }
    const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    group.add(new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: dustColor, size: 2.6, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending })));
    scene.add(group);
  }
  function buildAsteroidBelts() {
    createGlowingBelt(mainBeltGroup, 320, 192, 224, 0xb89b72, 0xff9f1c, 0xffd166);
    createGlowingBelt(kuiperBeltGroup, 260, 595, 640, 0x94a3b8, 0x38bdf8, 0x72efdd);
  }

  // --- Build All Celestial Bodies ---
  function buildCelestialBodies() {
    window.SPACE_DATA.forEach((data, idx) => {
      const entry = { data, angle: idx * 0.85, group: null, mesh: null, labelEl: null, tail: null };

      if (data.isConstellation) {
        const cObj = buildConstellation(data); entry.group = cObj.group; entry.mesh = cObj.mesh;
      } else if (data.isComet) {
        const cometObj = buildCometMesh(); entry.group = cometObj.group; entry.mesh = cometObj.mesh; entry.tail = cometObj.tail;
      } else if (data.isNebula) {
        const nebObj = buildNebula(data.fixedPos); entry.group = nebObj.group; entry.mesh = nebObj.mesh;
      } else if (data.isBlackHole) {
        const bhObj = buildBlackHole(data.fixedPos); entry.group = bhObj.group; entry.mesh = bhObj.mesh;
      } else if (data.isGalaxy) {
        const mw = buildMilkyWay(data.fixedPos); entry.group = mw.group; entry.mesh = mw.mesh;
      } else if (data.isISS) {
        const issObj = buildISSMesh(); entry.group = issObj.group; entry.mesh = issObj.hitMesh; scene.add(entry.group);
      } else {
        const group = new THREE.Group();
        const tex = window.TextureFactory.createPlanetTexture(data.textureType);
        const geo = new THREE.SphereGeometry(data.radius, 36, 36);
        const mat = data.isStar
          ? new THREE.MeshBasicMaterial({ map: tex })
          : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: 0.08 });
        const mesh = new THREE.Mesh(geo, mat);
        // Apply axial tilt to a pivot so planets visibly spin around their tilted axes!
        const axisPivot = new THREE.Group();
        axisPivot.rotation.z = data.tilt || 0;
        axisPivot.add(mesh);
        group.add(axisPivot);

        if (data.id === "sun") {
          const sp = new THREE.Sprite(new THREE.SpriteMaterial({
            map: window.TextureFactory.createGlowTexture("rgba(255,245,180,0.95)", "rgba(255,140,0,0.45)"),
            transparent: true, blending: THREE.AdditiveBlending
          }));
          sp.scale.set(data.radius * 4.4, data.radius * 4.4, 1);
          group.add(sp);
          addSolarFlares(group, data.radius);
        }

        if (data.hasRings) {
          const ringMesh = new THREE.Mesh(
            new THREE.RingGeometry(data.ringInner, data.ringOuter, 64),
            new THREE.MeshBasicMaterial({ map: window.TextureFactory.createRingTexture(data.id === "saturn"), side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
          );
          ringMesh.rotation.x = Math.PI / 2;
          axisPivot.add(ringMesh);
        }

        if (data.orbitRadius > 0 && !data.parentId) {
          const orbitPts = [];
          for (let i = 0; i <= 128; i++) {
            const a = (i / 128) * Math.PI * 2;
            orbitPts.push(new THREE.Vector3(Math.cos(a) * data.orbitRadius, 0, -Math.sin(a) * data.orbitRadius));
          }
          scene.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(orbitPts), new THREE.LineBasicMaterial({ color: 0x3b5998, transparent: true, opacity: 0.24 })));
        }

        if (data.fixedPos) group.position.set(data.fixedPos[0], data.fixedPos[1], data.fixedPos[2]);
        scene.add(group);
        entry.group = group; entry.mesh = mesh;
      }

      entry.mesh.userData.bodyId = data.id;
      clickableMeshes.push(entry.mesh);

      const label = document.createElement("div");
      label.className = data.isConstellation ? "space-label constellation-label" : "space-label";
      label.textContent = `${data.emoji} ${data.name}`;
      label.addEventListener("click", (e) => { e.stopPropagation(); window.SpaceAudio.playClick(); flyToBody(data.id); });
      labelsLayer.appendChild(label);
      entry.labelEl = label;

      bodies.push(entry);
      bodyMap[data.id] = entry;
    });
  }

  // --- 3D Rocket & Exhaust ---
  const exhaustParticles = [], exhaustGroup = new THREE.Group();
  let flameCone = null;
  function buildRocket() {
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.2 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.2 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, roughness: 0.1, metalness: 0.8 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, metalness: 0.6 });
    const model = new THREE.Group(); model.rotation.x = -Math.PI / 2;
    model.add(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.58, 2.2, 16), whiteMat));
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.0, 16), redMat); nose.position.y = 1.6; model.add(nose);
    const win = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), glassMat); win.position.set(0, 0.45, 0.35); model.add(win);
    for (let i = 0; i < 3; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.85, 0.55), redMat);
      const angle = (i / 3) * Math.PI * 2;
      fin.position.set(Math.sin(angle) * 0.6, -0.75, Math.cos(angle) * 0.6); fin.rotation.y = angle; model.add(fin);
    }
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 0.45, 14), darkMat); nozzle.position.y = -1.25; model.add(nozzle);
    flameCone = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.5, 12), new THREE.MeshBasicMaterial({ color: 0xff9f1c, transparent: true, opacity: 0.85 }));
    flameCone.rotation.x = Math.PI; flameCone.position.y = -2.1; model.add(flameCone);
    rocketGroup.add(model);

    const pGeo = new THREE.SphereGeometry(0.22, 8, 8);
    for (let i = 0; i < 36; i++) {
      const p = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xff9f1c : 0xff4d6d, transparent: true, opacity: 0 }));
      p.userData = { life: 0, vel: new THREE.Vector3() };
      exhaustGroup.add(p); exhaustParticles.push(p);
    }
    scene.add(exhaustGroup);
  }

  // --- Warp Speed-Lines ---
  const warpLinesGroup = new THREE.Group();
  function buildWarpLines() {
    const lineMat = new THREE.LineBasicMaterial({ color: 0x72efdd, transparent: true, opacity: 0.0 });
    for (let i = 0; i < 60; i++) {
      const angle = Math.random() * Math.PI * 2, rad = 2.5 + Math.random() * 8;
      const x = Math.cos(angle) * rad, y = Math.sin(angle) * rad, z = -5 - Math.random() * 25;
      warpLinesGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, y, z), new THREE.Vector3(x, y, z - 8)]), lineMat));
    }
    camera.add(warpLinesGroup); scene.add(camera);
  }

  // --- Interactive Surface Landing Mode ---
  function enterSurfaceMode(data) {
    if (!data || !data.surface) return;
    window.SpaceAudio.stopSpeech();
    window.SpaceAudio.playWarp();
    inSurfaceMode = true;
    infoCard.classList.add("hidden");
    [topHud, quickJumpEl, flightHud, controlsHud].forEach((el) => el.classList.add("hud-hidden"));
    labelsLayer.style.display = "none";

    surfaceEmojiEl.textContent = data.emoji;
    surfaceTitleEl.textContent = data.surface.isGas ? `${data.name} Cloud Deck` : `${data.name} Surface`;
    surfaceGravityEl.textContent = data.surface.label;
    surfaceHud.classList.remove("hidden");

    // Build fresh 3D Surface Scene
    surfaceScene = new THREE.Scene();
    surfaceScene.background = new THREE.Color(data.surface.sky);
    surfaceScene.fog = new THREE.FogExp2(data.surface.sky, 0.0085);

    surfaceCamera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 600);

    surfaceScene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const dirLight = new THREE.DirectionalLight(0xfff5e0, 1.3);
    dirLight.position.set(60, 90, 40);
    surfaceScene.add(dirLight);

    // Procedural Rolling Alien Terrain
    const terrainGeo = new THREE.PlaneGeometry(360, 360, 64, 64);
    terrainGeo.rotateX(-Math.PI / 2);
    const posAttr = terrainGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i), z = posAttr.getZ(i);
      const h = Math.sin(x * 0.05) * Math.cos(z * 0.05) * 3.2 + Math.sin(x * 0.14 + z * 0.11) * 1.1;
      posAttr.setY(i, h);
    }
    terrainGeo.computeVertexNormals();
    const terrainMat = new THREE.MeshStandardMaterial({ color: data.surface.ground, roughness: 0.9, flatShading: true });
    surfaceScene.add(new THREE.Mesh(terrainGeo, terrainMat));

    // Scattered Rocks / Craters / Ice Crystals
    const rockGeo = new THREE.DodecahedronGeometry(1.4, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: data.surface.rock, roughness: 0.85, flatShading: true });
    for (let i = 0; i < 90; i++) {
      const rock = new THREE.Mesh(rockGeo, rockMat);
      const rx = (Math.random() - 0.5) * 220, rz = (Math.random() - 0.5) * 220;
      if (Math.hypot(rx, rz) < 10) continue;
      rock.position.set(rx, 0.6, rz);
      const s = 0.5 + Math.random() * 2.8;
      rock.scale.set(s, s * 0.7, s);
      surfaceScene.add(rock);
    }

    // Parked Rocket Lander on the Surface
    const lander = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.3, 4.5, 16), new THREE.MeshStandardMaterial({ color: 0xf8fafc }));
    body.position.y = 3.2; lander.add(body);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.0, 2.0, 16), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
    cone.position.y = 6.4; lander.add(cone);
    lander.position.set(0, 0, -14);
    surfaceScene.add(lander);

    // Stars & Sun in the Planet's Sky
    const starPts = [];
    for (let i = 0; i < 600; i++) {
      starPts.push((Math.random() - 0.5) * 400, 35 + Math.random() * 140, (Math.random() - 0.5) * 400);
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPts, 3));
    surfaceScene.add(new THREE.Points(sGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.5 })));

    const skySun = new THREE.Mesh(new THREE.SphereGeometry(12, 20, 20), new THREE.MeshBasicMaterial({ color: 0xffe066 }));
    skySun.position.set(110, 120, -160);
    surfaceScene.add(skySun);

    // If Saturn or Uranus, show giant rings arching across the sky!
    if (data.hasRings) {
      const skyRing = new THREE.Mesh(
        new THREE.RingGeometry(120, 185, 64),
        new THREE.MeshBasicMaterial({ color: data.id === "saturn" ? 0xf3e5ab : 0x90e0ef, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
      );
      skyRing.position.set(0, 10, -40);
      skyRing.rotation.x = Math.PI / 3;
      surfaceScene.add(skyRing);
    }

    surfacePlayer = { pos: new THREE.Vector3(0, 3.2, 6), velY: 0, yaw: 0, pitch: 0, gravity: data.surface.gravity, onGround: true };
  }

  function exitSurfaceMode() {
    window.SpaceAudio.playWarp();
    inSurfaceMode = false;
    surfaceHud.classList.add("hidden");
    [topHud, quickJumpEl, flightHud, controlsHud].forEach((el) => el.classList.remove("hud-hidden"));
    labelsLayer.style.display = showLabels ? "block" : "none";
  }

  // --- Radar ---
  function drawRadar() {
    const w = radarCanvas.width, h = radarCanvas.height, cx = w / 2, cy = h / 2, scale = (w * 0.44) / 650;
    radarCtx.clearRect(0, 0, w, h);
    radarCtx.strokeStyle = "rgba(114, 239, 221, 0.16)"; radarCtx.lineWidth = 1;
    [0.25, 0.5, 0.75, 1.0].forEach((f) => { radarCtx.beginPath(); radarCtx.arc(cx, cy, w * 0.44 * f, 0, Math.PI * 2); radarCtx.stroke(); });
    radarCtx.beginPath(); radarCtx.moveTo(cx, 6); radarCtx.lineTo(cx, h - 6); radarCtx.moveTo(6, cy); radarCtx.lineTo(w - 6, cy); radarCtx.stroke();
    radarCtx.strokeStyle = "rgba(255, 209, 102, 0.28)"; radarCtx.lineWidth = 3;
    radarCtx.beginPath(); radarCtx.arc(cx, cy, 208 * scale, 0, Math.PI * 2); radarCtx.stroke();

    radarCtx.fillStyle = "rgba(143, 184, 255, 0.85)"; radarCtx.font = "bold 9px sans-serif"; radarCtx.textAlign = "center"; radarCtx.textBaseline = "middle";
    radarCtx.fillText("N", cx, 9); radarCtx.fillText("S", cx, h - 9); radarCtx.fillText("W", 9, cy); radarCtx.fillText("E", w - 9, cy);

    bodies.forEach((b) => {
      const d = b.data;
      if (!d.radarColor || d.parentId) return;
      const px = cx + b.group.position.x * scale, py = cy + b.group.position.z * scale;
      if (Math.hypot(px - cx, py - cy) > w * 0.46) return;
      radarCtx.fillStyle = d.radarColor;
      radarCtx.beginPath(); radarCtx.arc(px, py, d.id === "sun" ? 4.5 : (d.radius > 10 ? 3.2 : 2.3), 0, Math.PI * 2); radarCtx.fill();
    });

    let rx = cx + rocketGroup.position.x * scale, ry = cy + rocketGroup.position.z * scale;
    const rDist = Math.hypot(rx - cx, ry - cy), maxRadarR = w * 0.44;
    if (rDist > maxRadarR) { rx = cx + ((rx - cx) / rDist) * maxRadarR; ry = cy + ((ry - cy) / rDist) * maxRadarR; }
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(rocketGroup.quaternion);
    const headingAngle = Math.atan2(forward.x, -forward.z);

    radarCtx.save(); radarCtx.translate(rx, ry); radarCtx.rotate(headingAngle);
    radarCtx.fillStyle = "#ff006e"; radarCtx.strokeStyle = "#fff"; radarCtx.lineWidth = 1.2;
    radarCtx.beginPath(); radarCtx.moveTo(0, -6); radarCtx.lineTo(4.2, 4.5); radarCtx.lineTo(0, 2); radarCtx.lineTo(-4.2, 4.5); radarCtx.closePath();
    radarCtx.fill(); radarCtx.stroke(); radarCtx.restore();

    const deg = Math.round(((headingAngle * 180) / Math.PI + 360) % 360);
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    compassHeadingEl.textContent = `${String(deg).padStart(3, "0")}° ${dirs[Math.round(deg / 45) % 8]}`;
  }

  // --- UI & Interactive Popup ---
  function setupUI() {
    window.SPACE_DATA.filter((d) => d.quickJump).forEach((d) => {
      const btn = document.createElement("button");
      btn.className = "jump-pill";
      btn.textContent = `${d.emoji} ${d.name.replace("International Space Station (ISS)", "ISS").replace(" (Ursa Major)", "").replace(" (The Hunter)", "").replace("Sagittarius A* (Black Hole)", "Black Hole")}`;
      btn.addEventListener("click", () => { window.SpaceAudio.playClick(); flyToBody(d.id); });
      quickJumpEl.appendChild(btn);
    });

    function renderSearch(query) {
      const q = query.trim().toLowerCase();
      if (!q) { searchResults.classList.add("hidden"); return; }
      const matches = window.SPACE_DATA.filter((d) => d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q));
      searchResults.innerHTML = matches.length === 0
        ? `<div class="search-item"><span>No space objects found</span></div>`
        : matches.map((m) => `<div class="search-item" data-id="${m.id}"><div class="search-item-left"><span>${m.emoji}</span><span>${m.name}</span></div><span class="search-item-cat">${m.category}</span></div>`).join("");
      searchResults.classList.remove("hidden");
    }

    searchInput.addEventListener("input", (e) => renderSearch(e.target.value));
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const first = searchResults.querySelector(".search-item[data-id]");
        if (first) { flyToBody(first.dataset.id); searchInput.value = ""; searchResults.classList.add("hidden"); searchInput.blur(); }
      }
    });
    searchResults.addEventListener("click", (e) => {
      const item = e.target.closest(".search-item[data-id]");
      if (!item) return;
      window.SpaceAudio.playClick(); flyToBody(item.dataset.id); searchInput.value = ""; searchResults.classList.add("hidden");
    });
    document.addEventListener("click", (e) => { if (!e.target.closest(".search-wrapper")) searchResults.classList.add("hidden"); });

    constellationsToggle.addEventListener("click", () => {
      showConstellations = !showConstellations;
      constellationsToggle.classList.toggle("active", showConstellations);
      constellationLineObjects.forEach((line) => (line.visible = showConstellations));
      window.SpaceAudio.playClick();
    });
    labelsToggle.addEventListener("click", () => {
      showLabels = !showLabels; labelsToggle.classList.toggle("active", showLabels);
      labelsLayer.style.display = showLabels ? "block" : "none"; window.SpaceAudio.playClick();
    });
    levelBtn.addEventListener("click", () => { rocketPitch = 0; window.SpaceAudio.playClick(); });
    audioToggle.addEventListener("click", () => {
      isMuted = !isMuted; audioToggle.classList.toggle("active", !isMuted);
      audioToggle.textContent = isMuted ? "🔇 Muted" : "🎵 Music"; window.SpaceAudio.setMuted(isMuted);
    });
    volumeSlider.addEventListener("input", (e) => window.SpaceAudio.setVolume(parseFloat(e.target.value)));
    cancelAutopilotBtn.addEventListener("click", stopAutopilot);
    closeInfoBtn.addEventListener("click", closeInfoCard);
    flyAroundBtn.addEventListener("click", closeInfoCard);
    blastoffBtn.addEventListener("click", exitSurfaceMode);

    // Voice Narration Buttons
    narratePlayBtn.addEventListener("click", () => {
      if (!currentInfoData) return;
      const script = `${currentInfoData.name}. ${currentInfoData.description} Here is a fun fact: ${currentInfoData.didYouKnow[0]}`;
      narratePlayBtn.classList.add("speaking");
      narratePauseBtn.textContent = "⏸ Pause";
      window.SpaceAudio.speak(script, () => narratePlayBtn.classList.remove("speaking"));
    });
    narratePauseBtn.addEventListener("click", () => {
      const paused = window.SpaceAudio.pauseOrResume();
      narratePauseBtn.textContent = paused ? "▶ Resume" : "⏸ Pause";
    });
    narrateStopBtn.addEventListener("click", () => {
      window.SpaceAudio.stopSpeech();
      narratePlayBtn.classList.remove("speaking");
      narratePauseBtn.textContent = "⏸ Pause";
    });

    // Tabs
    tabFactsBtn.addEventListener("click", () => {
      tabFactsBtn.classList.add("active"); tabQuizBtn.classList.remove("active");
      panelFacts.classList.remove("hidden"); panelQuiz.classList.add("hidden");
    });
    tabQuizBtn.addEventListener("click", () => {
      tabQuizBtn.classList.add("active"); tabFactsBtn.classList.remove("active");
      panelQuiz.classList.remove("hidden"); panelFacts.classList.add("hidden");
    });

    // Land Button
    landBtn.addEventListener("click", () => {
      if (currentInfoData && currentInfoData.surface) enterSurfaceMode(currentInfoData);
    });

    startBtn.addEventListener("click", () => {
      gameStarted = true;
      window.SpaceAudio.init();
      window.SpaceAudio.playWarp();
      welcomeOverlay.classList.add("fade-out");
      setTimeout(() => welcomeOverlay.classList.add("hidden"), 420);
      [topHud, quickJumpEl, flightHud, controlsHud].forEach((el) => el.classList.remove("hud-hidden"));
    });
  }

  function showInfoCard(data) {
    window.SpaceAudio.stopSpeech();
    narratePlayBtn.classList.remove("speaking");
    narratePauseBtn.textContent = "⏸ Pause";
    currentInfoData = data;

    infoEmoji.textContent = data.emoji;
    infoName.textContent = data.name;
    infoCategory.textContent = data.category;
    infoDesc.textContent = data.description;
    infoStats.innerHTML = Object.entries(data.facts).map(([k, v]) => `<div class="stat-box"><div class="stat-label">${k}</div><div class="stat-val">${v}</div></div>`).join("");
    infoTrivia.innerHTML = data.didYouKnow.map((t) => `<li>${t}</li>`).join("");

    // Reset to Facts tab
    tabFactsBtn.classList.add("active"); tabQuizBtn.classList.remove("active");
    panelFacts.classList.remove("hidden"); panelQuiz.classList.add("hidden");

    // Setup Interactive Quiz
    if (data.quiz) {
      quizQuestionEl.textContent = data.quiz.q;
      quizFeedbackEl.classList.add("hidden");
      quizOptionsEl.innerHTML = data.quiz.opts.map((opt, idx) => `<button class="quiz-opt" data-idx="${idx}">${opt}</button>`).join("");
      quizOptionsEl.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = parseInt(btn.dataset.idx, 10);
          if (chosen === data.quiz.ans) {
            btn.classList.add("correct");
            quizFeedbackEl.textContent = "🎉 Awesome job, Space Explorer! That's right!";
            window.SpaceAudio.playDiscovery();
          } else {
            btn.classList.add("wrong");
            quizFeedbackEl.textContent = "🚀 Good try! Tap another answer or check the Fun Facts tab!";
            window.SpaceAudio.playClick();
          }
          quizFeedbackEl.classList.remove("hidden");
        });
      });
    }

    // Show Land button if planet has a surface
    if (data.surface) {
      landBtn.textContent = data.surface.isGas ? `☁️ Dive into ${data.name} Clouds!` : `🛬 Land on ${data.name}!`;
      landBtn.classList.remove("hidden");
    } else {
      landBtn.classList.add("hidden");
    }

    infoCard.classList.remove("hidden");
  }

  function closeInfoCard() {
    window.SpaceAudio.stopSpeech();
    window.SpaceAudio.playClick();
    infoCard.classList.add("hidden");
  }

  function flyToBody(id) {
    const target = bodyMap[id];
    if (!target) return;
    window.SpaceAudio.stopSpeech();
    autopilot.active = true;
    autopilot.targetBody = target;
    autopilot.progress = 0;
    autopilot.startPos.copy(rocketGroup.position);
    speed = 0;
    autopilotText.textContent = `✨ Flying to ${target.data.emoji} ${target.data.name}...`;
    autopilotBanner.classList.remove("hidden");
    infoCard.classList.add("hidden");
    window.SpaceAudio.playWarp();
  }
  function stopAutopilot() { autopilot.active = false; autopilot.targetBody = null; autopilotBanner.classList.add("hidden"); }

  // --- Input Listeners ---
  window.addEventListener("keydown", (e) => {
    if (document.activeElement === searchInput) return;
    keys[e.code] = true;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
    if (e.code === "KeyH" && !inSurfaceMode) rocketPitch = 0;
    if (inSurfaceMode && e.code === "Space" && surfacePlayer.onGround) {
      surfacePlayer.velY = Math.min(18, 9.5 / Math.sqrt(Math.max(0.12, surfacePlayer.gravity)));
      surfacePlayer.onGround = false;
      window.SpaceAudio.playClick();
    }
    if (!inSurfaceMode && autopilot.active && ["KeyW", "KeyS", "KeyA", "KeyD", "KeyQ", "KeyE", "ArrowUp", "ArrowDown"].includes(e.code)) stopAutopilot();
  });
  window.addEventListener("keyup", (e) => { keys[e.code] = false; });

  canvas.addEventListener("mousedown", (e) => { isDragging = true; dragDistance = 0; prevMouse = { x: e.clientX, y: e.clientY }; });
  window.addEventListener("mousemove", (e) => {
    if (!isDragging || !gameStarted) return;
    const dx = e.clientX - prevMouse.x, dy = e.clientY - prevMouse.y;
    dragDistance += Math.abs(dx) + Math.abs(dy);
    prevMouse = { x: e.clientX, y: e.clientY };
    if (inSurfaceMode) {
      surfacePlayer.yaw -= dx * 0.005;
      surfacePlayer.pitch = Math.max(-1.0, Math.min(1.0, surfacePlayer.pitch - dy * 0.004));
    } else if (!autopilot.active) {
      rocketYaw -= dx * 0.005;
      rocketPitch = Math.max(-1.35, Math.min(1.35, rocketPitch - dy * 0.0045));
    }
  });
  window.addEventListener("mouseup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    if (dragDistance < 6 && gameStarted && !inSurfaceMode) handleCanvasClick(e);
  });
  canvas.addEventListener("wheel", (e) => { camZoom = Math.max(6, Math.min(26, camZoom + e.deltaY * 0.01)); });

  const raycaster = new THREE.Raycaster(), mouseNDC = new THREE.Vector2();
  function handleCanvasClick(e) {
    mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouseNDC, camera);
    const hits = raycaster.intersectObjects(clickableMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.bodyId) flyToBody(hits[0].object.userData.bodyId);
  }

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    if (surfaceCamera) { surfaceCamera.aspect = window.innerWidth / window.innerHeight; surfaceCamera.updateProjectionMatrix(); }
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // --- Exhaust ---
  let particleIdx = 0;
  function updateExhaust(dt, intensity, isBoosting) {
    const coneScale = 0.25 + intensity * 1.4 + (isBoosting ? 1.1 : 0);
    flameCone.scale.set(1 + (isBoosting ? 0.35 : 0), coneScale, 1 + (isBoosting ? 0.35 : 0));
    flameCone.material.color.setHex(isBoosting ? 0x38bdf8 : 0xff9f1c);
    flameCone.visible = intensity > 0.04 || isBoosting;
    if (intensity > 0.05 || isBoosting) {
      const p = exhaustParticles[particleIdx++ % exhaustParticles.length];
      const backDir = new THREE.Vector3(0, 0, 1).applyQuaternion(rocketGroup.quaternion);
      p.position.copy(rocketGroup.position).addScaledVector(backDir, 1.8);
      p.userData.vel.copy(backDir).multiplyScalar(0.35 + intensity * 0.8);
      p.userData.vel.x += (Math.random() - 0.5) * 0.15; p.userData.vel.y += (Math.random() - 0.5) * 0.15;
      p.userData.life = 0.45; p.material.color.setHex(isBoosting ? 0x72efdd : (Math.random() > 0.4 ? 0xff9f1c : 0xff4d6d));
      p.material.opacity = 0.9; p.scale.setScalar(isBoosting ? 1.5 : 1.0);
    }
    exhaustParticles.forEach((p) => {
      if (p.userData.life > 0) {
        p.userData.life -= dt; p.position.add(p.userData.vel);
        p.material.opacity = Math.max(0, p.userData.life / 0.45); p.scale.multiplyScalar(0.96);
      } else { p.material.opacity = 0; }
    });
  }

  // --- Main Loop ---
  const clock = new THREE.Clock(), tempVec = new THREE.Vector3();

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    // Surface Landing Mode Loop
    if (inSurfaceMode && surfaceScene && surfaceCamera) {
      const moveSpeed = 24 * dt;
      if (keys["KeyA"] || keys["ArrowLeft"]) surfacePlayer.yaw += 1.8 * dt;
      if (keys["KeyD"] || keys["ArrowRight"]) surfacePlayer.yaw -= 1.8 * dt;
      const fwd = new THREE.Vector3(-Math.sin(surfacePlayer.yaw), 0, -Math.cos(surfacePlayer.yaw));
      if (keys["KeyW"] || keys["ArrowUp"]) surfacePlayer.pos.addScaledVector(fwd, moveSpeed);
      if (keys["KeyS"] || keys["ArrowDown"]) surfacePlayer.pos.addScaledVector(fwd, -moveSpeed * 0.7);

      // Gravity & Jumping
      surfacePlayer.velY -= 18 * Math.max(0.12, surfacePlayer.gravity) * dt;
      surfacePlayer.pos.y += surfacePlayer.velY * dt;
      const groundH = Math.sin(surfacePlayer.pos.x * 0.05) * Math.cos(surfacePlayer.pos.z * 0.05) * 3.2 + 2.4;
      if (surfacePlayer.pos.y <= groundH) {
        surfacePlayer.pos.y = groundH;
        surfacePlayer.velY = 0;
        surfacePlayer.onGround = true;
      }

      surfaceCamera.position.copy(surfacePlayer.pos);
      surfaceCamera.rotation.order = "YXZ";
      surfaceCamera.rotation.y = surfacePlayer.yaw;
      surfaceCamera.rotation.x = surfacePlayer.pitch;
      renderer.render(surfaceScene, surfaceCamera);
      return;
    }

    // 1. Animate Solar Flares
    solarFlares.forEach((f) => {
      const s = 0.85 + Math.sin(elapsed * f.userData.speed + f.userData.phase) * 0.35;
      f.scale.set(s, s, s);
      f.material.opacity = 0.45 + Math.sin(elapsed * f.userData.speed + f.userData.phase) * 0.35;
    });

    // 2. Counter-Clockwise Orbits & Clear Axial Rotations
    bodies.forEach((b) => {
      const d = b.data;
      if (d.isComet) {
        // Elongated elliptical comet orbit
        b.angle += d.orbitSpeed * dt * 25;
        b.group.position.set(Math.cos(b.angle) * 290 + 110, Math.sin(b.angle) * 45, -Math.sin(b.angle) * 145);
        // Point comet tail strictly AWAY from the Sun (0,0,0)
        b.group.lookAt(b.group.position.clone().multiplyScalar(2));
      } else if (d.orbitRadius > 0) {
        b.angle += d.orbitSpeed * dt * 25;
        if (d.parentId && bodyMap[d.parentId]) {
          const parentPos = bodyMap[d.parentId].group.position;
          b.group.position.set(
            parentPos.x + Math.cos(b.angle) * d.orbitRadius,
            parentPos.y + Math.sin(b.angle * 0.7) * (d.isISS ? 1.5 : 0.8),
            parentPos.z - Math.sin(b.angle) * d.orbitRadius
          );
        } else {
          b.group.position.set(Math.cos(b.angle) * d.orbitRadius, 0, -Math.sin(b.angle) * d.orbitRadius);
        }
      }
      if (b.mesh && d.rotationSpeed) b.mesh.rotation.y += d.rotationSpeed;
      if (d.isGalaxy || d.isBlackHole) b.group.rotation.y += 0.004;
    });

    mainBeltGroup.rotation.y += 0.0004;
    kuiperBeltGroup.rotation.y += 0.00018;

    // 3. Rocket Flight & Autopilot
    const isBoosting = !!(keys["ShiftLeft"] || keys["ShiftRight"] || keys["Space"]);
    if (gameStarted) {
      if (autopilot.active && autopilot.targetBody) {
        autopilot.progress += dt / autopilot.duration;
        const t = Math.min(1, autopilot.progress);
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const targetPos = autopilot.targetBody.group.position;
        const d = autopilot.targetBody.data;
        const dest = d.isConstellation
          ? targetPos.clone().addScaledVector(targetPos.clone().negate().normalize(), 230)
          : new THREE.Vector3(targetPos.x, targetPos.y + Math.max(9, d.radius * 3.0 + 6) * 0.2, targetPos.z + Math.max(9, d.radius * 3.0 + 6));
        rocketGroup.position.lerpVectors(autopilot.startPos, dest, ease);
        aimRocketAt(targetPos);
        updateExhaust(dt, 1.0, true);
        window.SpaceAudio.updateEngine(0.9, true);
        if (t >= 1) { const arrivedData = d; stopAutopilot(); window.SpaceAudio.playDiscovery(); showInfoCard(arrivedData); }
      } else {
        const turnSpeed = 1.9 * dt;
        if (keys["KeyA"] || keys["ArrowLeft"]) rocketYaw += turnSpeed;
        if (keys["KeyD"] || keys["ArrowRight"]) rocketYaw -= turnSpeed;
        if (keys["KeyQ"]) rocketPitch = Math.min(1.35, rocketPitch + turnSpeed * 0.85);
        if (keys["KeyE"]) rocketPitch = Math.max(-1.35, rocketPitch - turnSpeed * 0.85);

        const targetMax = isBoosting ? maxBoostSpeed : maxNormalSpeed;
        if (keys["KeyW"] || keys["ArrowUp"]) speed = Math.min(targetMax, speed + (isBoosting ? 6.5 : 3.0) * dt);
        else if (keys["KeyS"] || keys["ArrowDown"]) speed = Math.max(-1.8, speed - 3.8 * dt);
        else { speed *= Math.pow(0.22, dt); if (Math.abs(speed) < 0.01) speed = 0; }

        rocketGroup.quaternion.setFromEuler(new THREE.Euler(rocketPitch, rocketYaw, 0, "YXZ"));
        rocketGroup.position.addScaledVector(new THREE.Vector3(0, 0, -1).applyQuaternion(rocketGroup.quaternion), speed);
        updateExhaust(dt, Math.min(1, Math.abs(speed) / maxNormalSpeed), isBoosting && speed > 0.5);
        window.SpaceAudio.updateEngine(Math.min(1, Math.abs(speed) / maxBoostSpeed), isBoosting && speed > 0.5);
      }

      const warpOpacity = (autopilot.active || (isBoosting && speed > 2.2)) ? 0.55 : 0.0;
      warpLinesGroup.children.forEach((line) => { line.material.opacity += (warpOpacity - line.material.opacity) * 0.12; });

      const displaySpeed = autopilot.active ? 9999 : Math.round(Math.abs(speed) * 420);
      speedValueEl.textContent = displaySpeed.toLocaleString();
      speedBarFill.style.width = `${Math.min(100, (displaySpeed / 3000) * 100)}%`;
      boostBadge.classList.toggle("hidden", !(isBoosting && speed > 0.5) && !autopilot.active);

      let nearest = null, minDist = Infinity;
      bodies.forEach((b) => { const dist = rocketGroup.position.distanceTo(b.group.position) - b.data.radius; if (dist < minDist) { minDist = dist; nearest = b; } });
      if (nearest) nearestNameEl.textContent = `${nearest.data.emoji} ${nearest.data.name}`;
      drawRadar();
    }

    const camOffset = new THREE.Vector3(0, 3.0, camZoom).applyQuaternion(rocketGroup.quaternion);
    camera.position.lerp(rocketGroup.position.clone().add(camOffset), 0.14);
    camera.lookAt(rocketGroup.position.clone().add(new THREE.Vector3(0, 0.6, -12).applyQuaternion(rocketGroup.quaternion)));

    if (showLabels && gameStarted) {
      bodies.forEach((b) => {
        if (b.data.isConstellation && !showConstellations) { b.labelEl.style.display = "none"; return; }
        tempVec.copy(b.group.position);
        tempVec.y += b.data.isConstellation ? 45 : b.data.radius + 2.2;
        tempVec.project(camera);
        if (tempVec.z < 1) {
          b.labelEl.style.left = `${(tempVec.x * 0.5 + 0.5) * window.innerWidth}px`;
          b.labelEl.style.top = `${(-tempVec.y * 0.5 + 0.5) * window.innerHeight}px`;
          b.labelEl.style.display = "block";
        } else { b.labelEl.style.display = "none"; }
      });
    } else { bodies.forEach((b) => (b.labelEl.style.display = "none")); }

    renderer.render(scene, camera);
  }

  buildStarfield();
  buildAsteroidBelts();
  buildCelestialBodies();
  buildRocket();
  buildWarpLines();
  setupUI();
  animate();
})();
