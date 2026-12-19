// SATONA · page test · Hero 3D déballage 16:9 piloté par le scroll (kit Genesis complet)
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from './vendor/three/libs/meshopt_decoder.module.js';

const DEG = Math.PI / 180;
const canvas = document.getElementById('scroll3d');
const frame = canvas ? canvas.closest('[data-scroll3d-frame]') : null;
const runway = canvas ? canvas.closest('[data-scroll3d-runway]') : null;
const sticky = canvas ? canvas.closest('[data-scroll3d-sticky]') : null;
const progressBar = frame ? frame.querySelector('[data-scroll3d-bar]') : null;
const MODEL_BASE = new URL('./modeles/', import.meta.url);

if (canvas && frame) init().catch((e) => console.error('[scroll3d]', e));

// ---------- Procedural studio surface textures ----------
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
    cctx.fillStyle = `rgba(${v},${v + 1},${v + 3},0.15)`;
    cctx.fillRect(x, y, w, h);
    const rv = Math.floor(155 + rand() * 55);
    rctx.fillStyle = `rgba(${rv},${rv},${rv},0.16)`;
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

  // Matte obsidian studio surface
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

  // Luxury dark suede/leather unboxing mat covering box + foreground coin & punch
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

  // Hairline brushed gold inlay border around unboxing mat
  const outer = createRoundedRectShape(matW - 0.011, matD - 0.011, matR - 0.004);
  const hole = createRoundedRectShape(matW - 0.0132, matD - 0.0132, matR - 0.0052);
  outer.holes.push(hole);
  const inlayGeo = new THREE.ShapeGeometry(outer, 24);
  inlayGeo.rotateX(-Math.PI / 2);
  const inlay = new THREE.Mesh(
    inlayGeo,
    new THREE.MeshStandardMaterial({
      color: 0xd7bd83,
      roughness: 0.28,
      metalness: 0.9,
    })
  );
  inlay.position.set(0, matH + 0.00075, matCenterZ);
  inlay.receiveShadow = true;
  decor.add(inlay);

  // Subtle warm studio backdrop halo
  const glowCv = document.createElement('canvas');
  glowCv.width = glowCv.height = 256;
  const gctx = glowCv.getContext('2d');
  const grad = gctx.createRadialGradient(128, 128, 8, 128, 128, 128);
  grad.addColorStop(0, 'rgba(215,189,131,0.085)');
  grad.addColorStop(0.45, 'rgba(38,44,56,0.045)');
  grad.addColorStop(1, 'rgba(6,7,10,0)');
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, 256, 256);
  const glowTex = new THREE.CanvasTexture(glowCv);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  const backdropGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.15, 0.65),
    new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false })
  );
  backdropGlow.position.set(0, 0.14, -0.32);
  decor.add(backdropGlow);

  scene.add(decor);
  return { matTopY: matH + 0.0007 };
}

// ---------- Realistic 3D brass dimple (~1 mm diameter, ~0.3 mm visual depth) ----------
function createBrassDimple() {
  const g = new THREE.Group();

  // Recessed dark conical crater visual (1 mm diameter = 0.0005 m radius)
  const craterR = 0.00060;
  const craterCv = document.createElement('canvas');
  craterCv.width = craterCv.height = 128;
  const ctx = craterCv.getContext('2d');
  const rad = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  rad.addColorStop(0.0, 'rgba(10, 7, 3, 1.0)');
  rad.addColorStop(0.38, 'rgba(26, 18, 8, 0.96)');
  rad.addColorStop(0.72, 'rgba(64, 46, 20, 0.85)');
  rad.addColorStop(0.92, 'rgba(150, 118, 62, 0.35)');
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

  // Inner dark shadow cone for oblique viewing angles (simulates 0.3 mm depth)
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

  // Subtle displaced burnished brass lip around the 1 mm indentation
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

async function init() {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(0x06070a, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.14;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x06070a);
  scene.fog = new THREE.FogExp2(0x06070a, 1.15);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(28, 16 / 9, 0.004, 10);

  // ---------- Studio Lighting (brass & brushed/knurled steel) ----------
  scene.add(new THREE.HemisphereLight(0xfff5e4, 0x161a22, 0.52));

  const key = new THREE.DirectionalLight(0xfff1da, 2.4);
  key.position.set(0.24, 0.52, 0.36);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 0.05;
  key.shadow.camera.far = 1.8;
  key.shadow.camera.left = -0.26;
  key.shadow.camera.right = 0.26;
  key.shadow.camera.top = 0.26;
  key.shadow.camera.bottom = -0.26;
  key.shadow.bias = -0.0003;
  key.shadow.normalBias = 0.0006;
  key.shadow.radius = 4;
  scene.add(key);
  scene.add(key.target);

  const fill = new THREE.DirectionalLight(0xcfe0ff, 1.05);
  fill.position.set(-0.44, 0.30, 0.28);
  scene.add(fill);

  const goldRim = new THREE.DirectionalLight(0xffdf9e, 1.8);
  goldRim.position.set(-0.24, 0.34, -0.45);
  scene.add(goldRim);

  const backRim = new THREE.DirectionalLight(0xffffff, 1.2);
  backRim.position.set(0.46, 0.18, -0.34);
  scene.add(backRim);

  const frontSpec = new THREE.DirectionalLight(0xfff5e2, 0.95);
  frontSpec.position.set(0.05, 0.24, 0.72);
  scene.add(frontSpec);

  const { matTopY } = buildAtelierDecor(scene);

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

  // ---------- Load GLB & description.json ----------
  const gltfLoader = new GLTFLoader();
  gltfLoader.setMeshoptDecoder(MeshoptDecoder);
  const [kitGltf, motionData] = await Promise.all([
    (async () => {
      const texts = await Promise.all(
        Array.from({ length: 10 }, (_, i) =>
          fetch(new URL(`kit_part_${String(i).padStart(2, '0')}.b64`, MODEL_BASE).href).then((r) => {
            if (!r.ok) throw new Error(`kit_part_${i} HTTP ${r.status}`);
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
      return new Promise((res, rej) => gltfLoader.parse(buf.buffer, MODEL_BASE.href, res, rej));
    })(),
    fetch(new URL('description.json', MODEL_BASE).href).then((r) => {
      if (!r.ok) throw new Error('description.json HTTP ' + r.status);
      return r.json();
    }),
  ]);

  const kitRoot = kitGltf.scene.getObjectByName('SATONA_Genesis_Kit_Complet') || kitGltf.scene;
  kitRoot.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  kitRoot.position.set(0, matTopY, 0);
  scene.add(kitRoot);

  const lid = kitRoot.getObjectByName('Couvercle_charniere');
  const flap = kitRoot.getObjectByName('Rabat_magnetique_charniere');
  const coin = kitRoot.getObjectByName('Piece_SATONA');
  const punch = kitRoot.getObjectByName('Poincon_automatique_sans_pointe');
  const cone = punch.getObjectByName('Cone_vissable');
  const ressort = punch.getObjectByName('Ressort_et_poussoir');
  const pointe1 = kitRoot.getObjectByName('Pointe_1');

  // Lid & flap hinge angles
  const lidOpenRx = 2 * Math.atan2(lid.quaternion.x, lid.quaternion.w); // ~+77 deg
  const lidClosedRx = Math.PI; // +180 deg = flat closed
  const flapOpenRx = flap ? 2 * Math.atan2(flap.quaternion.x, flap.quaternion.w) : -18 * DEG;
  const flapClosedRx = Math.PI / 2; // +90 deg = folded over front face

  // Coin home & rest poses
  const coinHomePos = coin.position.clone(); // [-0.032, 0.0201, -0.01]
  coin.rotation.order = 'YXZ';
  const coinShowcasePos = new THREE.Vector3(0.0, 0.064, 0.105);
  // Coin local thickness is 3.04 mm (bottom -0.00152, top +0.00152)
  const coinRestPos = new THREE.Vector3(-0.016, 0.00152, 0.095);
  const coinTopY = coinRestPos.y + 0.00152; // 0.00304 m in kit space

  // Target engraving cell on coin recto: Case_02-08_·_intacte001 (dx=+0.00860, dz=+0.01490)
  const strikeX = coinRestPos.x + 0.0086;
  const strikeZ = coinRestPos.z + 0.0149;

  // 3D brass dimple at exact contact cell
  const dimple = createBrassDimple();
  dimple.position.set(strikeX, coinTopY, strikeZ);
  kitRoot.add(dimple);

  // Pre-parse description.json frames (all in kit space / punch local space)
  const frames = motionData.frames.map((f) => ({
    punchPos: new THREE.Vector3(...f.Poincon_automatique_sans_pointe.position_m),
    punchQuat: new THREE.Quaternion(...f.Poincon_automatique_sans_pointe.quaternion_xyzw),
    conePos: new THREE.Vector3(...f.Cone_vissable.position_m),
    coneRotY: f.Cone_vissable.rotation_y_rad_unwrapped,
    ressortPos: new THREE.Vector3(...f.Ressort_et_poussoir.position_m),
    pointePos: new THREE.Vector3(...f.Pointe_1_kit_space.position_m),
    pointeQuat: new THREE.Quaternion(...f.Pointe_1_kit_space.quaternion_xyzw),
  }));

  // Key frame indices from description.json (frame 751 = index 0)
  const F_REST = 0;         // frame 751 (t=0.0s): Poinçon rangé, pointe rangée
  const F_EXT_START = 60;   // frame 811 (t=2.0s): Début extraction poinçon
  const F_DEMO = 164;       // frame 915 (t=5.47s): Poinçon horizontal en position démo
  const F_UNSCR_START = 180;// frame 931 (t=6.0s): Début dévissage
  const F_UNSCR_7MM = 255;  // frame 1006 (t=8.5s): 5 tours, +7 mm
  const F_EXPLODE = 279;    // frame 1030 (t=9.3s): Vue éclatée (+100 mm cône, +28 mm ressort)
  const F_TIP_ALIGN = 360;  // frame 1111 (t=12.0s): Pointe coaxiale prête à remonter
  const F_REASS_END = 490;  // frame 1241 (t=16.33s): Poinçon remonté, 20 mm de pointe apparente

  const fRest = frames[F_REST];
  const fReassEnd = frames[F_REASS_END];

  // Strike geometry constants (punch local +Y points from handle back toward tip)
  // At rest (F_REASS_END): cone tip at y=0.105, tip base at y=0.079, tip length=0.046 -> apex at y=0.125
  const TIP_BASE_LOCAL_Y = 0.079;
  const TIP_LENGTH = 0.046;
  const TIP_APEX_LOCAL_Y = TIP_BASE_LOCAL_Y + TIP_LENGTH; // 0.125 m (20 mm protruding)

  // Clean 90-degree pivot from horizontal demo pose (+X) to vertical downward (-Y)
  const qPivotDown = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -Math.PI / 2);
  const qPunchDown = qPivotDown.clone().multiply(fReassEnd.punchQuat).normalize();

  const strikeHoverPos = new THREE.Vector3(strikeX, coinTopY + TIP_APEX_LOCAL_Y + 0.020, strikeZ);
  const strikeTouchY = coinTopY + TIP_APEX_LOCAL_Y; // 0.12804 m
  const COMPRESSION_M = 0.013; // exact 13 mm compression stroke
  const strikeLiftY = strikeTouchY + 0.018;

  // Final resting pose of assembled punch on unboxing mat in front of the marked coin
  // Horizontal, body left, tip right (+X), radius 0.00615 m -> center at y = 0.00615 m
  const punchFinalPos = new THREE.Vector3(-0.058, 0.00615, 0.132);
  const punchFinalQuat = fReassEnd.punchQuat.clone();

  // Scratch objects (zero GC per frame)
  const xAxis = new THREE.Vector3(1, 0, 0);
  const yAxis = new THREE.Vector3(0, 1, 0);
  const tmpV = new THREE.Vector3();
  const tmpQ = new THREE.Quaternion();
  const lookTarget = new THREE.Vector3();
  const camPos = new THREE.Vector3();

  function sampleMotionFrame(fFloat) {
    const clamped = Math.max(0, Math.min(frames.length - 1, fFloat));
    const i0 = Math.floor(clamped);
    const i1 = Math.min(frames.length - 1, i0 + 1);
    const a = clamped - i0;
    const A = frames[i0];
    const B = frames[i1];

    punch.position.lerpVectors(A.punchPos, B.punchPos, a);
    punch.quaternion.slerpQuaternions(A.punchQuat, B.punchQuat, a);

    cone.position.lerpVectors(A.conePos, B.conePos, a);
    // Unwrapped screw rotation (0 -> 10*pi -> 0), never shortest-path quaternion!
    cone.quaternion.setFromAxisAngle(yAxis, lerp(A.coneRotY, B.coneRotY, a));

    ressort.position.lerpVectors(A.ressortPos, B.ressortPos, a);

    pointe1.position.lerpVectors(A.pointePos, B.pointePos, a);
    pointe1.quaternion.slerpQuaternions(A.pointeQuat, B.pointeQuat, a);
  }

  // Place Pointe_1 rigidly at a given local Y along the assembled punch
  function placePointeOnPunch(tipLocalY) {
    tmpV.set(0, tipLocalY, 0).applyQuaternion(punch.quaternion).add(punch.position);
    pointe1.position.copy(tmpV);
    pointe1.quaternion.copy(punch.quaternion);
  }

  // ---------- Camera Keyframes (plan-séquence 0% -> 100%, generous 16:9 margins) ----------
  const camDistK = [
    [0.00, 0.365],
    [0.15, 0.430],
    [0.25, 0.255],
    [0.305, 0.148],
    [0.395, 0.148],
    [0.425, 0.280],
    [0.515, 0.255],
    [0.590, 0.280],
    [0.650, 0.320],
    [0.750, 0.325],
    [0.840, 0.270],
    [0.875, 0.435],
    [0.925, 0.420],
    [0.950, 0.435],
    [1.000, 0.505],
  ];

  const camElevK = [
    [0.00, 27],
    [0.15, 30],
    [0.25, 44],
    [0.305, 4],
    [0.395, 4],
    [0.425, 22],
    [0.515, 8],
    [0.650, 9],
    [0.750, 12],
    [0.840, 10],
    [0.875, 14],
    [0.925, 13],
    [0.950, 16],
    [1.000, 28],
  ];

  const camAzimK = [
    [0.00, 22],
    [0.15, 14],
    [0.25, 4],
    [0.305, 0],
    [0.395, 0],
    [0.425, 8],
    [0.515, 0],
    [0.650, 0],
    [0.750, -3],
    [0.840, 0],
    [0.875, 12],
    [0.950, 12],
    [1.000, 16],
  ];

  const lookXK = [
    [0.00, 0.000],
    [0.15, 0.000],
    [0.25, 0.000],
    [0.305, 0.000],
    [0.395, 0.000],
    [0.425, -0.010],
    [0.515, -0.018],
    [0.590, 0.004],
    [0.650, 0.030],
    [0.750, 0.028],
    [0.840, -0.008],
    [0.875, -0.008],
    [0.950, -0.008],
    [1.000, 0.000],
  ];

  const lookYK = [
    [0.00, 0.030],
    [0.15, 0.056],
    [0.25, 0.022],
    [0.305, 0.064],
    [0.395, 0.064],
    [0.425, 0.032],
    [0.515, 0.067],
    [0.650, 0.067],
    [0.750, 0.064],
    [0.840, 0.067],
    [0.875, 0.072],
    [0.925, 0.066],
    [0.950, 0.068],
    [1.000, 0.042],
  ];

  const lookZK = [
    [0.00, 0.000],
    [0.15, 0.000],
    [0.25, 0.004],
    [0.305, 0.105],
    [0.395, 0.105],
    [0.425, 0.080],
    [0.515, 0.151],
    [0.650, 0.151],
    [0.750, 0.138],
    [0.840, 0.151],
    [0.875, 0.108],
    [0.950, 0.108],
    [1.000, 0.044],
  ];

  // ---------- Scene Update (pure function of progress p in [0, 1]) ----------
  function updateScene(p) {
    // 1. 0–15% — Ouverture du coffret (rabat magnétique puis couvercle sur charnière arrière)
    const flapT = smootherstep(0.004, 0.048, p);
    const lidT = smootherstep(0.042, 0.150, p);
    if (flap) flap.quaternion.setFromAxisAngle(xAxis, lerp(flapClosedRx, flapOpenRx, flapT));
    lid.quaternion.setFromAxisAngle(xAxis, lerp(lidClosedRx, lidOpenRx, lidT));

    // 2. 25–42% — Présentation de la pièce (recto 1 en haut, verso 13 en haut, pose à plat recto visible)
    if (p <= 0.250) {
      coin.position.copy(coinHomePos);
      coin.rotation.set(0, 0, 0);
    } else if (p < 0.305) {
      // Élévation verticale puis avancée vers la caméra en se redressant
      const liftT = smootherstep(0.250, 0.278, p);
      const fwdT = smootherstep(0.268, 0.305, p);
      const x = lerp(coinHomePos.x, coinShowcasePos.x, fwdT);
      const y = lerp(coinHomePos.y, 0.068, liftT) + lerp(0, coinShowcasePos.y - 0.068, fwdT);
      const z = lerp(coinHomePos.z, coinShowcasePos.z, fwdT);
      coin.position.set(x, y, z);
      coin.rotation.set(lerp(0, Math.PI / 2, fwdT), 0, 0);
    } else if (p < 0.395) {
      // Rotation complète 360° autour de l'axe vertical (logo horizontal, 1 en haut recto, 13 en haut verso)
      coin.position.copy(coinShowcasePos);
      // Pause imperceptible sur le recto (0.305->0.312) puis 360° fluide (0.312->0.395)
      const spinT = smoothstep(0.310, 0.395, p);
      coin.rotation.set(Math.PI / 2, spinT * Math.PI * 2, 0);
    } else if (p < 0.420) {
      // S'incline et vient se poser à plat, recto visible, devant le coffret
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

    // 3. 42–84% — Extraction, Démontage, Insertion pointe, Remontage (description.json)
    //    84–95% — Percussion (descente 13 mm, dernier mm brutal, creux + micro-vibration, remontée)
    //    95–100% — Présentation finale
    let microVibX = 0;
    let microVibY = 0;
    const TRIGGER_P = 0.9255;

    if (p <= 0.420) {
      sampleMotionFrame(F_REST);
    } else if (p < 0.520) {
      // 42–52% — Extraction du poinçon (F_EXT_START -> F_DEMO, en place dès 50.5 %)
      const t = clamp01((p - 0.420) / 0.085);
      sampleMotionFrame(lerp(F_EXT_START, F_DEMO, t));
    } else if (p < 0.605) {
      // 52–60.5% — Démontage partie 1 : 5 tours + 7 mm (F_UNSCR_START -> F_UNSCR_7MM)
      const t = (p - 0.520) / 0.085;
      sampleMotionFrame(lerp(F_UNSCR_START, F_UNSCR_7MM, t));
    } else if (p < 0.650) {
      // 60.5–65% — Démontage partie 2 : vue éclatée complète (F_UNSCR_7MM -> F_EXPLODE)
      const t = (p - 0.605) / 0.045;
      sampleMotionFrame(lerp(F_UNSCR_7MM, F_EXPLODE, t));
    } else if (p < 0.750) {
      // 65–75% — Insertion de la pointe (F_EXPLODE -> F_TIP_ALIGN)
      const t = (p - 0.650) / 0.100;
      sampleMotionFrame(lerp(F_EXPLODE, F_TIP_ALIGN, t));
    } else if (p < 0.840) {
      // 75–84% — Remontage (F_TIP_ALIGN -> F_REASS_END, 20 mm de pointe apparente)
      const t = (p - 0.750) / 0.090;
      sampleMotionFrame(lerp(F_TIP_ALIGN, F_REASS_END, t));
    } else if (p < 0.950) {
      // 84–95% — Percussion
      cone.position.copy(fReassEnd.conePos);
      cone.quaternion.setFromAxisAngle(yAxis, 0);
      ressort.position.copy(fReassEnd.ressortPos);

      if (p < 0.875) {
        // Pivot 90° vers la verticale au-dessus de la case
        const t = smootherstep(0.840, 0.875, p);
        const arcY = Math.sin(t * Math.PI) * 0.032;
        punch.position.lerpVectors(fReassEnd.punchPos, strikeHoverPos, t);
        punch.position.y += arcY;
        punch.quaternion.slerpQuaternions(fReassEnd.punchQuat, qPunchDown, t);
        placePointeOnPunch(TIP_BASE_LOCAL_Y);
      } else if (p < 0.898) {
        // Descente jusqu'au contact de la pointe sur le laiton
        const t = smootherstep(0.875, 0.898, p);
        punch.position.set(strikeX, lerp(strikeHoverPos.y, strikeTouchY, t), strikeZ);
        punch.quaternion.copy(qPunchDown);
        placePointeOnPunch(TIP_BASE_LOCAL_Y);
      } else if (p < 0.926) {
        // Compression de 13 mm : la pointe reste IMMOBILE sur le laiton
        // 0->12 mm progressif (0.898->0.921), dernier 1 mm brutal (0.921->0.926)
        let compM = 0;
        if (p < 0.921) {
          const t12 = smoothstep(0.898, 0.921, p);
          compM = 0.012 * t12;
        } else {
          const tSnap = clamp01((p - 0.921) / 0.005);
          // Courbe d'accélération brutale pour le dernier millimètre
          const snapCurve = Math.pow(tSnap, 3.2);
          compM = 0.012 + 0.001 * snapCurve;
        }
        punch.position.set(strikeX, strikeTouchY - compM, strikeZ);
        punch.quaternion.copy(qPunchDown);
        // Pointe immobile : apex = punch.y - (tipLocalY + TIP_LENGTH) = coinTopY
        placePointeOnPunch(TIP_BASE_LOCAL_Y - compM);
      } else if (p < 0.928) {
        // Instant de déclenchement (compression maximale 13 mm)
        punch.position.set(strikeX, strikeTouchY - COMPRESSION_M, strikeZ);
        punch.quaternion.copy(qPunchDown);
        placePointeOnPunch(TIP_BASE_LOCAL_Y - COMPRESSION_M);
      } else {
        // Remontée du poinçon qui retrouve sa longueur initiale (20 mm apparents)
        const liftT = smootherstep(0.928, 0.950, p);
        const extendT = smootherstep(0.928, 0.942, p);
        const compM = lerp(COMPRESSION_M, 0, extendT);
        const bodyY = lerp(strikeTouchY - COMPRESSION_M, strikeLiftY, liftT);
        punch.position.set(strikeX, bodyY, strikeZ);
        punch.quaternion.copy(qPunchDown);
        placePointeOnPunch(TIP_BASE_LOCAL_Y - compM);
      }

      // Micro-vibration très subtile au moment du déclenchement (déterministe & réversible)
      if (p >= TRIGGER_P && p <= TRIGGER_P + 0.008) {
        const vt = (p - TRIGGER_P) / 0.008;
        const env = Math.exp(-vt * 4.5) * Math.sin(vt * Math.PI * 5);
        microVibX = env * 0.00045;
        microVibY = env * 0.00032;
        punch.position.x += microVibX * 0.5;
      }
    } else {
      // 95–100% — Présentation finale : le poinçon assemblé vient se poser proprement devant la pièce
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

    // Creux permanent sur la pièce dès le déclenchement (réversible au scroll arrière)
    const struck = p >= TRIGGER_P;
    dimple.visible = struck;
    if (struck) {
      const ds = smoothstep(TRIGGER_P, TRIGGER_P + 0.0025, p);
      dimple.scale.setScalar(Math.max(0.05, ds));
    }

    // ---------- Camera ----------
    const dist = track(camDistK, p);
    const elev = track(camElevK, p) * DEG;
    const az = track(camAzimK, p) * DEG;
    lookTarget.set(
      track(lookXK, p) + microVibX,
      matTopY + track(lookYK, p) + microVibY,
      track(lookZK, p)
    );
    camPos.set(
      lookTarget.x + Math.sin(az) * Math.cos(elev) * dist,
      lookTarget.y + Math.sin(elev) * dist,
      lookTarget.z + Math.cos(az) * Math.cos(elev) * dist
    );
    camera.position.copy(camPos);
    camera.lookAt(lookTarget);

    if (progressBar) {
      progressBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }

    window.__satonaProgress = p;
    window.__satonaTarget = target;
  }

  // ---------- Sizing & Scroll ----------
  const headerEl = document.querySelector('.site-header');
  let W = 1;
  let H = 1;
  let target = 0;
  let current = 0;
  let forcedProgress = null;
  let lastRendered = -1;
  let needsRender = true;

  function updateHeaderVar() {
    const hh = headerEl ? Math.round(headerEl.getBoundingClientRect().height) : 68;
    document.documentElement.style.setProperty('--scroll3d-header', hh + 'px');
  }

  function readScroll() {
    if (forcedProgress !== null) return;
    if (runway && sticky) {
      const rRect = runway.getBoundingClientRect();
      const sRect = sticky.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(sticky).top) || 68;
      const travel = Math.max(1, rRect.height - sRect.height);
      target = clamp01((stickyTop - rRect.top) / travel);
    }
  }

  function resize() {
    updateHeaderVar();
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    needsRender = true;
    readScroll();
  }

  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  resize();
  current = target;

  // Helpers for inspection / automated verification
  window.__satonaSetProgress = (p) => {
    forcedProgress = clamp01(p);
    target = forcedProgress;
    current = forcedProgress;
    lastRendered = current;
    needsRender = false;
    updateScene(current);
    renderer.render(scene, camera);
  };
  window.__satonaReleaseProgress = () => {
    forcedProgress = null;
    readScroll();
  };

  const params = new URLSearchParams(location.search);
  if (params.has('p3d')) {
    const p = clamp01(parseFloat(params.get('p3d')) || 0);
    if (runway && sticky) {
      const rRect = runway.getBoundingClientRect();
      const sRect = sticky.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(sticky).top) || 68;
      const travel = Math.max(1, rRect.height - sRect.height);
      const runwayDocTop = window.scrollY + rRect.top;
      window.scrollTo(0, Math.round(runwayDocTop - stickyTop + p * travel));
    }
    readScroll();
    current = target;
  }

  // ---------- Render Loop (tight response + dirty-flag: freezes cleanly & saves GPU) ----------
  let last = performance.now();
  function frameLoop(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (forcedProgress === null) {
      const k = 1 - Math.exp(-dt * 24);
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.00012) current = target;
    }
    if (needsRender || Math.abs(current - lastRendered) > 1e-6) {
      updateScene(current);
      renderer.render(scene, camera);
      lastRendered = current;
      needsRender = false;
      window.__satonaFrames = (window.__satonaFrames || 0) + 1;
    }
    requestAnimationFrame(frameLoop);
  }

  updateScene(current);
  renderer.render(scene, camera);
  lastRendered = current;
  needsRender = false;
  window.__satonaReady = true;
  requestAnimationFrame(frameLoop);
}
