/* ============================================================
   Ardi — أرضي · personalised 3D growth simulation
   - six parametric Tunisian trees
   - natural field scene with photographic backdrop
   - growth timeline, stage HUD, camera views
   - localized MP4 / WebM export with © Hazem Soussi
   ============================================================ */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { t, pick, getLang, formatNumber } from './i18n/index.js';

const FPS = 30;
const PLAY_SECONDS = 26;
const RECORD_SECONDS = { 1: 30, 1.5: 24, 2: 19 };
const CODECS = ['avc1.640028', 'avc1.4d0028', 'avc1.420028', 'avc1.42001f'];

const clamp01 = value => Math.min(1, Math.max(0, value));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, x) => {
  const k = clamp01((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const easeInOut = k => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);

function stageIndexAt(species, progress) {
  let index = 0;
  species.stages.forEach((stage, i) => {
    if (progress >= stage.at) index = i;
  });
  return index;
}

function seededRandom(seed = 20260412) {
  let state = seed >>> 0;
  return () => {
    state += 0x6D2B79F5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function finishTexture(canvas, maxAniso, repeatX = 1, repeatY = 1, srgb = true) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.anisotropy = Math.min(8, maxAniso);
  if (srgb) texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/* ---------- procedural textures ---------- */
function makeBarkTexture(maxAniso, palm = false) {
  const canvas = makeCanvas(256, 512);
  const ctx = canvas.getContext('2d');
  const random = seededRandom(palm ? 71 : 17);
  ctx.fillStyle = palm ? '#8a7350' : '#7c6b52';
  ctx.fillRect(0, 0, 256, 512);

  if (palm) {
    for (let y = 0; y < 512; y += 16) {
      ctx.fillStyle = `rgba(60, 45, 28, ${0.18 + random() * 0.18})`;
      ctx.fillRect(0, y + random() * 5, 256, 3 + random() * 3);
      ctx.fillStyle = `rgba(210, 190, 150, ${0.08 + random() * 0.1})`;
      ctx.fillRect(0, y + 8, 256, 2);
    }
    for (let i = 0; i < 120; i += 1) {
      ctx.fillStyle = `rgba(45, 35, 20, ${0.05 + random() * 0.12})`;
      ctx.fillRect(random() * 256, random() * 512, 1 + random() * 2, 6 + random() * 18);
    }
  } else {
    for (let i = 0; i < 170; i += 1) {
      const x = random() * 256;
      const width = 1 + random() * 4;
      ctx.strokeStyle = `rgba(45, 36, 25, ${0.06 + random() * 0.18})`;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x, -10);
      for (let y = 0; y <= 522; y += 34) {
        ctx.lineTo(x + Math.sin((y + i * 13) * 0.03) * (3 + random() * 5), y);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 80; i += 1) {
      ctx.fillStyle = `rgba(200, 185, 150, ${0.05 + random() * 0.1})`;
      ctx.fillRect(random() * 256, random() * 512, 2 + random() * 8, 2 + random() * 3);
    }
  }
  return finishTexture(canvas, maxAniso, 2, 2);
}

function makeSoilTexture(maxAniso) {
  const canvas = makeCanvas(512, 512);
  const ctx = canvas.getContext('2d');
  const random = seededRandom(33);
  ctx.fillStyle = '#b9ad91';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5200; i += 1) {
    const shade = Math.round(110 + random() * 100);
    ctx.fillStyle = `rgba(${shade}, ${shade - 12}, ${shade - 34}, ${0.12 + random() * 0.35})`;
    const size = 1 + random() * 4;
    ctx.fillRect(random() * 512, random() * 512, size, size);
  }
  for (let i = 0; i < 90; i += 1) {
    ctx.fillStyle = `rgba(90, 80, 62, ${0.15 + random() * 0.25})`;
    ctx.beginPath();
    ctx.ellipse(random() * 512, random() * 512, 2 + random() * 7, 1 + random() * 4, random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  return finishTexture(canvas, maxAniso, 9, 9);
}

function makeLeafTexture(maxAniso, colorA, colorB, long = false) {
  const w = long ? 64 : 128;
  const h = long ? 256 : 128;
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, colorA);
  gradient.addColorStop(0.55, colorB);
  gradient.addColorStop(1, colorA);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  if (long) {
    ctx.moveTo(w * 0.5, 2);
    ctx.quadraticCurveTo(w * 0.98, h * 0.35, w * 0.55, h - 2);
    ctx.quadraticCurveTo(w * 0.02, h * 0.35, w * 0.5, 2);
  } else {
    ctx.moveTo(w * 0.5, 3);
    ctx.bezierCurveTo(w * 0.95, h * 0.22, w * 0.92, h * 0.78, w * 0.5, h - 3);
    ctx.bezierCurveTo(w * 0.08, h * 0.78, w * 0.05, h * 0.22, w * 0.5, 3);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = long ? 1.5 : 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, 6);
  ctx.lineTo(w * 0.5, h - 6);
  ctx.stroke();
  if (!long) {
    ctx.strokeStyle = 'rgba(30,50,25,0.2)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 5; i += 1) {
      const y = h * (0.18 + i * 0.15);
      ctx.beginPath();
      ctx.moveTo(w * 0.5, y);
      ctx.lineTo(w * (0.22 + i * 0.03), y + 12);
      ctx.moveTo(w * 0.5, y);
      ctx.lineTo(w * (0.78 - i * 0.03), y + 12);
      ctx.stroke();
    }
  }
  const texture = finishTexture(canvas, maxAniso, 1, 1);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

function makeGrassTexture(maxAniso) {
  const canvas = makeCanvas(128, 128);
  const ctx = canvas.getContext('2d');
  const random = seededRandom(51);
  ctx.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 26; i += 1) {
    const x = 12 + random() * 104;
    const h = 40 + random() * 74;
    const bend = (random() - 0.5) * 30;
    ctx.strokeStyle = `rgba(${80 + random() * 50}, ${105 + random() * 50}, ${45 + random() * 40}, ${0.5 + random() * 0.45})`;
    ctx.lineWidth = 1.2 + random() * 2.2;
    ctx.beginPath();
    ctx.moveTo(x, 128);
    ctx.quadraticCurveTo(x + bend * 0.4, 128 - h * 0.6, x + bend, 128 - h);
    ctx.stroke();
  }
  const texture = finishTexture(canvas, maxAniso, 1, 1);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/* ---------- geometry helpers ---------- */
function branchMesh(start, end, radiusStart, radiusEnd, material, radial = 7) {
  const direction = end.clone().sub(start);
  const length = direction.length();
  if (length < 0.001) return null;
  const geometry = new THREE.CylinderGeometry(radiusEnd, radiusStart, length, radial, 1, true);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function addBroadleafTree(cfg, random, barkMaterial, leafMaterial, fruitMaterial, flowerMaterial, maxAniso) {
  const group = new THREE.Group();
  const height = cfg.height;
  const trunkHeight = cfg.trunkHeight;
  const spread = cfg.spread;
  const trunkRadius = cfg.trunkRadius;
  const type = cfg.type;
  const tips = [];
  const isShrub = type === 'pomegranate';
  const isOlive = type === 'olive';

  const trunkBase = new THREE.Vector3(0, 0, 0);
  const trunkTop = new THREE.Vector3(
    (random() - 0.5) * 0.08,
    trunkHeight,
    (random() - 0.5) * 0.08
  );

  if (isShrub) {
    const stems = cfg.branches;
    for (let i = 0; i < stems; i += 1) {
      const angle = (i / stems) * Math.PI * 2 + random() * 0.4;
      const start = new THREE.Vector3(Math.cos(angle) * 0.06, 0, Math.sin(angle) * 0.06);
      const dir = new THREE.Vector3(
        Math.cos(angle) * (0.22 + random() * 0.14),
        1,
        Math.sin(angle) * (0.22 + random() * 0.14)
      ).normalize();
      addBranch(start, dir, trunkHeight * (0.9 + random() * 0.2), trunkRadius * 0.6, 2);
    }
  } else if (isOlive) {
    const split = trunkHeight * 0.55;
    const mid = trunkBase.clone().lerp(trunkTop, split / trunkHeight);
    group.add(branchMesh(trunkBase, mid, trunkRadius, trunkRadius * 0.78, barkMaterial, 9));
    const limbs = 2 + Math.floor(random() * 2);
    for (let i = 0; i < limbs; i += 1) {
      const angle = (i / limbs) * Math.PI * 2 + random() * 0.7;
      const end = new THREE.Vector3(
        Math.cos(angle) * spread * 0.42,
        trunkHeight * (0.95 + random() * 0.2),
        Math.sin(angle) * spread * 0.42
      );
      group.add(branchMesh(mid, end, trunkRadius * 0.72, trunkRadius * 0.44, barkMaterial, 7));
      const dir = end.clone().sub(mid).normalize();
      addBranch(end, dir, height * 0.26, trunkRadius * 0.42, 2);
    }
  } else {
    group.add(branchMesh(trunkBase, trunkTop, trunkRadius, trunkRadius * 0.66, barkMaterial, 9));
    const main = cfg.branches;
    for (let i = 0; i < main; i += 1) {
      const angle = (i / main) * Math.PI * 2 + random() * 0.55;
      const lean = 0.5 + random() * 0.25;
      const dir = new THREE.Vector3(
        Math.cos(angle) * lean,
        1.05,
        Math.sin(angle) * lean
      ).normalize();
      addBranch(trunkTop, dir, height * 0.34, trunkRadius * 0.58, 2);
    }
  }

  function addBranch(start, dir, length, radius, depth) {
    const end = start.clone().addScaledVector(dir, length);
    const mesh = branchMesh(start, end, radius, radius * 0.56, barkMaterial, depth > 1 ? 7 : 5);
    if (mesh) group.add(mesh);
    if (depth <= 0) {
      tips.push(end);
      return;
    }
    const children = depth >= 2 ? 2 : 2;
    const baseAngle = Math.atan2(dir.z, dir.x);
    for (let i = 0; i < children; i += 1) {
      const angle = baseAngle + (i - (children - 1) / 2) * (0.8 + random() * 0.7);
      const tilt = 0.38 + random() * 0.38;
      const childDir = new THREE.Vector3(
        Math.cos(angle) * Math.sin(tilt),
        Math.cos(tilt) + 0.12,
        Math.sin(angle) * Math.sin(tilt)
      ).normalize();
      addBranch(end, childDir, length * (0.62 + random() * 0.14), radius * 0.55, depth - 1);
    }
  }

  const canopyCenter = new THREE.Vector3(
    0,
    trunkHeight + (height - trunkHeight) * (isShrub ? 0.5 : 0.55),
    0
  );
  const radiusX = spread * (isShrub ? 1.65 : 1.75);
  const radiusY = (height - trunkHeight) * (isShrub ? 0.52 : 0.46);
  const radiusZ = spread * (isShrub ? 1.65 : 1.75);

  /* leaves */
  const leafCount = cfg.leafCount;
  const leafGeometry = new THREE.PlaneGeometry(1, 1);
  const leaves = new THREE.InstancedMesh(leafGeometry, leafMaterial, leafCount);
  leaves.castShadow = false;
  leaves.receiveShadow = false;
  const dummy = new THREE.Object3D();
  const colorA = new THREE.Color(cfg.leafColor);
  const colorB = new THREE.Color(cfg.leafColor2);
  for (let i = 0; i < leafCount; i += 1) {
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    const r = Math.pow(random(), 0.32);
    const x = Math.sin(phi) * Math.cos(theta) * radiusX * r;
    const y = Math.cos(phi) * radiusY * r * 0.9;
    const z = Math.sin(phi) * Math.sin(theta) * radiusZ * r;
    dummy.position.set(x, Math.max(0.35, canopyCenter.y + y), z);
    dummy.rotation.set(random() * Math.PI, random() * Math.PI * 2, random() * Math.PI);
    const scale = cfg.leafSize * (0.72 + random() * 0.7);
    dummy.scale.set(scale * (isShrub ? 0.9 : 1), scale * (isShrub ? 1.3 : 1.1), 1);
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);
    leaves.setColorAt(i, colorA.clone().lerp(colorB, random()));
  }
  leaves.instanceMatrix.needsUpdate = true;
  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  group.add(leaves);

  /* fruits */
  const fruitCount = cfg.fruitCount;
  const fruitGeometry = new THREE.SphereGeometry(1, 10, 8);
  const fruits = new THREE.InstancedMesh(fruitGeometry, fruitMaterial, fruitCount);
  const fruitA = new THREE.Color(cfg.fruitColor);
  const fruitB = new THREE.Color(cfg.fruitColor2);
  for (let i = 0; i < fruitCount; i += 1) {
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(1 - random() * 1.1);
    const r = 0.35 + random() * 0.6;
    const x = Math.sin(phi) * Math.cos(theta) * radiusX * r;
    const y = Math.cos(phi) * radiusY * r * 0.8 - radiusY * 0.12;
    const z = Math.sin(phi) * Math.sin(theta) * radiusZ * r;
    dummy.position.set(x, Math.max(0.5, canopyCenter.y + y), z);
    dummy.rotation.set(0, random() * Math.PI * 2, 0);
    let sx = cfg.fruitSize;
    let sy = cfg.fruitSize;
    let sz = cfg.fruitSize;
    if (cfg.fruitShape === 'fig') { sy *= 1.35; sz *= 0.82; }
    if (cfg.fruitShape === 'olive') { sy *= 1.45; sx *= 0.72; sz *= 0.72; }
    if (cfg.fruitShape === 'almond') { sy *= 1.7; sx *= 0.66; sz *= 0.5; }
    if (cfg.fruitShape === 'pomegranate') { sy *= 1.1; }
    if (cfg.fruitShape === 'date') { sy *= 1.8; sx *= 0.55; sz *= 0.55; }
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    fruits.setMatrixAt(i, dummy.matrix);
    fruits.setColorAt(i, fruitA.clone().lerp(fruitB, random()));
  }
  fruits.instanceMatrix.needsUpdate = true;
  if (fruits.instanceColor) fruits.instanceColor.needsUpdate = true;
  group.add(fruits);

  /* flowers */
  let flowers = null;
  let flowerCount = 0;
  if (cfg.flower) {
    flowerCount = cfg.flowerCount || 120;
    const flowerGeometry = new THREE.SphereGeometry(1, 6, 5);
    flowers = new THREE.InstancedMesh(flowerGeometry, flowerMaterial, flowerCount);
    const flowerColor = new THREE.Color(cfg.flower);
    for (let i = 0; i < flowerCount; i += 1) {
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(1 - random() * 0.9);
      const r = 0.4 + random() * 0.55;
      dummy.position.set(
        Math.sin(phi) * Math.cos(theta) * radiusX * r,
        canopyCenter.y + Math.cos(phi) * radiusY * r * 0.75,
        Math.sin(phi) * Math.sin(theta) * radiusZ * r
      );
      dummy.rotation.set(0, 0, 0);
      const size = cfg.fruitSize * (0.55 + random() * 0.35);
      dummy.scale.setScalar(size);
      dummy.updateMatrix();
      flowers.setMatrixAt(i, dummy.matrix);
      flowers.setColorAt(i, flowerColor.clone().offsetHSL(0, 0, (random() - 0.5) * 0.08));
    }
    flowers.instanceMatrix.needsUpdate = true;
    if (flowers.instanceColor) flowers.instanceColor.needsUpdate = true;
    group.add(flowers);
  }

  return { group, leaves, fruits, flowers, leafCount, fruitCount, flowerCount, canopyCenter };
}

function addPalmTree(cfg, random, barkMaterial, leafMaterial, fruitMaterial, maxAniso) {
  const group = new THREE.Group();
  const trunkHeight = cfg.trunkHeight;
  const trunkRadius = cfg.trunkRadius;
  const crown = new THREE.Vector3(0, trunkHeight, 0);

  // curved trunk
  const segments = 12;
  let prev = new THREE.Vector3(0, 0, 0);
  for (let i = 1; i <= segments; i += 1) {
    const t = i / segments;
    const next = new THREE.Vector3(
      Math.sin(t * 2.4) * 0.16,
      trunkHeight * t,
      Math.sin(t * 1.6) * 0.08
    );
    const radius = trunkRadius * (1 - t * 0.22);
    const mesh = branchMesh(prev, next, radius * 1.05, radius * 0.92, barkMaterial, 10);
    if (mesh) group.add(mesh);
    prev = next;
  }
  crown.copy(prev);

  // fronds
  const frondCount = cfg.branches;
  const steps = 22;
  const leafletTotal = frondCount * steps * 2;
  const leafletGeometry = new THREE.PlaneGeometry(1, 1);
  const fronds = new THREE.InstancedMesh(leafletGeometry, leafMaterial, leafletTotal);
  const dummy = new THREE.Object3D();
  const colorA = new THREE.Color(cfg.leafColor);
  const colorB = new THREE.Color(cfg.leafColor2);
  let index = 0;
  for (let f = 0; f < frondCount; f += 1) {
    const azimuth = (f / frondCount) * Math.PI * 2 + random() * 0.14;
    const length = cfg.spread * (2.1 + random() * 0.55);
    for (let s = 0; s < steps; s += 1) {
      const t = s / (steps - 1);
      const reach = length * t;
      const droop = (0.18 + t * t * 0.55) * length;
      const px = Math.cos(azimuth) * reach;
      const pz = Math.sin(azimuth) * reach;
      const py = crown.y + Math.sin(t * Math.PI * 0.6) * 0.55 - droop * 0.7;
      for (let side = -1; side <= 1; side += 2) {
        const perp = azimuth + Math.PI / 2;
        const leafletLength = 0.62 * (1 - t * 0.55) * (cfg.leafSize / 1.75);
        dummy.position.set(
          px + Math.cos(perp) * side * leafletLength * 0.5,
          py - leafletLength * 0.15,
          pz + Math.sin(perp) * side * leafletLength * 0.5
        );
        dummy.rotation.set(
          Math.PI / 2 - 0.5 - t * 0.4,
          -azimuth + (side < 0 ? Math.PI : 0),
          side * 0.5
        );
        dummy.scale.set(leafletLength * 0.24, leafletLength, 1);
        dummy.updateMatrix();
        fronds.setMatrixAt(index, dummy.matrix);
        fronds.setColorAt(index, colorA.clone().lerp(colorB, random() * 0.8));
        index += 1;
      }
    }
  }
  fronds.instanceMatrix.needsUpdate = true;
  if (fronds.instanceColor) fronds.instanceColor.needsUpdate = true;
  fronds.castShadow = true;
  group.add(fronds);

  // dates
  const fruitCount = cfg.fruitCount;
  const fruitGeometry = new THREE.SphereGeometry(1, 8, 6);
  const fruits = new THREE.InstancedMesh(fruitGeometry, fruitMaterial, fruitCount);
  const fruitA = new THREE.Color(cfg.fruitColor);
  const fruitB = new THREE.Color(cfg.fruitColor2);
  for (let i = 0; i < fruitCount; i += 1) {
    const cluster = Math.floor(random() * 10);
    const angle = (cluster / 10) * Math.PI * 2;
    const radius = 0.28 + random() * 0.4;
    dummy.position.set(
      Math.cos(angle) * radius,
      crown.y - 0.25 - random() * 1.05,
      Math.sin(angle) * radius
    );
    dummy.rotation.set(random() * 0.4, random() * Math.PI, random() * 0.4);
    const size = cfg.fruitSize * (0.8 + random() * 0.5);
    dummy.scale.set(size * 0.7, size * 1.8, size * 0.7);
    dummy.updateMatrix();
    fruits.setMatrixAt(i, dummy.matrix);
    fruits.setColorAt(i, fruitA.clone().lerp(fruitB, random()));
  }
  fruits.instanceMatrix.needsUpdate = true;
  if (fruits.instanceColor) fruits.instanceColor.needsUpdate = true;
  group.add(fruits);

  return { group, leaves: fronds, fruits, flowers: null, leafCount: leafletTotal, fruitCount, flowerCount: 0, canopyCenter: crown };
}

/* ---------- video card helpers ---------- */
function setCanvasFont(ctx, lang, size, weight = '400', display = false) {
  const family = lang === 'ar'
    ? (display ? '"Noto Naskh Arabic"' : '"Noto Sans Arabic"')
    : (display ? '"Cormorant Garamond"' : '"Source Sans 3"');
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.direction = lang === 'ar' ? 'rtl' : 'ltr';
  ctx.textAlign = lang === 'ar' ? 'right' : 'left';
}

function fitCanvasText(ctx, lang, text, maxWidth, startSize, minSize, weight, display) {
  let size = startSize;
  setCanvasFont(ctx, lang, size, weight, display);
  while (ctx.measureText(text).width > maxWidth && size > minSize) {
    size -= 2;
    setCanvasFont(ctx, lang, size, weight, display);
  }
  return size;
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function drawBrandMark(ctx, x, y, size, color = '#f4efdf') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.045);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + size);
  ctx.lineTo(x, y + size * 0.42);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.55);
  ctx.bezierCurveTo(x, y + size * 0.12, x + size * 0.32, y + size * 0.02, x + size * 0.52, y + size * 0.02);
  ctx.bezierCurveTo(x + size * 0.52, y + size * 0.4, x + size * 0.24, y + size * 0.55, x, y + size * 0.55);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.68);
  ctx.bezierCurveTo(x - size * 0.34, y + size * 0.42, x - size * 0.46, y + size * 0.18, x - size * 0.48, y + size * 0.12);
  ctx.bezierCurveTo(x - size * 0.2, y + size * 0.16, x - size * 0.02, y + size * 0.38, x, y + size * 0.68);
  ctx.fill();
  ctx.restore();
}

function drawVignette(ctx, width, height) {
  const gradient = ctx.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.3, width / 2, height / 2, Math.max(width, height) * 0.72);
  gradient.addColorStop(0, 'rgba(0,0,0,0)');
  gradient.addColorStop(1, 'rgba(18,28,15,0.34)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}

function drawIntroCard(ctx, width, height, lang, alpha, plan) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#24381f');
  gradient.addColorStop(0.55, '#3b5730');
  gradient.addColorStop(1, '#567044');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.arc(width * 0.82, height * 0.18, Math.min(width, height) * (0.22 + i * 0.1), 0, Math.PI * 2);
    ctx.stroke();
  }

  const rtl = lang === 'ar';
  const anchorX = rtl ? width * 0.9 : width * 0.1;
  const markX = rtl ? width * 0.9 : width * 0.1;
  drawBrandMark(ctx, markX, height * 0.14, Math.min(width, height) * 0.09);
  const brand = rtl ? 'أرضي' : 'ARDI';
  ctx.textAlign = rtl ? 'right' : 'left';
  ctx.fillStyle = '#f4efdf';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.045, '600', true);
  ctx.fillText(brand, anchorX, height * 0.34);
  ctx.fillStyle = 'rgba(244,239,223,0.62)';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.018, '600');
  ctx.fillText(lang === 'ar' ? 'منصة الفلاح الحديث' : lang === 'fr' ? "La plateforme de l'agriculteur moderne" : "The modern farmer's platform", anchorX, height * 0.39);

  const farmName = plan.profile.farmName || (lang === 'ar' ? 'مزرعتي' : lang === 'fr' ? 'Mon exploitation' : 'My farm');
  ctx.fillStyle = '#ffffff';
  fitCanvasText(ctx, lang, farmName, width * 0.7, Math.min(width, height) * 0.075, Math.min(width, height) * 0.035, '700', true);
  ctx.fillText(farmName, anchorX, height * 0.58);

  const details = `${pick(plan.species.name)} · ${pick(plan.variety.name)}`;
  ctx.fillStyle = 'rgba(244,239,223,0.88)';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.028, '600');
  ctx.fillText(details, anchorX, height * 0.66);
  ctx.fillStyle = 'rgba(244,239,223,0.6)';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.022, '400');
  ctx.fillText(`${pick(plan.region.name)} · ${pick(plan.soil.name)} · ${pick(plan.irrigation.name)}`, anchorX, height * 0.71);

  ctx.fillStyle = 'rgba(244,239,223,0.55)';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.016, '400');
  ctx.fillText(t('common.signature'), anchorX, height * 0.92);
  ctx.restore();
}

function drawOutroCard(ctx, width, height, lang, alpha, plan) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#22351d');
  gradient.addColorStop(1, '#4b653a');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.arc(width * 0.18, height * 0.22, Math.min(width, height) * (0.2 + i * 0.1), 0, Math.PI * 2);
    ctx.stroke();
  }

  drawBrandMark(ctx, width * 0.5 - Math.min(width, height) * 0.045, height * 0.18, Math.min(width, height) * 0.09);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f4efdf';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.06, '600', true);
  ctx.fillText(lang === 'ar' ? 'أرضي' : 'ARDI', width * 0.5, height * 0.42);
  ctx.fillStyle = 'rgba(244,239,223,0.7)';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.022, '400');
  ctx.fillText(lang === 'ar' ? 'منصة الفلاح الحديث' : lang === 'fr' ? "La plateforme de l'agriculteur moderne" : "The modern farmer's platform", width * 0.5, height * 0.48);

  ctx.fillStyle = 'rgba(244,239,223,0.9)';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.022, '600');
  ctx.fillText(`${plan.profile.farmName || ''}`, width * 0.5, height * 0.56);
  ctx.fillStyle = 'rgba(244,239,223,0.55)';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.016, '400');
  ctx.fillText(t('record.disclaimer'), width * 0.5, height * 0.62);

  ctx.fillStyle = '#e7dcc2';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.018, '700');
  ctx.fillText(t('common.signature'), width * 0.5, height * 0.86);
  ctx.restore();
}

function drawSceneFrame(ctx, sourceCanvas, width, height, value, progress, time, intro, main, outro, lang, plan) {
  const total = intro + main + outro;
  const fade = 0.35;
  if (time < intro) {
    const alpha = Math.min(1, time / fade, (intro - time) / fade);
    drawIntroCard(ctx, width, height, lang, clamp01(alpha), plan);
    return;
  }
  if (time > intro + main) {
    const local = time - intro - main;
    const alpha = Math.min(1, local / fade, (outro - local) / fade);
    drawOutroCard(ctx, width, height, lang, clamp01(alpha), plan);
    return;
  }

  const sourceWidth = sourceCanvas.width;
  const sourceHeight = sourceCanvas.height;
  const scale = Math.max(width / sourceWidth, height / sourceHeight);
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  ctx.drawImage(sourceCanvas, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);

  const gradient = ctx.createLinearGradient(0, height * 0.55, 0, height);
  gradient.addColorStop(0, 'rgba(16,26,13,0)');
  gradient.addColorStop(1, 'rgba(16,26,13,0.62)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, height * 0.55, width, height * 0.45);

  // watermark
  const pad = width * 0.035;
  ctx.save();
  ctx.globalAlpha = 0.9;
  drawBrandMark(ctx, pad, pad, Math.min(width, height) * 0.045, '#f4efdf');
  ctx.textAlign = 'left';
  ctx.fillStyle = '#f4efdf';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.018, '700');
  ctx.fillText(lang === 'ar' ? 'أرضي' : 'ARDI', pad + Math.min(width, height) * 0.06, pad + Math.min(width, height) * 0.022);
  ctx.fillStyle = 'rgba(244,239,223,0.7)';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.014, '400');
  const farm = plan.profile.farmName || '';
  ctx.fillText(farm, pad + Math.min(width, height) * 0.06, pad + Math.min(width, height) * 0.044);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(244,239,223,0.75)';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.013, '400');
  ctx.fillText(t('common.signature'), width - pad, pad + Math.min(width, height) * 0.022);
  ctx.restore();

  // stage caption
  const stageIndex = stageIndexAt(plan.species, value);
  const stage = plan.species.stages[stageIndex];
  const year = Math.max(1, Math.round(value * plan.timelineYears));
  const captionX = lang === 'ar' ? width - pad : pad;
  ctx.save();
  ctx.textAlign = lang === 'ar' ? 'right' : 'left';
  ctx.fillStyle = 'rgba(244,239,223,0.72)';
  setCanvasFont(ctx, lang, Math.min(width, height) * 0.015, '600');
  ctx.fillText(`${t('simulation.stageLabel')} ${stageIndex + 1}/${plan.species.stages.length} · ${t('simulation.yearLabel')} ${year}`, captionX, height - pad - 12);
  ctx.fillStyle = '#ffffff';
  fitCanvasText(ctx, lang, pick(stage.name), width * 0.62, Math.min(width, height) * 0.034, Math.min(width, height) * 0.018, '700', true);
  ctx.fillText(pick(stage.name), captionX, height - pad - Math.min(width, height) * 0.038);
  ctx.restore();

  // progress bar
  const barWidth = width - pad * 2;
  const barY = height - pad;
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  roundRect(ctx, pad, barY, barWidth, Math.max(3, height * 0.005), 99);
  ctx.fill();
  ctx.fillStyle = '#d9a25f';
  roundRect(ctx, pad, barY, barWidth * clamp01(progress), Math.max(3, height * 0.005), 99);
  ctx.fill();
}

/* ============================================================
   INIT
   ============================================================ */
export function initSimulation({ mount, plan, onStageChange }) {
  const cfg = plan.species.scene;
  const lang = getLang();
  const random = seededRandom(20261204 + plan.species.id.length * 37);
  const maxAniso = 4;

  mount.innerHTML = '';
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(Math.max(1, mount.clientWidth), Math.max(1, mount.clientHeight), false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.setAttribute('aria-label', t('simulation.sceneLabel'));
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const skyColor = new THREE.Color(cfg.backdropTint).lerp(new THREE.Color('#f6f4e8'), 0.35);
  scene.background = skyColor;
  scene.fog = new THREE.Fog(skyColor, 22, 60);

  const camera = new THREE.PerspectiveCamera(38, Math.max(0.1, mount.clientWidth / mount.clientHeight), 0.1, 120);
  camera.position.set(5.2, 3.0, 6.6);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, Math.max(0.7, cfg.height * 0.24), 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 2.0;
  controls.maxDistance = 28;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.autoRotateSpeed = 0.55;
  controls.update();

  /* lights */
  const hemisphere = new THREE.HemisphereLight(0xdfeef5, 0x6a5a3d, 1.25);
  scene.add(hemisphere);
  const sun = new THREE.DirectionalLight(0xfff0d2, 2.35);
  sun.position.set(9, 15, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -12;
  sun.shadow.camera.right = 12;
  sun.shadow.camera.top = 14;
  sun.shadow.camera.bottom = -10;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 45;
  sun.shadow.bias = -0.0008;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xcfe0e8, 0.45);
  fill.position.set(-8, 5, -6);
  scene.add(fill);
  const ambient = new THREE.AmbientLight(0xffffff, 0.18);
  scene.add(ambient);

  /* ground */
  const soilTexture = makeSoilTexture(maxAniso);
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(34, 72),
    new THREE.MeshStandardMaterial({ map: soilTexture, color: new THREE.Color(cfg.ground), roughness: 1, metalness: 0 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.01;
  ground.receiveShadow = true;
  scene.add(ground);

  /* mulch / basin */
  const mulch = new THREE.Mesh(
    new THREE.RingGeometry(0.72, 1.72, 56),
    new THREE.MeshStandardMaterial({ color: 0x6f5033, roughness: 1, metalness: 0, transparent: true, opacity: 0.82 })
  );
  mulch.rotation.x = -Math.PI / 2;
  mulch.position.y = 0.012;
  mulch.receiveShadow = true;
  scene.add(mulch);

  const basin = new THREE.Mesh(
    new THREE.RingGeometry(1.72, 1.86, 56),
    new THREE.MeshStandardMaterial({ color: 0x8b7b58, roughness: 1 })
  );
  basin.rotation.x = -Math.PI / 2;
  basin.position.y = 0.014;
  scene.add(basin);

  if (plan.irrigation.id === 'drip') {
    const drip = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.018, 6, 64),
      new THREE.MeshStandardMaterial({ color: 0x1f2a1b, roughness: 0.65 })
    );
    drip.rotation.x = Math.PI / 2;
    drip.position.y = 0.035;
    scene.add(drip);
    const line = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 1.2, 5),
      new THREE.MeshStandardMaterial({ color: 0x1f2a1b, roughness: 0.65 })
    );
    line.position.set(1.18, 0.6, 0);
    line.rotation.z = Math.PI / 2;
    scene.add(line);
  } else if (plan.irrigation.id === 'furrow') {
    const furrow = new THREE.Mesh(
      new THREE.RingGeometry(1.9, 2.3, 56),
      new THREE.MeshStandardMaterial({ color: 0x5f5136, roughness: 1 })
    );
    furrow.rotation.x = -Math.PI / 2;
    furrow.position.y = 0.008;
    scene.add(furrow);
  }

  /* grass tufts */
  const grassTexture = makeGrassTexture(maxAniso);
  const grassMaterial = new THREE.MeshStandardMaterial({
    map: grassTexture, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 1, color: 0xffffff
  });
  const grassCount = 240;
  const grass = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), grassMaterial, grassCount);
  const grassDummy = new THREE.Object3D();
  const grassColor = new THREE.Color(cfg.leafColor2).lerp(new THREE.Color('#b5a15f'), 0.35);
  for (let i = 0; i < grassCount; i += 1) {
    const angle = random() * Math.PI * 2;
    const radius = 2.3 + Math.pow(random(), 0.7) * 12;
    const height = 0.18 + random() * 0.4;
    grassDummy.position.set(Math.cos(angle) * radius, height * 0.5, Math.sin(angle) * radius);
    grassDummy.rotation.set(0, random() * Math.PI * 2, 0);
    grassDummy.scale.set(height * (0.55 + random() * 0.4), height, 1);
    grassDummy.updateMatrix();
    grass.setMatrixAt(i, grassDummy.matrix);
    grass.setColorAt(i, grassColor.clone().offsetHSL(0, 0, (random() - 0.5) * 0.14));
  }
  grass.instanceMatrix.needsUpdate = true;
  if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
  grass.receiveShadow = true;
  scene.add(grass);

  /* backdrop */
  const backdropGroup = new THREE.Group();
  const backdropTexture = new THREE.TextureLoader().load('assets/img/olive-grove-backdrop.jpg', texture => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    backdropMaterial.map = texture;
    backdropMaterial.needsUpdate = true;
  });
  const backdropMaterial = new THREE.MeshBasicMaterial({
    map: backdropTexture,
    color: new THREE.Color(cfg.backdropTint),
    fog: false,
    depthWrite: false
  });
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(78, 44), backdropMaterial);
  backdrop.position.set(0, 21, -30);
  backdrop.renderOrder = -2;
  backdropGroup.add(backdrop);
  scene.add(backdropGroup);

  /* tree materials */
  const barkTexture = makeBarkTexture(maxAniso, cfg.type === 'palm');
  const barkMaterial = new THREE.MeshStandardMaterial({ map: barkTexture, color: 0xffffff, roughness: 0.96 });
  const leafTexture = makeLeafTexture(maxAniso, cfg.leafColor, cfg.leafColor2, cfg.type === 'palm');
  const leafMaterial = new THREE.MeshStandardMaterial({
    map: leafTexture,
    alphaTest: 0.45,
    side: THREE.DoubleSide,
    roughness: 0.92,
    metalness: 0,
    color: 0xffffff
  });
  const fruitMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.48, metalness: 0.02 });
  const flowerMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82 });

  const tree = cfg.type === 'palm'
    ? addPalmTree(cfg, random, barkMaterial, leafMaterial, fruitMaterial, maxAniso)
    : addBroadleafTree(cfg, random, barkMaterial, leafMaterial, fruitMaterial, flowerMaterial, maxAniso);
  const treeGroup = new THREE.Group();
  treeGroup.add(tree.group);
  scene.add(treeGroup);

  /* stones */
  const stoneMaterial = new THREE.MeshStandardMaterial({ color: 0x9b937f, roughness: 1 });
  for (let i = 0; i < 9; i += 1) {
    const angle = random() * Math.PI * 2;
    const radius = 2.1 + random() * 6;
    const size = 0.06 + random() * 0.16;
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(size, 0), stoneMaterial);
    stone.position.set(Math.cos(angle) * radius, size * 0.5, Math.sin(angle) * radius);
    stone.rotation.set(random(), random(), random());
    stone.castShadow = true;
    stone.receiveShadow = true;
    scene.add(stone);
  }

  /* ---------- state ---------- */
  const state = {
    progress: clamp01(plan.progress || 0),
    playing: false,
    speed: 1,
    orbit: false,
    view: 'overview',
    lang,
    exporting: false,
    stageIndex: -1,
    elapsed: 0,
    visualHeight: cfg.height * (0.26 + 0.74 * clamp01(plan.progress || 0))
  };
  let cameraTween = null;
  let disposed = false;
  let cancelRequested = false;
  let recordDialog = null;
  let recordSupport = null;
  let recording = false;

  /* ---------- HUD ---------- */
  const playBtn = document.getElementById('sim-play');
  const resetBtn = document.getElementById('sim-reset');
  const slider = document.getElementById('sim-slider');
  const speedSelect = document.getElementById('sim-speed');
  const orbitBtn = document.getElementById('sim-orbit');
  const stagePill = document.getElementById('sim-stage-pill');
  const yearPill = document.getElementById('sim-year-pill');
  const progressFill = document.getElementById('sim-progress-fill');
  const progressLabel = document.getElementById('sim-progress-label');

  function yearText() {
    const total = Math.max(1, Math.ceil(plan.timelineYears));
    const year = Math.max(1, Math.min(total, Math.round(state.progress * plan.timelineYears)));
    return t('simulation.yearOf', { n: formatNumber(year), total: formatNumber(total) });
  }

  function updatePlayButton() {
    if (!playBtn) return;
    playBtn.innerHTML = state.playing ? '<svg aria-hidden="true"><use href="#i-pause"/></svg>' : '<svg aria-hidden="true"><use href="#i-play"/></svg>';
    playBtn.setAttribute('aria-label', state.playing ? t('simulation.pause') : t('simulation.play'));
  }

  function updateHud(force = false) {
    const index = stageIndexAt(plan.species, state.progress);
    if (force || index !== state.stageIndex) {
      state.stageIndex = index;
      if (stagePill) stagePill.textContent = pick(plan.species.stages[index].name);
      onStageChange?.(index);
    }
    if (yearPill) yearPill.textContent = yearText();
    if (progressLabel) progressLabel.textContent = yearText();
    if (progressFill) progressFill.style.width = `${(state.progress * 100).toFixed(2)}%`;
    if (slider && document.activeElement !== slider) slider.value = String(Math.round(state.progress * 1000));
  }

  /* ---------- scene update ---------- */
  function updateScene(value, elapsed, delta, exportMode = false) {
    const growth = 0.26 + 0.74 * smooth(0, 0.58, value);
    state.visualHeight = cfg.height * growth;
    treeGroup.scale.setScalar(growth);
    treeGroup.rotation.z = Math.sin(elapsed * 0.55) * 0.004;

    const leafFactor = smooth(0.015, 0.62, value);
    if (tree.leaves) {
      const count = Math.max(0, Math.floor(tree.leafCount * (0.04 + 0.96 * leafFactor)));
      tree.leaves.count = count;
      tree.leaves.visible = count > 0;
    }
    if (tree.fruits) {
      const fruitFactor = smooth(0.5, 0.8, value);
      const count = Math.floor(tree.fruitCount * fruitFactor);
      tree.fruits.count = count;
      tree.fruits.visible = count > 0;
    }
    if (tree.flowers) {
      const bell = Math.exp(-Math.pow((value - 0.47) / 0.085, 2));
      const count = Math.floor(tree.flowerCount * bell);
      tree.flowers.count = count;
      tree.flowers.visible = count > 2;
    }

    if (!exportMode) {
      if (state.playing) {
        state.progress = clamp01(state.progress + (delta * state.speed) / PLAY_SECONDS);
        if (state.progress >= 1) {
          state.progress = 1;
          state.playing = false;
          updatePlayButton();
        }
      }
      // keep framing comfortable as the tree grows (unless user is moving camera)
      if (!cameraTween && state.view === 'overview') {
        const desiredTargetY = Math.max(0.65, state.visualHeight * 0.42);
        controls.target.y += (desiredTargetY - controls.target.y) * Math.min(1, delta * 2.2);
        const desiredCamY = Math.max(2.2, state.visualHeight * 0.62 + 1.2);
        camera.position.y += (desiredCamY - camera.position.y) * Math.min(1, delta * 1.2);
      }
      updateHud();
    }
  }

  /* ---------- camera views ---------- */
  function viewTargets(view) {
    const h = Math.max(1.2, state.visualHeight || cfg.height);
    const mature = cfg.height;
    const aspect = Math.max(0.6, mount.clientWidth / Math.max(1, mount.clientHeight));
    const fit = aspect < 0.95 ? 1.22 : aspect < 1.15 ? 1.08 : 1;
    const base = 4.8 + h * 0.72;
    const presets = {
      overview: { pos: [base * 0.72 * fit, h * 0.62 + 1.0, base * 0.9 * fit], target: [0, h * 0.42, 0] },
      canopy: { pos: [base * 0.42 * fit, h * 0.95 + 0.35, base * 0.52 * fit], target: [0, h * 0.72, 0] },
      fruit: { pos: [base * 0.34 * fit, h * 0.62 + 0.2, base * 0.44 * fit], target: [0, Math.max(0.8, h * 0.58), 0] },
      ground: { pos: [(4.8 + mature * 0.45) * fit, 1.15, (6.2 + mature * 0.45) * fit], target: [0, 0.55, 0] }
    };
    return presets[view] || presets.overview;
  }

  function applyView(view, animate = true) {
    state.view = view;
    const preset = viewTargets(view);
    const toPos = new THREE.Vector3(...preset.pos);
    const toTarget = new THREE.Vector3(...preset.target);
    if (!animate) {
      camera.position.copy(toPos);
      controls.target.copy(toTarget);
      controls.update();
      cameraTween = null;
      return;
    }
    cameraTween = {
      fromPos: camera.position.clone(),
      toPos,
      fromTarget: controls.target.clone(),
      toTarget,
      start: performance.now(),
      duration: 750
    };
  }

  function updateCameraTween(now) {
    if (!cameraTween) return;
    const k = clamp01((now - cameraTween.start) / cameraTween.duration);
    const eased = easeInOut(k);
    camera.position.lerpVectors(cameraTween.fromPos, cameraTween.toPos, eased);
    controls.target.lerpVectors(cameraTween.fromTarget, cameraTween.toTarget, eased);
    if (k >= 1) cameraTween = null;
  }

  /* ---------- interaction ---------- */
  function setPlaying(next) {
    state.playing = next;
    if (next && state.progress >= 1) state.progress = 0;
    updatePlayButton();
  }

  playBtn?.addEventListener('click', () => setPlaying(!state.playing));
  document.getElementById('sim-record')?.addEventListener('click', openRecord);
  document.getElementById('sim-record-top')?.addEventListener('click', openRecord);
  resetBtn?.addEventListener('click', () => {
    state.progress = 0;
    state.playing = false;
    updatePlayButton();
    updateScene(0, state.elapsed, 0.016);
    updateHud(true);
  });
  slider?.addEventListener('input', () => {
    state.progress = clamp01(Number(slider.value) / 1000);
    state.playing = false;
    updatePlayButton();
    updateHud();
  });
  speedSelect?.addEventListener('change', () => {
    state.speed = Number(speedSelect.value) || 1;
  });
  orbitBtn?.addEventListener('click', () => {
    state.orbit = !state.orbit;
    orbitBtn.classList.toggle('is-active', state.orbit);
    orbitBtn.setAttribute('aria-pressed', state.orbit ? 'true' : 'false');
  });

  function onKey(event) {
    if (event.code === 'Space' && !event.target.closest('input, select, textarea, button')) {
      event.preventDefault();
      setPlaying(!state.playing);
    }
  }
  document.addEventListener('keydown', onKey);

  /* ---------- resize ---------- */
  const resizeObserver = new ResizeObserver(() => {
    if (disposed || state.exporting) return;
    const width = Math.max(1, mount.clientWidth);
    const height = Math.max(1, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  });
  resizeObserver.observe(mount);

  /* ---------- animate ---------- */
  const clock = new THREE.Clock();
  let raf = 0;
  function animate() {
    if (disposed) return;
    raf = requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    state.elapsed += delta;
    if (state.exporting) return;
    updateScene(state.progress, state.elapsed, delta);
    if (cameraTween) updateCameraTween(performance.now());
    controls.autoRotate = state.orbit;
    controls.update(delta);
    renderer.render(scene, camera);
  }

  /* ============================================================
     VIDEO EXPORT
     ============================================================ */
  async function ensureFonts() {
    if (!document.fonts) return;
    const specs = [
      '400 32px "Noto Sans Arabic"',
      '700 64px "Noto Naskh Arabic"',
      '400 32px "Source Sans 3"',
      '600 64px "Cormorant Garamond"',
      '700 64px "Cormorant Garamond"'
    ];
    try {
      await Promise.all(specs.map(spec => document.fonts.load(spec).catch(() => null)));
      await document.fonts.ready;
    } catch { /* system fallback */ }
  }

  function prepareExportRenderer(width, height, exportCamera) {
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    exportCamera.aspect = width / height;
    exportCamera.fov = 37;
    exportCamera.updateProjectionMatrix();
    renderer.compile(scene, exportCamera);
  }

  function restoreRenderer() {
    const width = Math.max(1, mount.clientWidth);
    const height = Math.max(1, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function updateExportCamera(exportCamera, value, progress) {
    const aspect = exportCamera.aspect;
    const h = cfg.height;
    const fit = aspect < 0.9 ? 1.5 : aspect < 1.1 ? 1.16 : 1;
    const angle = -0.68 + 1.35 * progress;
    const radius = (8.4 + h * 0.6) * fit;
    const camY = h * 0.78 + 1.2 - 0.15 * Math.sin(progress * Math.PI);
    const targetY = h * 0.42;
    exportCamera.position.set(Math.sin(angle) * radius, camY, Math.cos(angle) * radius);
    exportCamera.lookAt(0, targetY, 0);
    exportCamera.updateMatrixWorld();
  }

  function videoTimeline(time, intro, main) {
    if (time < intro) return 0;
    if (time < intro + main) return clamp01((time - intro) / main);
    return 1;
  }

  async function pickEncoderConfig(width, height, fps) {
    if (typeof window.VideoEncoder !== 'function' || typeof window.VideoEncoder.isConfigSupported !== 'function') return null;
    const base = {
      width,
      height,
      bitrate: Math.min(20_000_000, Math.round(width * height * fps * 0.12)),
      framerate: fps,
      latencyMode: 'quality'
    };
    for (const codec of CODECS) {
      for (const extra of [{ avc: { format: 'avc' } }, {}]) {
        const config = { ...base, codec, ...extra };
        try {
          const result = await window.VideoEncoder.isConfigSupported(config);
          if (result && result.supported) return result.config || config;
        } catch { /* next */ }
      }
    }
    return null;
  }

  function pickRecorderMime() {
    if (typeof window.MediaRecorder === 'undefined') return null;
    const candidates = [
      'video/mp4;codecs=avc1.42E01E',
      'video/mp4;codecs=avc1.4D401E',
      'video/mp4',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm'
    ];
    for (const type of candidates) {
      if (window.MediaRecorder.isTypeSupported(type)) return type;
    }
    return null;
  }

  async function recordWithWebCodecs(width, height, fps, totalFrames, totalSeconds) {
    const config = await pickEncoderConfig(width, height, fps);
    if (!config) throw new Error('No supported AVC encoder configuration');

    const { Muxer, ArrayBufferTarget } = await import('../../vendor/mp4-muxer/mp4-muxer.js');
    const target = new ArrayBufferTarget();
    const muxer = new Muxer({
      target,
      video: { codec: 'avc', width, height, frameRate: fps },
      fastStart: 'in-memory',
      firstTimestampBehavior: 'offset'
    });

    let encoderError = null;
    const encoder = new window.VideoEncoder({
      output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
      error: error => { encoderError = error; }
    });
    encoder.configure(config);

    const exportCamera = new THREE.PerspectiveCamera(37, width / height, 0.1, 120);
    const exportCanvas = makeCanvas(width, height);
    const ctx = exportCanvas.getContext('2d', { alpha: false });
    prepareExportRenderer(width, height, exportCamera);
    await ensureFonts();

    const intro = Math.min(3.2, totalSeconds * 0.11);
    const outro = Math.min(3.6, totalSeconds * 0.12);
    const main = Math.max(0.1, totalSeconds - intro - outro);

    for (let i = 0; i < totalFrames; i += 1) {
      if (encoderError) throw encoderError;
      const time = (i / Math.max(1, totalFrames - 1)) * totalSeconds;
      const value = videoTimeline(time, intro, main);
      updateExportCamera(exportCamera, value, i / Math.max(1, totalFrames - 1));
      updateScene(value, time, 1 / fps, true);
      renderer.render(scene, exportCamera);
      drawSceneFrame(ctx, renderer.domElement, width, height, value, i / Math.max(1, totalFrames - 1), time, intro, main, outro, state.lang, plan);

      const frame = new window.VideoFrame(exportCanvas, {
        timestamp: Math.round((i * 1e6) / fps),
        duration: Math.round(1e6 / fps)
      });
      encoder.encode(frame, { keyFrame: i % (fps * 2) === 0 });
      frame.close();

      if (i % 3 === 0 || i === totalFrames - 1) updateProgress(i + 1, totalFrames);
      if (i % 3 === 0) await sleep(0);
      while (encoder.encodeQueueSize > 8) {
        await sleep(4);
        if (encoderError) throw encoderError;
      }
      if (cancelRequested) throw new Error('cancelled');
    }

    if (recordDialog) {
      const text = recordDialog.querySelector('.record-progress-text');
      if (text) text.textContent = t('record.finishing');
    }
    await encoder.flush();
    encoder.close();
    muxer.finalize();
    return new Blob([target.buffer], { type: 'video/mp4' });
  }

  async function recordWithMediaRecorder(width, height, fps, totalFrames, totalSeconds) {
    const mime = pickRecorderMime();
    if (!mime) throw new Error('No supported video recorder');
    const exportCanvas = makeCanvas(width, height);
    const ctx = exportCanvas.getContext('2d', { alpha: false });
    const stream = exportCanvas.captureStream(fps);
    const recorder = new MediaRecorder(stream, {
      mimeType: mime,
      videoBitsPerSecond: Math.min(16_000_000, Math.round(width * height * fps * 0.1))
    });
    const chunks = [];
    recorder.ondataavailable = event => {
      if (event.data && event.data.size > 0) chunks.push(event.data);
    };
    const stopped = new Promise((resolve, reject) => {
      recorder.onstop = resolve;
      recorder.onerror = event => reject(event.error || new Error('Recorder error'));
    });

    const exportCamera = new THREE.PerspectiveCamera(37, width / height, 0.1, 120);
    prepareExportRenderer(width, height, exportCamera);
    await ensureFonts();

    const intro = Math.min(3.2, totalSeconds * 0.11);
    const outro = Math.min(3.6, totalSeconds * 0.12);
    const main = Math.max(0.1, totalSeconds - intro - outro);

    recorder.start(500);
    for (let i = 0; i < totalFrames; i += 1) {
      const time = (i / Math.max(1, totalFrames - 1)) * totalSeconds;
      const value = videoTimeline(time, intro, main);
      updateExportCamera(exportCamera, value, i / Math.max(1, totalFrames - 1));
      updateScene(value, time, 1 / fps, true);
      renderer.render(scene, exportCamera);
      drawSceneFrame(ctx, renderer.domElement, width, height, value, i / Math.max(1, totalFrames - 1), time, intro, main, outro, state.lang, plan);
      if (i % 3 === 0 || i === totalFrames - 1) updateProgress(i + 1, totalFrames);
      await sleep(1000 / fps);
      if (cancelRequested) break;
    }
    recorder.stop();
    await stopped;
    stream.getTracks().forEach(track => track.stop());
    return new Blob(chunks, { type: mime.split(';')[0] });
  }

  function updateProgress(index, total) {
    if (!recordDialog) return;
    const percent = Math.round((index / Math.max(1, total)) * 100);
    const fill = recordDialog.querySelector('.record-progress i');
    const text = recordDialog.querySelector('.record-progress-text');
    if (fill) fill.style.width = `${percent}%`;
    if (text) text.textContent = t('record.encoding', { i: formatNumber(index), n: formatNumber(total) });
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function nextFrame() {
    return new Promise(resolve => requestAnimationFrame(() => resolve()));
  }

  function formatBytes(bytes) {
    if (!bytes) return '0 MB';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 8000);
  }

  async function detectSupport() {
    if (recordSupport) {
      recordSupport.textContent = t('record.supportChecking');
      recordSupport.classList.remove('ok', 'warn');
    }
    if (typeof window.VideoEncoder === 'function') {
      const config = await pickEncoderConfig(1280, 720, FPS);
      if (config) {
        recordSupport?.classList.add('ok');
        if (recordSupport) recordSupport.textContent = t('record.supportReady');
        return 'webcodecs';
      }
    }
    if (typeof window.MediaRecorder !== 'undefined' && pickRecorderMime()) {
      recordSupport?.classList.add('ok');
      if (recordSupport) recordSupport.textContent = t('record.supportFallback');
      return 'mediarecorder';
    }
    recordSupport?.classList.add('warn');
    if (recordSupport) recordSupport.textContent = t('record.supportNo');
    return 'none';
  }

  function currentRecordSize() {
    const active = recordDialog?.querySelector('[data-rec-res].is-active');
    const value = active?.dataset.recRes || '1920x1080';
    const [width, height] = value.split('x').map(Number);
    return { width: width || 1920, height: height || 1080 };
  }

  function openRecord() {
    if (recording || state.exporting) return;
    if (!recordDialog) {
      const overlay = document.createElement('div');
      overlay.className = 'record-dialog';
      overlay.innerHTML = `
        <div class="record-panel" role="dialog" aria-modal="true" aria-labelledby="rec-title">
          <div class="record-head">
            <div>
              <h2 id="rec-title">${t('record.title')}</h2>
              <p>${t('record.lead')}</p>
            </div>
            <button type="button" class="btn-icon" data-rec-close aria-label="${t('common.close')}"><svg aria-hidden="true"><use href="#i-close"/></svg></button>
          </div>
          <div class="record-body">
            <div class="record-field">
              <label>${t('record.resLabel')}</label>
              <div class="record-options">
                <button type="button" class="record-option is-active" data-rec-res="1920x1080">${t('record.res169')}</button>
                <button type="button" class="record-option" data-rec-res="1080x1080">${t('record.res11')}</button>
                <button type="button" class="record-option" data-rec-res="1080x1920">${t('record.res916')}</button>
              </div>
            </div>
            <div class="record-field">
              <label>${t('record.speedLabel')}</label>
              <div class="record-options">
                <button type="button" class="record-option" data-rec-speed="1">${t('record.speed1')}</button>
                <button type="button" class="record-option is-active" data-rec-speed="1.5">${t('record.speed15')}</button>
                <button type="button" class="record-option" data-rec-speed="2">${t('record.speed2')}</button>
              </div>
            </div>
            <div class="record-support">${t('record.supportChecking')}</div>
            <div class="record-progress-wrap" hidden>
              <div class="record-progress"><i></i></div>
              <p class="record-progress-text"></p>
            </div>
            <div class="record-actions">
              <button type="button" class="btn btn-secondary" data-rec-cancel>${t('record.cancel')}</button>
              <button type="button" class="btn btn-primary" data-rec-start>${iconPlay()}${t('record.start')}</button>
            </div>
            <p class="record-note">${t('record.note')} · ${t('record.signature')}</p>
          </div>
        </div>`;
      document.body.appendChild(overlay);
      recordDialog = overlay;
      recordSupport = overlay.querySelector('.record-support');
      overlay.addEventListener('click', event => {
        if (event.target === overlay) closeRecord();
        const closeBtn = event.target.closest('[data-rec-close]');
        if (closeBtn) closeRecord();
        const cancelBtn = event.target.closest('[data-rec-cancel]');
        if (cancelBtn) {
          if (recording) {
            cancelRequested = true;
          } else {
            closeRecord();
          }
        }
        const resBtn = event.target.closest('[data-rec-res]');
        if (resBtn) {
          overlay.querySelectorAll('[data-rec-res]').forEach(btn => btn.classList.toggle('is-active', btn === resBtn));
        }
        const speedBtn = event.target.closest('[data-rec-speed]');
        if (speedBtn) {
          overlay.querySelectorAll('[data-rec-speed]').forEach(btn => btn.classList.toggle('is-active', btn === speedBtn));
        }
        const startBtn = event.target.closest('[data-rec-start]');
        if (startBtn) startRecording();
      });
      detectSupport();
    }
    recordDialog.hidden = false;
    document.body.style.overflow = 'hidden';
    detectSupport();
  }

  function closeRecord() {
    if (!recordDialog) return;
    if (recording) {
      cancelRequested = true;
      return;
    }
    recordDialog.remove();
    recordDialog = null;
    recordSupport = null;
    document.body.style.overflow = '';
  }

  function iconPlay() {
    return '<svg aria-hidden="true"><use href="#i-play"/></svg>';
  }

  async function startRecording() {
    if (recording || state.exporting) return;
    const previousProgress = state.progress;
    const { width, height } = currentRecordSize();
    const speedBtn = recordDialog?.querySelector('[data-rec-speed].is-active');
    const speed = Number(speedBtn?.dataset.recSpeed || 1.5) || 1.5;
    const totalSeconds = RECORD_SECONDS[speed] || 24;
    const totalFrames = Math.round(totalSeconds * FPS);

    recording = true;
    cancelRequested = false;
    state.exporting = true;
    state.playing = false;
    updatePlayButton();

    const startBtn = recordDialog?.querySelector('[data-rec-start]');
    const cancelBtn = recordDialog?.querySelector('[data-rec-cancel]');
    const progressWrap = recordDialog?.querySelector('.record-progress-wrap');
    const progressFill = recordDialog?.querySelector('.record-progress i');
    const progressText = recordDialog?.querySelector('.record-progress-text');
    if (startBtn) startBtn.disabled = true;
    if (cancelBtn) cancelBtn.disabled = true;
    if (progressWrap) progressWrap.hidden = false;
    if (progressFill) progressFill.style.width = '0%';
    if (progressText) progressText.textContent = t('record.supportChecking');
    await nextFrame();

    try {
      let blob = null;
      let extension = 'mp4';
      if (typeof window.VideoEncoder === 'function') {
        try {
          blob = await recordWithWebCodecs(width, height, FPS, totalFrames, totalSeconds);
        } catch (error) {
          console.warn('WebCodecs export failed, trying MediaRecorder:', error);
          if (typeof window.MediaRecorder !== 'undefined' && typeof HTMLCanvasElement.prototype.captureStream === 'function') {
            blob = await recordWithMediaRecorder(width, height, FPS, totalFrames, totalSeconds);
            const mime = pickRecorderMime() || '';
            extension = mime.includes('mp4') ? 'mp4' : 'webm';
          } else {
            throw error;
          }
        }
      } else {
        blob = await recordWithMediaRecorder(width, height, FPS, totalFrames, totalSeconds);
        const mime = pickRecorderMime() || '';
        extension = mime.includes('mp4') ? 'mp4' : 'webm';
      }

      if (!blob || !blob.size) throw new Error('Empty video file');
      const filename = `ardi-${plan.profile.treeId}-${state.lang}-${width}x${height}.${extension}`;
      downloadBlob(blob, filename);
      if (progressFill) progressFill.style.width = '100%';
      if (progressText) progressText.textContent = `${t('record.note')} (${formatBytes(blob.size)})`;
      if (recordSupport) {
        recordSupport.classList.remove('warn');
        recordSupport.classList.add('ok');
        recordSupport.textContent = `${t('record.note')} (${formatBytes(blob.size)})`;
      }
    } catch (error) {
      console.error('Video export failed:', error);
      if (progressText) progressText.textContent = t('record.error');
      if (recordSupport) {
        recordSupport.classList.remove('ok');
        recordSupport.classList.add('warn');
        recordSupport.textContent = t('record.error');
      }
    } finally {
      recording = false;
      state.exporting = false;
      state.progress = previousProgress;
      restoreRenderer();
      updateScene(state.progress, state.elapsed, 0.016);
      updateHud(true);
      if (startBtn) startBtn.disabled = false;
      if (cancelBtn) cancelBtn.disabled = false;
      clock.getDelta();
    }
  }

  /* ---------- language ---------- */
  function setLanguage(nextLang) {
    state.lang = nextLang;
    renderer.domElement.setAttribute('aria-label', t('simulation.sceneLabel'));
    updatePlayButton();
    updateHud(true);
    if (recordDialog) {
      recordDialog.remove();
      recordDialog = null;
      recordSupport = null;
      document.body.style.overflow = '';
    }
  }

  /* ---------- init ---------- */
  updatePlayButton();
  updateScene(state.progress, 0, 0.016);
  updateHud(true);
  applyView('overview', false);
  animate();

  function dispose() {
    disposed = true;
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    document.removeEventListener('keydown', onKey);
    closeRecord();
    controls.dispose();
    scene.traverse(object => {
      if (object.geometry) object.geometry.dispose();
      if (object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach(material => {
          if (material.map) material.map.dispose();
          material.dispose();
        });
      }
    });
    renderer.dispose();
    renderer.domElement.remove();
  }

  return {
    dispose,
    setView: view => applyView(view),
    setLanguage,
    play: () => setPlaying(true),
    pause: () => setPlaying(false),
    reset: () => {
      state.progress = 0;
      state.playing = false;
      updatePlayButton();
      updateScene(0, state.elapsed, 0.016);
      updateHud(true);
    },
    openRecord,
    getState: () => ({ ...state })
  };
}
