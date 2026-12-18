// SATONA · page test de la page d'accueil · séquence 3D pilotée par le défilement de la page
// Adapté de la version d'essai (essai-scroll/main.js), sans titres ni textes.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from './vendor/three/libs/meshopt_decoder.module.js';

const DEG = Math.PI / 180;
const canvas = document.getElementById('scroll3d');
const frame = canvas ? canvas.closest('[data-scroll3d-frame]') : null;
// Les modèles sont à côté de ce script : chemins relatifs, valables même si le site est servi dans un sous-dossier.
const MODEL_BASE = new URL('./modeles/', import.meta.url);

if (canvas && frame) init().catch((e) => console.error('[scroll3d]', e));

async function init() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(0x030303, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030303);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.005, 20);

  // ---------- Lights ----------
  scene.add(new THREE.HemisphereLight(0xfff6e6, 0x20242a, 0.45));
  const key = new THREE.DirectionalLight(0xfff1dc, 2.6);
  key.position.set(0.25, 0.55, 0.35);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 0.05;
  key.shadow.camera.far = 2;
  key.shadow.camera.left = -0.25; key.shadow.camera.right = 0.25;
  key.shadow.camera.top = 0.25; key.shadow.camera.bottom = -0.25;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.0006;
  key.shadow.radius = 6;
  scene.add(key);
  scene.add(key.target);
  const fill = new THREE.DirectionalLight(0xdfe8ff, 1.0);
  fill.position.set(-0.45, 0.25, 0.3);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffe2b0, 2.2);
  rim.position.set(-0.2, 0.35, -0.5);
  scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0xffffff, 1.2);
  rim2.position.set(0.5, 0.1, -0.3);
  scene.add(rim2);
  const front = new THREE.DirectionalLight(0xffffff, 1.1);
  front.position.set(0.05, 0.2, 0.8);
  scene.add(front);

  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.ShadowMaterial({ opacity: 0.55 }));
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  // ---------- Helpers ----------
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  function smooth(a, b, x) { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  function track(keys, p) {
    if (p <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      if (p <= keys[i][0]) {
        const [p0, v0] = keys[i - 1], [p1, v1] = keys[i];
        return lerp(v0, v1, smooth(p0, p1, p));
      }
    }
    return keys[keys.length - 1][1];
  }
  function prepare(root) {
    const mats = new Set();
    root.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m));
      }
    });
    root.userData.mats = [...mats].map((m) => ({ m, opacity: m.opacity, transparent: m.transparent, depthWrite: m.depthWrite }));
    root.userData.lastFade = -1;
    return root;
  }
  function setFade(root, v) {
    v = clamp01(v);
    root.visible = v > 0.002;
    if (!root.visible) { root.userData.lastFade = v; return; }
    if (Math.abs(root.userData.lastFade - v) < 0.002) return;
    root.userData.lastFade = v;
    const solid = v >= 0.999;
    for (const s of root.userData.mats) {
      s.m.opacity = s.opacity * v;
      const tr = solid ? s.transparent : true;
      if (s.m.transparent !== tr) { s.m.transparent = tr; s.m.needsUpdate = true; }
      s.m.depthWrite = solid ? s.depthWrite : false;
    }
  }

  // ---------- Load models ----------
  const gltfLoader = new GLTFLoader();
  gltfLoader.setMeshoptDecoder(MeshoptDecoder);
  const load = (name) => new Promise((res, rej) => gltfLoader.load(new URL(name, MODEL_BASE).href, res, undefined, rej));

  const [coinG, boxG, punchG] = await Promise.all([
    load('SATONA_Piece_40mm.gltf'),
    load('SATONA_Coffret_Genesis.gltf'),
    load('SATONA_Poincon_automatique.gltf'),
  ]);

  const coinModel = prepare(coinG.scene);
  const coinSpin = new THREE.Group(); coinSpin.add(coinModel);
  const coinTilt = new THREE.Group(); coinTilt.add(coinSpin);
  const coin = new THREE.Group(); coin.add(coinTilt);
  scene.add(coin);

  const boxModel = prepare(boxG.scene);
  boxModel.position.set(0, -0.0124, 0);
  const box = new THREE.Group(); box.add(boxModel);
  scene.add(box);
  const lid = boxG.scene.getObjectByName('Couvercle_charniere');
  const flap = boxG.scene.getObjectByName('Rabat_magnetique_charniere');
  const lidQ0 = lid.quaternion.clone();
  const flapQ0 = flap ? flap.quaternion.clone() : null;

  const punchModel = prepare(punchG.scene);
  punchModel.position.set(0, -0.0625, 0);
  const punchSpin = new THREE.Group(); punchSpin.add(punchModel);
  const punchOrient = new THREE.Group(); punchOrient.add(punchSpin);
  const punch = new THREE.Group(); punch.add(punchOrient);
  scene.add(punch);

  const m = { coin, coinTilt, coinSpin, coinModel, box, boxModel, lid, lidQ0, flap, flapQ0, punch, punchOrient, punchSpin, punchModel };

  // ---------- Size ----------
  let W = 1, H = 1;
  function resize() {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    const mobile = window.innerWidth < 760;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 2 : 2));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    readScroll();
  }

  // ---------- Scroll ----------
  // Le défilement naturel de la page pilote la séquence ; rien n'est bloqué.
  // 0 : le cadre arrive par le bas de l'écran (ou est encore en dessous).
  // 1 : le cadre est à peu près centré dans la zone visible sous l'en-tête ; ensuite l'état final est conservé
  //     pendant que le cadre continue de monter et sort par le haut.
  // En remontant, la séquence se rejoue à l'envers.
  let target = 0, current = 0;
  const headerEl = document.querySelector('.site-header');
  function readScroll() {
    const r = frame.getBoundingClientRect();
    const vh = window.innerHeight;
    const headerH = headerEl ? headerEl.getBoundingClientRect().height : 0;
    // début : le cadre est entièrement entré (son bas touche le bas de l'écran)
    const startTop = vh - r.height;
    // fin : le cadre arrive juste sous l'en-tête ; ensuite l'état final est conservé jusqu'à sa sortie
    const endTop = Math.min(startTop - 1, headerH + 12);
    const span = Math.max(1, startTop - endTop);
    target = clamp01((startTop - r.top) / span);
  }
  window.addEventListener('scroll', readScroll, { passive: true });
  window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  resize();
  current = target;

  const params = new URLSearchParams(location.search);
  if (params.has('p3d')) {
    // debug : ?p3d=0.5 place la page pour obtenir cette progression
    const p = clamp01(parseFloat(params.get('p3d')) || 0);
    const r = frame.getBoundingClientRect();
    const y = window.scrollY + r.top - window.innerHeight + p * (window.innerHeight + r.height);
    window.scrollTo(0, y);
    readScroll(); current = target;
  }

  // ---------- Timeline ----------
  const coinAlpha = [[0, 1], [0.07, 1], [0.35, 1], [0.41, 0], [0.71, 0], [0.765, 1]];
  const coinSpinK = [[0, -125], [0.10, -30], [0.20, 170], [0.31, 720], [0.36, 720], [1, 720]];
  const coinTiltK = [[0, 58], [0.10, 50], [0.19, 62], [0.27, 236], [0.33, 232], [0.37, 225], [0.70, 225], [0.71, 404], [1, 408]];
  const coinYK = [[0, -0.004], [0.07, 0], [0.35, 0], [0.41, -0.03], [0.71, -0.03], [0.765, 0]];
  const coinScaleK = [[0, 0.86], [0.07, 1], [0.35, 1], [0.41, 0.9]];

  const boxAlpha = [[0, 0], [0.35, 0], [0.41, 1], [0.665, 1], [0.72, 0]];
  const lidK = [[0, 0], [0.425, 0], [0.535, 110], [1, 110]];
  const flapK = [[0, 0], [0.44, 0], [0.535, 28], [1, 28]];
  const boxRotK = [[0, -24], [0.45, -14], [0.60, 8], [0.665, 12], [0.72, 18]];
  const boxScaleK = [[0, 0.92], [0.41, 1]];

  const punchAlpha = [[0, 0], [0.675, 0], [0.73, 1]];
  const punchFlipK = [[0, 0], [0.735, 0], [0.82, 180], [1, 180]];
  const punchYK = [[0, 0.092], [0.735, 0.088], [0.80, 0.070], [0.86, 0.058], [0.93, 0.054], [1, 0.054]];
  const punchSpinK = [[0, 0], [0.74, 0], [0.95, 160], [1, 170]];
  const punchXK = [[0, 0.06], [0.735, 0.058], [0.86, 0], [1, 0]];

  const camDist = [[0, 0.118], [0.30, 0.104], [0.37, 0.12], [0.42, 0.30], [0.52, 0.32], [0.60, 0.335], [0.665, 0.34], [0.72, 0.30], [0.80, 0.305], [0.86, 0.295], [0.95, 0.285], [1, 0.285]];
  const camElev = [[0, 8], [0.30, 6], [0.42, 20], [0.60, 24], [0.72, 16], [0.84, 10], [1, 9]];
  const camAzim = [[0, 0], [0.36, 0], [0.43, 16], [0.62, -10], [0.72, 0], [0.85, 18], [1, 24]];

  const lookTarget = new THREE.Vector3();
  const camPos = new THREE.Vector3();

  function updateScene(p) {
    setFade(m.coinModel, track(coinAlpha, p));
    m.coin.scale.setScalar(track(coinScaleK, p));
    m.coin.position.set(0, track(coinYK, p), 0);
    m.coinTilt.rotation.set(track(coinTiltK, p) * DEG, 0, 0);
    m.coinSpin.rotation.set(0, track(coinSpinK, p) * DEG, 0);

    setFade(m.boxModel, track(boxAlpha, p));
    m.box.scale.setScalar(track(boxScaleK, p));
    m.box.position.set(0, 0, 0);
    m.box.rotation.set(0, track(boxRotK, p) * DEG, 0);
    const lidAngle = track(lidK, p);
    m.lid.quaternion.copy(m.lidQ0);
    m.lid.rotateX(-lidAngle * DEG); // sens négatif : le couvercle s'ouvre vers le haut et l'arrière
    if (m.flap) {
      m.flap.quaternion.copy(m.flapQ0);
      m.flap.rotateX(-track(flapK, p) * DEG);
    }

    setFade(m.punchModel, track(punchAlpha, p));
    m.punch.scale.setScalar(1);
    m.punch.position.set(track(punchXK, p), track(punchYK, p), 0);
    m.punchOrient.rotation.set(track(punchFlipK, p) * DEG, 0, 0);
    m.punchSpin.rotation.set(0, track(punchSpinK, p) * DEG, 0);

    shadowPlane.position.y = p < 0.38 ? -0.0018 : (p < 0.71 ? -0.0126 : -0.0018);

    // Cadrage : on garde la même taille apparente quelle que soit la forme du cadre,
    // en se basant sur la hauteur visible (le cadre est toujours en 16:9, assez large).
    let dist = track(camDist, p);
    const aspect = camera.aspect;
    const vfov = camera.fov * DEG;
    const refAspect = 16 / 9;
    // distance de référence calculée pour un cadre 16:9 ; si le cadre est plus étroit, on recule
    if (aspect < refAspect) {
      const hRef = 2 * dist * Math.tan(vfov / 2);
      const needW = hRef * refAspect;
      dist = needW / (2 * Math.tan(vfov / 2) * aspect);
    }
    // objets plus grands dans le petit cadre : rapproche la caméra
    dist *= 0.84;
    const elev = track(camElev, p) * DEG;
    const az = track(camAzim, p) * DEG;
    const lookY = track([[0, 0], [0.37, 0], [0.42, 0.004], [0.52, 0.02], [0.66, 0.034], [0.72, 0.062], [0.84, 0.064], [1, 0.062]], p);
    lookTarget.set(0, lookY, 0);
    camPos.set(
      lookTarget.x + Math.sin(az) * Math.cos(elev) * dist,
      lookTarget.y + Math.sin(elev) * dist,
      lookTarget.z + Math.cos(az) * Math.cos(elev) * dist
    );
    camera.position.copy(camPos);
    camera.lookAt(lookTarget);
    camera.clearViewOffset();

    window.__satonaProgress = p;
    window.__satonaTarget = target;
    window.__satonaLid = lidAngle;
  }

  // ---------- Loop ----------
  let last = performance.now();
  function frameLoop(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const k = 1 - Math.exp(-dt * 9);
    current += (target - current) * k;
    if (Math.abs(target - current) < 0.00005) current = target;
    updateScene(current);
    renderer.render(scene, camera);
    window.__satonaFrames = (window.__satonaFrames || 0) + 1;
    requestAnimationFrame(frameLoop);
  }
  window.__satonaReady = true;
  requestAnimationFrame(frameLoop);
}
