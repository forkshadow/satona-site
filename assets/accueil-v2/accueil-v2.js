// SATONA Genesis Edition — Accueil v2 · Moteur 3D multi-scènes (1 contexte WebGL, 1 chargement GLB)
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from '../scroll3d/vendor/three/libs/meshopt_decoder.module.js';

const DEG = Math.PI / 180;
const MODEL_BASE = new URL('../scroll3d/modeles/', import.meta.url);

// ---------- Math Helpers ----------
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const smootherstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * t * (t * (t * 6 - 15) + 10);
};
function track(keys, p) {
  if (p <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (p <= keys[i][0]) {
      const [p0, v0] = keys[i - 1];
      const [p1, v1] = keys[i];
      return lerp(v0, v1, smootherstep(p0, p1, p));
    }
  }
  return keys[keys.length - 1][1];
}

// ---------- Interactive BIP39 Lid-Example Demo ----------
const BIP39_EXAMPLES = {
  ABANDON: { index: 0, note: 'Premier mot de la liste BIP39 — aucune case à marquer.' },
  RIVER: { index: 1494, note: 'Exemple de mot courant — 6 cases « 1 » à poinçonner sur la ligne.' },
  METAL: { index: 1120, note: '1024 + 64 + 32 = 1120 — trois cases « 1 » suffisent à encoder le mot.' },
  ZOO: { index: 2047, note: 'Dernier mot de la liste BIP39 — les 11 cases sont marquées.' },
};

function initBip39Demo() {
  const root = document.querySelector('[data-bip39-demo]');
  if (!root) return;
  const grid = root.querySelector('[data-bit-grid]');
  const eqEl = root.querySelector('[data-bip39-eq]');
  const noteEl = root.querySelector('[data-bip39-note]');
  const btns = [...root.querySelectorAll('[data-bip39-word]')];
  const weights = [1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1];

  function renderWord(word) {
    const item = BIP39_EXAMPLES[word] || BIP39_EXAMPLES.ABANDON;
    const bin = item.index.toString(2).padStart(11, '0');
    btns.forEach((b) => b.classList.toggle('is-active', b.dataset.bip39Word === word));
    grid.innerHTML = '';
    for (let i = 0; i < 11; i++) {
      const bit = bin[i];
      const cell = document.createElement('div');
      cell.className = 'v2-bit-cell' + (bit === '1' ? ' is-one' : '');
      cell.innerHTML =
        '<span class="v2-bit-weight">' + weights[i] + '</span>' +
        '<span class="v2-bit-dot" aria-hidden="true"></span>' +
        '<span class="v2-bit-val">' + bit + '</span>';
      grid.appendChild(cell);
    }
    if (eqEl) {
      eqEl.innerHTML = '<strong>' + word + '</strong> = index <strong>' + item.index + '</strong> = <strong>' + bin + '</strong>';
    }
    if (noteEl) noteEl.textContent = item.note;
  }

  btns.forEach((b) => b.addEventListener('click', () => renderWord(b.dataset.bip39Word)));
  renderWord('RIVER');
}

// ---------- Procedural Studio Surfaces & Dimple ----------
function createSlateTextures() {
  const size = 512;
  const colorCv = document.createElement('canvas');
  colorCv.width = colorCv.height = size;
  const cctx = colorCv.getContext('2d');
  cctx.fillStyle = '#0e1014';
  cctx.fillRect(0, 0, size, size);

  const roughCv = document.createElement('canvas');
  roughCv.width = roughCv.height = size;
  const rctx = roughCv.getContext('2d');
  rctx.fillStyle = '#bababa';
  rctx.fillRect(0, 0, size, size);

  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 9000; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 1 + rand() * 14;
    const h = 1 + rand() * 1.4;
    const v = Math.floor(12 + rand() * 12);
    cctx.fillStyle = 'rgba(' + v + ',' + (v + 1) + ',' + (v + 3) + ',0.15)';
    cctx.fillRect(x, y, w, h);
    const rv = Math.floor(155 + rand() * 55);
    rctx.fillStyle = 'rgba(' + rv + ',' + rv + ',' + rv + ',0.16)';
    rctx.fillRect(x, y, w, h);
  }
  const colorTex = new THREE.CanvasTexture(colorCv);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.wrapS = colorTex.wrapT = THREE.RepeatWrapping;
  colorTex.repeat.set(7, 7);

  const roughTex = new THREE.CanvasTexture(roughCv);
  roughTex.wrapS = roughTex.wrapT = THREE.RepeatWrapping;
  roughTex.repeat.set(7, 7);
  return { colorTex, roughTex };
}

function createRoundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function buildAtelierDecor(scene) {
  const decor = new THREE.Group();
  const { colorTex, roughTex } = createSlateTextures();

  const table = new THREE.Mesh(
    new THREE.CircleGeometry(2.2, 64),
    new THREE.MeshStandardMaterial({
      color: 0x090a0e,
      map: colorTex,
      roughnessMap: roughTex,
      roughness: 0.88,
      metalness: 0.08,
      envMapIntensity: 0.42,
    })
  );
  table.rotation.x = -Math.PI / 2;
  table.position.y = 0;
  table.receiveShadow = true;
  decor.add(table);

  const matW = 0.34;
  const matD = 0.285;
  const matR = 0.018;
  const matH = 0.0018;
  const matCenterZ = 0.052;
  const matGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(matW, matD, matR), {
    depth: matH,
    bevelEnabled: true,
    bevelThickness: 0.0005,
    bevelSize: 0.0007,
    bevelSegments: 3,
    curveSegments: 24,
  });
  matGeo.rotateX(-Math.PI / 2);
  const deskMat = new THREE.Mesh(
    matGeo,
    new THREE.MeshStandardMaterial({
      color: 0x07080c,
      roughness: 0.92,
      metalness: 0.04,
      envMapIntensity: 0.35,
    })
  );
  deskMat.position.set(0, 0.0002, matCenterZ);
  deskMat.receiveShadow = true;
  decor.add(deskMat);

  // Thin brushed-gold trim hairline around the unboxing mat
  const trimShape = createRoundedRectShape(matW + 0.003, matD + 0.003, matR + 0.001);
  const trimHole = createRoundedRectShape(matW + 0.0012, matD + 0.0012, matR + 0.0004);
  trimShape.holes.push(trimHole);
  const trimMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(trimShape, 24),
    new THREE.MeshStandardMaterial({
      color: 0xc9a96e,
      roughness: 0.32,
      metalness: 0.92,
    })
  );
  trimMesh.rotation.x = -Math.PI / 2;
  trimMesh.position.set(0, 0.0004, matCenterZ);
  decor.add(trimMesh);

  scene.add(decor);
  return { matTopY: matH + 0.0007 };
}

function createBrassDimple() {
  const g = new THREE.Group();
  const craterR = 0.00055;

  const craterCv = document.createElement('canvas');
  craterCv.width = craterCv.height = 128;
  const ctx = craterCv.getContext('2d');
  const rad = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
  rad.addColorStop(0.0, 'rgba(8, 5, 2, 1.0)');
  rad.addColorStop(0.45, 'rgba(32, 22, 8, 0.95)');
  rad.addColorStop(0.76, 'rgba(135, 102, 46, 0.7)');
  rad.addColorStop(0.92, 'rgba(240, 212, 140, 0.55)');
  rad.addColorStop(1.0, 'rgba(150, 118, 62, 0.0)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 128, 128);
  const craterTex = new THREE.CanvasTexture(craterCv);
  craterTex.colorSpace = THREE.SRGBColorSpace;

  const craterDisc = new THREE.Mesh(
    new THREE.CircleGeometry(craterR * 1.15, 32),
    new THREE.MeshStandardMaterial({
      map: craterTex,
      transparent: true,
      roughness: 0.55,
      metalness: 0.5,
      depthWrite: false,
    })
  );
  craterDisc.rotation.x = -Math.PI / 2;
  craterDisc.position.y = 0.00004;
  g.add(craterDisc);

  const innerPit = new THREE.Mesh(
    new THREE.CircleGeometry(craterR * 0.80, 28),
    new THREE.MeshStandardMaterial({
      color: 0x0d0904,
      roughness: 0.42,
      metalness: 0.65,
    })
  );
  innerPit.rotation.x = -Math.PI / 2;
  innerPit.position.y = 0.00006;
  g.add(innerPit);

  const lip = new THREE.Mesh(
    new THREE.TorusGeometry(craterR * 0.98, 0.00011, 12, 32),
    new THREE.MeshStandardMaterial({
      color: 0xf4dc98,
      roughness: 0.2,
      metalness: 0.95,
    })
  );
  lip.rotation.x = Math.PI / 2;
  lip.scale.set(1, 1, 0.45);
  lip.position.y = 0.00004;
  g.add(lip);

  g.visible = false;
  return g;
}

// ---------- Single-Load GLB (direct local GLB with automatic 10-chunk fallback) ----------
async function loadKitOnce(gltfLoader) {
  const directUrl = new URL('SATONA_Genesis_Kit_Complet.glb', MODEL_BASE).href;
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (isLocal) try {
    const res = await fetch(directUrl);
    if (res.ok) {
      const buf = await res.arrayBuffer();
      if (buf.byteLength > 100000) {
        return await new Promise((resolve, reject) => gltfLoader.parse(buf, MODEL_BASE.href, resolve, reject));
      }
    }
  } catch (_) {
    // Fallback to chunked base64 below
  }

  const texts = await Promise.all(
    Array.from({ length: 10 }, (_, i) =>
      fetch(new URL('kit_part_' + String(i).padStart(2, '0') + '.b64', MODEL_BASE).href).then((r) => {
        if (!r.ok) throw new Error('kit_part_' + i + ' HTTP ' + r.status);
        return r.text();
      })
    )
  );
  const chunks = texts.map((b64) => {
    const bin = atob(b64.trim());
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  });
  const total = chunks.reduce((s, a) => s + a.byteLength, 0);
  const buf = new Uint8Array(total);
  let off = 0;
  for (const a of chunks) {
    buf.set(a, off);
    off += a.byteLength;
  }
  return new Promise((resolve, reject) => gltfLoader.parse(buf.buffer, MODEL_BASE.href, resolve, reject));
}

// ---------- Chapter Captions for Hero Unboxing ----------
const UNBOXING_CHAPTERS = [
  { max: 0.15, num: '01 / 09', title: 'Ouverture du coffret Genesis', desc: 'Rabat magnétique puis couvercle sur charnière arrière.' },
  { max: 0.25, num: '02 / 09', title: 'Découverte du contenu', desc: 'Plaque en laiton massif, deux pointes et poinçon automatique.' },
  { max: 0.42, num: '03 / 09', title: 'La pièce en laiton massif', desc: 'Rotation 360° recto (1–12) et verso (13–24), 40 × 3 mm.' },
  { max: 0.52, num: '04 / 09', title: 'Extraction du poinçon', desc: 'Poinçon automatique 105 mm en acier, corps à gauche, cône à droite.' },
  { max: 0.65, num: '05 / 09', title: 'Démontage mécanique', desc: '5 tours de dévissage révélant filetage, ressort et poussoir.' },
  { max: 0.75, num: '06 / 09', title: 'Insertion de la pointe', desc: 'Alignement coaxial de la première pointe interchangeable.' },
  { max: 0.84, num: '07 / 09', title: 'Remontage calibré', desc: 'Revissage complet : exactement 20 mm de pointe apparente.' },
  { max: 0.95, num: '08 / 09', title: 'Percussion 13 mm', desc: 'Compression sans marteau, déclic mécanique et empreinte permanente.' },
  { max: 1.01, num: '09 / 09', title: 'Kit SATONA Genesis Edition', desc: 'Coffret ouvert, plaque marquée et poinçon assemblé.' },
];

// ---------- Main 3D Multi-Stage Engine ----------
async function init3D() {
  const canvas = document.getElementById('satona-webgl-layer');
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setScissorTest(false);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const gltfLoader = new GLTFLoader();
  gltfLoader.setMeshoptDecoder(MeshoptDecoder);

  const [kitGltf, motionData] = await Promise.all([
    loadKitOnce(gltfLoader),
    fetch(new URL('description.json', MODEL_BASE).href).then((r) => {
      if (!r.ok) throw new Error('description.json HTTP ' + r.status);
      return r.json();
    }),
  ]);

  const frames = motionData.frames.map((f) => ({
    punchPos: new THREE.Vector3(...f.Poincon_automatique_sans_pointe.position_m),
    punchQuat: new THREE.Quaternion(...f.Poincon_automatique_sans_pointe.quaternion_xyzw),
    conePos: new THREE.Vector3(...f.Cone_vissable.position_m),
    coneRotY: f.Cone_vissable.rotation_y_rad_unwrapped,
    ressortPos: new THREE.Vector3(...f.Ressort_et_poussoir.position_m),
    pointePos: new THREE.Vector3(...f.Pointe_1_kit_space.position_m),
    pointeQuat: new THREE.Quaternion(...f.Pointe_1_kit_space.quaternion_xyzw),
  }));

  const F_REST = 0;
  const F_EXT_START = 60;
  const F_DEMO = 164;
  const F_UNSCR_START = 180;
  const F_UNSCR_7MM = 255;
  const F_EXPLODE = 279;
  const F_TIP_ALIGN = 360;
  const F_REASS_END = 490;
  const fDemo = frames[F_DEMO];
  const fReassEnd = frames[F_REASS_END];

  const xAxis = new THREE.Vector3(1, 0, 0);
  const yAxis = new THREE.Vector3(0, 1, 0);

  // =========================================================================
  // STAGE 1 — UNBOXING (exact verified 0–100% choreography)
  // =========================================================================
  const scene1 = new THREE.Scene();
  scene1.background = new THREE.Color(0x06070a);
  scene1.fog = new THREE.FogExp2(0x06070a, 1.15);
  scene1.environment = envTex;
  const cam1 = new THREE.PerspectiveCamera(28, 16 / 9, 0.004, 10);

  scene1.add(new THREE.HemisphereLight(0xfff5e4, 0x161a22, 0.52));
  const key1 = new THREE.DirectionalLight(0xfff1da, 2.4);
  key1.position.set(0.24, 0.52, 0.36);
  key1.castShadow = true;
  key1.shadow.mapSize.set(2048, 2048);
  key1.shadow.camera.near = 0.05;
  key1.shadow.camera.far = 1.8;
  key1.shadow.camera.left = -0.26;
  key1.shadow.camera.right = 0.26;
  key1.shadow.camera.top = 0.26;
  key1.shadow.camera.bottom = -0.26;
  key1.shadow.bias = -0.0003;
  key1.shadow.normalBias = 0.0006;
  key1.shadow.radius = 4;
  scene1.add(key1);
  scene1.add(key1.target);
  const fill1 = new THREE.DirectionalLight(0xcfe0ff, 1.05);
  fill1.position.set(-0.44, 0.30, 0.28);
  scene1.add(fill1);
  const goldRim1 = new THREE.DirectionalLight(0xffdf9e, 1.8);
  goldRim1.position.set(-0.24, 0.34, -0.45);
  scene1.add(goldRim1);
  const backRim1 = new THREE.DirectionalLight(0xffffff, 1.2);
  backRim1.position.set(0.46, 0.18, -0.34);
  scene1.add(backRim1);
  const frontSpec1 = new THREE.DirectionalLight(0xfff5e2, 0.95);
  frontSpec1.position.set(0.05, 0.24, 0.72);
  scene1.add(frontSpec1);

  const { matTopY } = buildAtelierDecor(scene1);

  const kitRoot = kitGltf.scene.getObjectByName('SATONA_Genesis_Kit_Complet') || kitGltf.scene;
  kitRoot.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });

  // Clone isolated objects BEFORE modifying poses for Stage 1
  const coinOrig = kitRoot.getObjectByName('Piece_SATONA');
  const punchOrig = kitRoot.getObjectByName('Poincon_automatique_sans_pointe');
  const pointeOrig = kitRoot.getObjectByName('Pointe_1');

  const coinClone = coinOrig.clone(true);
  const punchClone = punchOrig.clone(true);
  const pointeClone = pointeOrig.clone(true);

  kitRoot.position.set(0, matTopY, 0);
  scene1.add(kitRoot);

  const lid = kitRoot.getObjectByName('Couvercle_charniere');
  const flap = kitRoot.getObjectByName('Rabat_magnetique_charniere');
  const coin = coinOrig;
  const punch = punchOrig;
  const cone = punch.getObjectByName('Cone_vissable');
  const ressort = punch.getObjectByName('Ressort_et_poussoir');
  const pointe1 = pointeOrig;

  const lidOpenRx = 2 * Math.atan2(lid.quaternion.x, lid.quaternion.w);
  const lidClosedRx = Math.PI;
  const flapOpenRx = flap ? 2 * Math.atan2(flap.quaternion.x, flap.quaternion.w) : -18 * DEG;
  const flapClosedRx = Math.PI / 2;

  const coinHomePos = coin.position.clone();
  coin.rotation.order = 'YXZ';
  const coinShowcasePos = new THREE.Vector3(0.0, 0.064, 0.105);
  const coinRestPos = new THREE.Vector3(-0.016, 0.00152, 0.095);
  const coinTopY = coinRestPos.y + 0.00152;
  const strikeX = coinRestPos.x + 0.0086;
  const strikeZ = coinRestPos.z + 0.0149;

  const dimple = createBrassDimple();
  dimple.position.set(strikeX, coinTopY, strikeZ);
  kitRoot.add(dimple);

  const TIP_BASE_LOCAL_Y = 0.079;
  const TIP_LENGTH = 0.046;
  const TIP_APEX_LOCAL_Y = TIP_BASE_LOCAL_Y + TIP_LENGTH;
  const qPivotDown = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -Math.PI / 2);
  const qPunchDown = qPivotDown.clone().multiply(fReassEnd.punchQuat).normalize();
  const strikeHoverPos = new THREE.Vector3(strikeX, coinTopY + TIP_APEX_LOCAL_Y + 0.020, strikeZ);
  const strikeTouchY = coinTopY + TIP_APEX_LOCAL_Y;
  const COMPRESSION_M = 0.013;
  const strikeLiftY = strikeTouchY + 0.018;
  const punchFinalPos = new THREE.Vector3(-0.058, 0.00615, 0.132);
  const punchFinalQuat = fReassEnd.punchQuat.clone();

  const tmpV = new THREE.Vector3();
  const lookTarget1 = new THREE.Vector3();
  const camPos1 = new THREE.Vector3();

  function sampleMotionOn(pObj, cObj, rObj, tObj, fFloat, offsetV) {
    const clamped = Math.max(0, Math.min(frames.length - 1, fFloat));
    const i0 = Math.floor(clamped);
    const i1 = Math.min(frames.length - 1, i0 + 1);
    const a = clamped - i0;
    const A = frames[i0];
    const B = frames[i1];

    pObj.position.lerpVectors(A.punchPos, B.punchPos, a);
    if (offsetV) pObj.position.add(offsetV);
    pObj.quaternion.slerpQuaternions(A.punchQuat, B.punchQuat, a);

    cObj.position.lerpVectors(A.conePos, B.conePos, a);
    cObj.quaternion.setFromAxisAngle(yAxis, lerp(A.coneRotY, B.coneRotY, a));

    rObj.position.lerpVectors(A.ressortPos, B.ressortPos, a);

    tObj.position.lerpVectors(A.pointePos, B.pointePos, a);
    if (offsetV) tObj.position.add(offsetV);
    tObj.quaternion.slerpQuaternions(A.pointeQuat, B.pointeQuat, a);
  }

  function placePointeOnPunch(tipLocalY) {
    tmpV.set(0, tipLocalY, 0).applyQuaternion(punch.quaternion).add(punch.position);
    pointe1.position.copy(tmpV);
    pointe1.quaternion.copy(punch.quaternion);
  }

  const camDistK = [
    [0.00, 0.365], [0.15, 0.430], [0.25, 0.255], [0.305, 0.148], [0.395, 0.148],
    [0.425, 0.280], [0.515, 0.255], [0.590, 0.280], [0.650, 0.320], [0.750, 0.325],
    [0.840, 0.270], [0.875, 0.435], [0.925, 0.420], [0.950, 0.435], [1.000, 0.505],
  ];
  const camElevK = [
    [0.00, 27], [0.15, 30], [0.25, 44], [0.305, 4], [0.395, 4],
    [0.425, 22], [0.515, 8], [0.650, 9], [0.750, 12], [0.840, 10],
    [0.875, 14], [0.925, 13], [0.950, 16], [1.000, 28],
  ];
  const camAzimK = [
    [0.00, 22], [0.15, 14], [0.25, 4], [0.305, 0], [0.395, 0],
    [0.425, 8], [0.515, 0], [0.650, 0], [0.750, -3], [0.840, 0],
    [0.875, 12], [0.950, 12], [1.000, 16],
  ];
  const lookXK = [
    [0.00, 0.000], [0.15, 0.000], [0.25, 0.000], [0.305, 0.000], [0.395, 0.000],
    [0.425, 0.000], [0.515, -0.008], [0.590, 0.004], [0.650, 0.030], [0.750, 0.028],
    [0.840, -0.008], [0.875, -0.008], [0.950, -0.008], [1.000, 0.000],
  ];
  const lookYK = [
    [0.00, 0.030], [0.15, 0.056], [0.25, 0.022], [0.305, 0.064], [0.395, 0.064],
    [0.425, 0.032], [0.515, 0.067], [0.650, 0.067], [0.750, 0.064], [0.840, 0.067],
    [0.875, 0.072], [0.925, 0.066], [0.950, 0.068], [1.000, 0.042],
  ];
  const lookZK = [
    [0.00, 0.000], [0.15, 0.000], [0.25, 0.004], [0.305, 0.105], [0.395, 0.105],
    [0.425, 0.080], [0.515, 0.151], [0.650, 0.151], [0.750, 0.138], [0.840, 0.151],
    [0.875, 0.108], [0.950, 0.108], [1.000, 0.044],
  ];

  const heroBar = document.querySelector('[data-hero-bar]');
  const heroPct = document.querySelector('[data-hero-pct]');
  const heroNum = document.querySelector('[data-hero-chap-num]');
  const heroTitle = document.querySelector('[data-hero-chap-title]');
  const heroDesc = document.querySelector('[data-hero-chap-desc]');
  const heroCue = document.querySelector('[data-hero-cue]');

  function updateStage1(p) {
    const flapT = smootherstep(0.004, 0.048, p);
    const lidT = smootherstep(0.042, 0.150, p);
    if (flap) flap.quaternion.setFromAxisAngle(xAxis, lerp(flapClosedRx, flapOpenRx, flapT));
    lid.quaternion.setFromAxisAngle(xAxis, lerp(lidClosedRx, lidOpenRx, lidT));

    if (p <= 0.250) {
      coin.position.copy(coinHomePos);
      coin.rotation.set(0, 0, 0);
    } else if (p < 0.305) {
      const liftT = smootherstep(0.250, 0.278, p);
      const fwdT = smootherstep(0.268, 0.305, p);
      coin.position.set(
        lerp(coinHomePos.x, coinShowcasePos.x, fwdT),
        lerp(coinHomePos.y, 0.068, liftT) + lerp(0, coinShowcasePos.y - 0.068, fwdT),
        lerp(coinHomePos.z, coinShowcasePos.z, fwdT)
      );
      coin.rotation.set(lerp(0, Math.PI / 2, fwdT), 0, 0);
    } else if (p < 0.395) {
      coin.position.copy(coinShowcasePos);
      const spinT = smoothstep(0.310, 0.395, p);
      coin.rotation.set(Math.PI / 2, spinT * Math.PI * 2, 0);
    } else if (p < 0.420) {
      const settleT = smootherstep(0.395, 0.420, p);
      const arcY = Math.sin(settleT * Math.PI) * 0.012;
      coin.position.set(
        lerp(coinShowcasePos.x, coinRestPos.x, settleT),
        lerp(coinShowcasePos.y, coinRestPos.y, settleT) + arcY,
        lerp(coinShowcasePos.z, coinRestPos.z, settleT)
      );
      coin.rotation.set(lerp(Math.PI / 2, 0, settleT), Math.PI * 2, 0);
    } else {
      coin.position.copy(coinRestPos);
      coin.rotation.set(0, 0, 0);
    }

    let microVibX = 0;
    let microVibY = 0;
    const TRIGGER_P = 0.9255;

    if (p <= 0.420) {
      sampleMotionOn(punch, cone, ressort, pointe1, F_REST, null);
    } else if (p < 0.520) {
      sampleMotionOn(punch, cone, ressort, pointe1, lerp(F_EXT_START, F_DEMO, clamp01((p - 0.420) / 0.085)), null);
    } else if (p < 0.605) {
      sampleMotionOn(punch, cone, ressort, pointe1, lerp(F_UNSCR_START, F_UNSCR_7MM, (p - 0.520) / 0.085), null);
    } else if (p < 0.650) {
      sampleMotionOn(punch, cone, ressort, pointe1, lerp(F_UNSCR_7MM, F_EXPLODE, (p - 0.605) / 0.045), null);
    } else if (p < 0.750) {
      sampleMotionOn(punch, cone, ressort, pointe1, lerp(F_EXPLODE, F_TIP_ALIGN, (p - 0.650) / 0.100), null);
    } else if (p < 0.840) {
      sampleMotionOn(punch, cone, ressort, pointe1, lerp(F_TIP_ALIGN, F_REASS_END, (p - 0.750) / 0.090), null);
    } else if (p < 0.950) {
      cone.position.copy(fReassEnd.conePos);
      cone.quaternion.setFromAxisAngle(yAxis, 0);
      ressort.position.copy(fReassEnd.ressortPos);

      if (p < 0.875) {
        const t = smootherstep(0.840, 0.875, p);
        punch.position.lerpVectors(fReassEnd.punchPos, strikeHoverPos, t);
        punch.position.y += Math.sin(t * Math.PI) * 0.032;
        punch.quaternion.slerpQuaternions(fReassEnd.punchQuat, qPunchDown, t);
        placePointeOnPunch(TIP_BASE_LOCAL_Y);
      } else if (p < 0.898) {
        const t = smootherstep(0.875, 0.898, p);
        punch.position.set(strikeX, lerp(strikeHoverPos.y, strikeTouchY, t), strikeZ);
        punch.quaternion.copy(qPunchDown);
        placePointeOnPunch(TIP_BASE_LOCAL_Y);
      } else if (p < 0.926) {
        let compM = 0;
        if (p < 0.921) {
          compM = 0.012 * smoothstep(0.898, 0.921, p);
        } else {
          const tSnap = clamp01((p - 0.921) / 0.005);
          compM = 0.012 + 0.001 * Math.pow(tSnap, 3.2);
        }
        punch.position.set(strikeX, strikeTouchY - compM, strikeZ);
        punch.quaternion.copy(qPunchDown);
        placePointeOnPunch(TIP_BASE_LOCAL_Y - compM);
      } else if (p < 0.928) {
        punch.position.set(strikeX, strikeTouchY - COMPRESSION_M, strikeZ);
        punch.quaternion.copy(qPunchDown);
        placePointeOnPunch(TIP_BASE_LOCAL_Y - COMPRESSION_M);
      } else {
        const liftT = smootherstep(0.928, 0.950, p);
        const extendT = smootherstep(0.928, 0.942, p);
        const compM = lerp(COMPRESSION_M, 0, extendT);
        punch.position.set(strikeX, lerp(strikeTouchY - COMPRESSION_M, strikeLiftY, liftT), strikeZ);
        punch.quaternion.copy(qPunchDown);
        placePointeOnPunch(TIP_BASE_LOCAL_Y - compM);
      }

      if (p >= TRIGGER_P && p <= TRIGGER_P + 0.008) {
        const vt = (p - TRIGGER_P) / 0.008;
        const env = Math.exp(-vt * 4.5) * Math.sin(vt * Math.PI * 5);
        microVibX = env * 0.00045;
        microVibY = env * 0.00032;
        punch.position.x += microVibX * 0.5;
      }
    } else {
      cone.position.copy(fReassEnd.conePos);
      cone.quaternion.setFromAxisAngle(yAxis, 0);
      ressort.position.copy(fReassEnd.ressortPos);
      const t = smootherstep(0.950, 0.992, p);
      tmpV.set(strikeX, strikeLiftY, strikeZ);
      punch.position.lerpVectors(tmpV, punchFinalPos, t);
      punch.position.y += Math.sin(t * Math.PI) * 0.022;
      punch.quaternion.slerpQuaternions(qPunchDown, punchFinalQuat, t);
      placePointeOnPunch(TIP_BASE_LOCAL_Y);
    }

    const struck = p >= TRIGGER_P;
    dimple.visible = struck;
    if (struck) {
      dimple.scale.setScalar(Math.max(0.05, smoothstep(TRIGGER_P, TRIGGER_P + 0.0025, p)));
    }

    const dist = track(camDistK, p);
    const elev = track(camElevK, p) * DEG;
    const az = track(camAzimK, p) * DEG;
    lookTarget1.set(track(lookXK, p) + microVibX, matTopY + track(lookYK, p) + microVibY, track(lookZK, p));
    camPos1.set(
      lookTarget1.x + Math.sin(az) * Math.cos(elev) * dist,
      lookTarget1.y + Math.sin(elev) * dist,
      lookTarget1.z + Math.cos(az) * Math.cos(elev) * dist
    );
    cam1.position.copy(camPos1);
    cam1.lookAt(lookTarget1);

    if (heroBar) heroBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (heroPct) heroPct.textContent = String(Math.round(p * 100)).padStart(2, '0') + ' %';
    if (heroCue) heroCue.classList.toggle('is-hidden', p > 0.06);
    const chap = UNBOXING_CHAPTERS.find((c) => p <= c.max) || UNBOXING_CHAPTERS[UNBOXING_CHAPTERS.length - 1];
    if (heroNum) heroNum.textContent = chap.num;
    if (heroTitle) heroTitle.textContent = chap.title;
    if (heroDesc) heroDesc.textContent = chap.desc;
  }

  // =========================================================================
  // STAGE 2 — HOROLOGY COIN STUDIO (isolated Piece_SATONA)
  // =========================================================================
  const scene2 = new THREE.Scene();
  scene2.background = new THREE.Color(0x06070a);
  scene2.environment = envTex;
  const cam2 = new THREE.PerspectiveCamera(26, 4 / 3, 0.002, 5);

  scene2.add(new THREE.HemisphereLight(0xfff4df, 0x11141b, 0.55));
  const coinKey = new THREE.DirectionalLight(0xffe9c2, 2.8);
  coinKey.position.set(0.18, 0.25, 0.28);
  scene2.add(coinKey);
  const coinRim = new THREE.DirectionalLight(0xffd58a, 2.3);
  coinRim.position.set(-0.24, 0.14, -0.22);
  scene2.add(coinRim);
  const coinFill = new THREE.DirectionalLight(0xc8dcff, 1.15);
  coinFill.position.set(-0.22, -0.06, 0.24);
  scene2.add(coinFill);
  const coinSpec = new THREE.DirectionalLight(0xffffff, 1.35);
  coinSpec.position.set(0.08, -0.15, 0.34);
  scene2.add(coinSpec);

  // Subtle watchmaking horizon ring beneath the floating brass coin
  const ringGeo = new THREE.RingGeometry(0.025, 0.0256, 72);
  const ringMesh = new THREE.Mesh(
    ringGeo,
    new THREE.MeshBasicMaterial({ color: 0xc9a96e, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
  );
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = -0.027;
  scene2.add(ringMesh);

  coinClone.position.set(0, 0, 0);
  coinClone.rotation.order = 'YXZ';
  coinClone.rotation.set(Math.PI / 2, 0, 0);
  scene2.add(coinClone);

  const coinBar = document.querySelector('[data-coin-bar]');
  const coinLabel = document.querySelector('[data-coin-label]');
  const coinCards = [...document.querySelectorAll('[data-coin-card]')];

  function updateStage2(p, aspect) {
    let rx = Math.PI / 2;
    let ry = 0;
    let dist = 0.118;
    let lookY = 0;

    if (p < 0.24) {
      const t = smootherstep(0.0, 0.24, p);
      rx = lerp(70 * DEG, 90 * DEG, t);
      ry = lerp(-24 * DEG, 0, t);
      dist = lerp(0.128, 0.116, t);
    } else if (p < 0.64) {
      const t = smootherstep(0.24, 0.64, p);
      rx = 90 * DEG;
      ry = t * Math.PI * 2;
      dist = 0.116;
    } else if (p < 0.84) {
      const t = smootherstep(0.64, 0.84, p);
      rx = lerp(90 * DEG, 56 * DEG, t);
      ry = Math.PI * 2 + lerp(0, 28 * DEG, t);
      dist = lerp(0.116, 0.110, t);
    } else {
      const t = smootherstep(0.84, 1.0, p);
      rx = lerp(56 * DEG, 42 * DEG, t);
      ry = Math.PI * 2 + lerp(28 * DEG, 10 * DEG, t);
      dist = lerp(0.110, 0.102, t);
      lookY = lerp(0, -0.002, t);
    }

    coinClone.rotation.set(rx, ry, 0);
    // Sweep key light gently for realistic horology reflection
    const lightAng = lerp(-0.5, 0.9, p);
    coinKey.position.set(Math.sin(lightAng) * 0.26, 0.22, Math.cos(lightAng) * 0.28);

    const safeDist = aspect < 1.15 ? dist * (1.15 / Math.max(0.75, aspect)) : (aspect > 1.4 ? dist * 1.22 : dist);
    cam2.position.set(0, 0.006, safeDist);
    cam2.lookAt(0, lookY, 0);

    if (coinBar) coinBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (coinLabel) {
      if (p < 0.24) coinLabel.textContent = 'RECTO · MOTS 1–12 · 40 × 3 MM';
      else if (p < 0.56) coinLabel.textContent = 'ROTATION 360° · VERSO MOTS 13–24';
      else if (p < 0.82) coinLabel.textContent = 'TRANCHE 3 MM · LAITON MASSIF 31 G';
      else coinLabel.textContent = 'GRILLE BINAIRE 11 BITS · GRAVURE MÉCANIQUE';
    }
    const activeIdx = Math.min(coinCards.length - 1, Math.floor(p * coinCards.length));
    coinCards.forEach((el, idx) => el.classList.toggle('is-active', idx === activeIdx));
  }

  // =========================================================================
  // STAGE 3 — PRECISION PUNCH STUDIO (isolated Poincon + Pointe_1 + JSON)
  // =========================================================================
  const scene3 = new THREE.Scene();
  scene3.background = new THREE.Color(0x06070a);
  scene3.environment = envTex;
  const cam3 = new THREE.PerspectiveCamera(27, 4 / 3, 0.003, 6);

  scene3.add(new THREE.HemisphereLight(0xf6f8ff, 0x10131a, 0.55));
  const pKey = new THREE.DirectionalLight(0xfff4e4, 2.5);
  pKey.position.set(0.16, 0.35, 0.32);
  scene3.add(pKey);
  const pCool = new THREE.DirectionalLight(0xc9dfff, 1.55);
  pCool.position.set(-0.32, 0.18, 0.26);
  scene3.add(pCool);
  const pGold = new THREE.DirectionalLight(0xffd896, 1.9);
  pGold.position.set(0.28, -0.05, -0.28);
  scene3.add(pGold);

  // Subtle calibration axis line in studio background
  const axisLine = new THREE.Mesh(
    new THREE.PlaneGeometry(0.26, 0.00045),
    new THREE.MeshBasicMaterial({ color: 0xc9a96e, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
  );
  axisLine.position.set(0, -0.032, -0.02);
  scene3.add(axisLine);

  scene3.add(punchClone);
  scene3.add(pointeClone);
  const coneClone = punchClone.getObjectByName('Cone_vissable');
  const ressortClone = punchClone.getObjectByName('Ressort_et_poussoir');

  // Center the demo horizontal pose cleanly around (0, 0, 0)
  const punchOffset = new THREE.Vector3(-fDemo.punchPos.x - 0.052, -fDemo.punchPos.y, -fDemo.punchPos.z);

  const punchBar = document.querySelector('[data-punch-bar]');
  const punchLabel = document.querySelector('[data-punch-label]');
  const punchCards = [...document.querySelectorAll('[data-punch-card]')];

  function updateStage3(p, aspect) {
    let dist = 0.275;
    let lookX = 0.006;
    let elev = 9 * DEG;
    let az = 0;

    if (p < 0.20) {
      const t = smootherstep(0.0, 0.20, p);
      sampleMotionOn(punchClone, coneClone, ressortClone, pointeClone, F_REASS_END, punchOffset);
      dist = lerp(0.235, 0.245, t);
      lookX = 0.008;
      az = lerp(-12 * DEG, 0, t);
      elev = lerp(12 * DEG, 8 * DEG, t);
    } else if (p < 0.46) {
      const t = smootherstep(0.20, 0.46, p);
      sampleMotionOn(punchClone, coneClone, ressortClone, pointeClone, lerp(F_UNSCR_START, F_UNSCR_7MM, t), punchOffset);
      dist = lerp(0.245, 0.265, t);
      lookX = lerp(0.008, 0.014, t);
      elev = 8 * DEG;
    } else if (p < 0.66) {
      const t = smootherstep(0.46, 0.66, p);
      sampleMotionOn(punchClone, coneClone, ressortClone, pointeClone, lerp(F_UNSCR_7MM, F_EXPLODE, t), punchOffset);
      dist = lerp(0.275, 0.410, t);
      lookX = lerp(0.014, 0.056, t);
      elev = lerp(8 * DEG, 10 * DEG, t);
    } else if (p < 0.84) {
      const t = smootherstep(0.66, 0.84, p);
      sampleMotionOn(punchClone, coneClone, ressortClone, pointeClone, lerp(F_EXPLODE, F_TIP_ALIGN, t), punchOffset);
      dist = lerp(0.410, 0.395, t);
      lookX = lerp(0.056, 0.048, t);
      elev = lerp(10 * DEG, 12 * DEG, t);
      az = lerp(0, -5 * DEG, t);
    } else {
      const t = smootherstep(0.84, 1.0, p);
      sampleMotionOn(punchClone, coneClone, ressortClone, pointeClone, lerp(F_TIP_ALIGN, F_REASS_END, t), punchOffset);
      dist = lerp(0.395, 0.260, t);
      lookX = lerp(0.048, 0.008, t);
      elev = lerp(12 * DEG, 9 * DEG, t);
      az = lerp(-5 * DEG, 0, t);
    }

    const safeDist = aspect < 1.32 ? dist * (1.32 / Math.max(0.75, aspect)) : dist;
    cam3.position.set(
      lookX + Math.sin(az) * Math.cos(elev) * safeDist,
      Math.sin(elev) * safeDist,
      Math.cos(az) * Math.cos(elev) * safeDist
    );
    cam3.lookAt(lookX, 0, 0);

    if (punchBar) punchBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (punchLabel) {
      if (p < 0.20) punchLabel.textContent = 'POINÇON AUTOMATIQUE · 105 MM ACIER';
      else if (p < 0.46) punchLabel.textContent = 'DÉVISSAGE 5 TOURS · +7 MM';
      else if (p < 0.66) punchLabel.textContent = 'VUE ÉCLATÉE · FILETAGE, RESSORT & POUSSOIR';
      else if (p < 0.84) punchLabel.textContent = 'ALIGNEMENT COAXIAL · POINTE INTERCHANGEABLE';
      else punchLabel.textContent = 'ASSEMBLÉ · 20 MM DE POINTE APPARENTE';
    }
    const activeIdx = Math.min(punchCards.length - 1, Math.floor(p * punchCards.length));
    punchCards.forEach((el, idx) => el.classList.toggle('is-active', idx === activeIdx));
  }

  // =========================================================================
  // STAGE REGISTRY & SCISSOR RENDER LOOP
  // =========================================================================
  const headerEl = document.querySelector('.site-header');
  let headerH = 68;

  const stages = [
    {
      id: 'unboxing',
      el: document.querySelector('[data-v2-stage="unboxing"]'),
      runway: document.querySelector('[data-v2-runway="unboxing"]'),
      sticky: document.querySelector('[data-v2-sticky="unboxing"]'),
      scene: scene1,
      camera: cam1,
      update: updateStage1,
      target: 0,
      current: 0,
      forced: null,
      mode: 'sticky',
    },
    {
      id: 'coin',
      el: document.querySelector('[data-v2-stage="coin"]'),
      runway: document.querySelector('[data-v2-runway="coin"]'),
      scene: scene2,
      camera: cam2,
      update: updateStage2,
      target: 0,
      current: 0,
      forced: null,
      mode: 'section',
    },
    {
      id: 'punch',
      el: document.querySelector('[data-v2-stage="punch"]'),
      runway: document.querySelector('[data-v2-runway="punch"]'),
      scene: scene3,
      camera: cam3,
      update: updateStage3,
      target: 0,
      current: 0,
      forced: null,
      mode: 'section',
    },
  ].filter((s) => s.el && s.runway);

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let needsRender = true;

  function resize() {
    headerH = headerEl ? Math.round(headerEl.getBoundingClientRect().height) : 68;
    document.documentElement.style.setProperty('--v2-header-h', headerH + 'px');
    vw = window.innerWidth;
    vh = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(vw, vh, false);
    needsRender = true;
  }

  function readScroll() {
    for (const s of stages) {
      if (s.forced !== null) continue;
      const r = s.runway.getBoundingClientRect();
      if (s.mode === 'sticky' && s.sticky) {
        const sr = s.sticky.getBoundingClientRect();
        const travel = Math.max(1, r.height - sr.height);
        s.target = clamp01((headerH - r.top) / travel);
      } else {
        const travel = Math.max(1, r.height - (vh - headerH));
        s.target = clamp01((headerH + 40 - r.top) / travel);
      }
    }
    needsRender = true;
  }

  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('resize', () => { resize(); readScroll(); }, { passive: true });

  window.__satonaV2 = {
    ready: false,
    setProgress(id, p) {
      const s = stages.find((x) => x.id === id);
      if (!s) return;
      if (p === null) {
        s.forced = null;
        readScroll();
      } else {
        s.forced = clamp01(p);
        s.target = s.forced;
        s.current = s.forced;
      }
      needsRender = true;
      renderAll();
    },
    getState() {
      return Object.fromEntries(stages.map((s) => [s.id, Number(s.current.toFixed(4))]));
    },
  };

  function renderAll() {
    renderer.setScissorTest(false);
    renderer.setClearColor(0x000000, 0);
    renderer.clear(true, true, true);
    renderer.setScissorTest(true);

    for (const s of stages) {
      const rect = s.el.getBoundingClientRect();
      // Skip off-screen stages cleanly
      if (rect.bottom <= headerH || rect.top >= vh || rect.right <= 0 || rect.left >= vw || rect.width < 2 || rect.height < 2) {
        continue;
      }

      const aspect = rect.width / rect.height;
      if (Math.abs(s.camera.aspect - aspect) > 0.001) {
        s.camera.aspect = aspect;
        s.camera.updateProjectionMatrix();
      }
      s.update(s.current, aspect);

      // Viewport matches the full stage rect so framing never shifts while scrolling
      const vpX = Math.round(rect.left);
      const vpY = Math.round(vh - rect.bottom);
      const vpW = Math.round(rect.width);
      const vpH = Math.round(rect.height);

      // Scissor clips cleanly below the sticky site header
      const clipTop = Math.max(rect.top, headerH);
      const clipBottom = Math.min(rect.bottom, vh);
      const clipLeft = Math.max(rect.left, 0);
      const clipRight = Math.min(rect.right, vw);
      const scW = Math.max(0, Math.round(clipRight - clipLeft));
      const scH = Math.max(0, Math.round(clipBottom - clipTop));
      if (scW < 1 || scH < 1) continue;

      renderer.setViewport(vpX, vpY, vpW, vpH);
      renderer.setScissor(Math.round(clipLeft), Math.round(vh - clipBottom), scW, scH);
      renderer.setClearColor(0x06070a, 1);
      renderer.clear(true, true, true);
      renderer.render(s.scene, s.camera);
    }

    renderer.setScissorTest(false);
    needsRender = false;
  }

  resize();
  readScroll();
  for (const s of stages) s.current = s.target;
  renderAll();
  window.__satonaV2.ready = true;

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const k = 1 - Math.exp(-dt * 22);
    let moving = false;
    for (const s of stages) {
      if (s.forced === null) {
        const diff = s.target - s.current;
        if (Math.abs(diff) > 0.00015) {
          s.current += diff * k;
          moving = true;
        } else if (s.current !== s.target) {
          s.current = s.target;
          moving = true;
        }
      }
    }
    if (needsRender || moving) renderAll();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

initBip39Demo();
init3D().catch((e) => console.error('[accueil-v2]', e));
