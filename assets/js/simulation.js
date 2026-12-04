/* ============================================================
   Interactive olive propagation scene
   - natural table-top studio, terracotta pot, glass cloche
   - organic cutting, leaves, roots and mist
   - timeline, camera views, keyboard control
   - localized MP4 export with © Hazem Soussi
   ============================================================ */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { t, tArray, getLang, formatNumber } from './i18n/index.js';

const PHASE_STARTS = [0, 0.10, 0.20, 0.30, 0.40, 0.68, 0.82];
const FPS = 30;
const RECORD_SECONDS = { 1: 38, 1.5: 28, 2: 22 };
const CODECS = ['avc1.640028', 'avc1.4d0028', 'avc1.420028', 'avc1.42001f'];

/* ---------- small math helpers ---------- */
const clamp01 = v => Math.min(1, Math.max(0, v));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, x) => {
  const k = clamp01((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const easeInOut = k => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);

function phaseIndexAt(value) {
  if (value >= 1) return PHASE_STARTS.length - 1;
  for (let i = PHASE_STARTS.length - 1; i >= 0; i -= 1) {
    if (value >= PHASE_STARTS[i]) return i;
  }
  return 0;
}

function weekAt(value) {
  if (value < 0.40) return 0;
  if (value < 0.68) return 1 + 5 * ((value - 0.40) / 0.28);
  if (value < 0.82) return 6 + ((value - 0.68) / 0.14);
  return 8;
}

function sampleTrack(track, value) {
  if (value <= track[0].t) return track[0];
  for (let i = 1; i < track.length; i += 1) {
    if (value <= track[i].t) {
      const a = track[i - 1];
      const b = track[i];
      const k = smooth(a.t, b.t, value);
      return {
        p: [lerp(a.p[0], b.p[0], k), lerp(a.p[1], b.p[1], k), lerp(a.p[2], b.p[2], k)],
        r: [lerp(a.r[0], b.r[0], k), lerp(a.r[1], b.r[1], k), lerp(a.r[2], b.r[2], k)]
      };
    }
  }
  return track[track.length - 1];
}

function seededRandom(seed = 20260412) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 MB';
  const mb = bytes / 1048576;
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function nextFrame() {
  return new Promise(resolve => requestAnimationFrame(resolve));
}

/* ============================================================
   Procedural textures — all local, no network
   ============================================================ */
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
  texture.anisotropy = maxAniso;
  if (srgb) texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function makeWoodTexture(maxAniso) {
  const c = makeCanvas(1024, 1024);
  const ctx = c.getContext('2d');
  const base = ctx.createLinearGradient(0, 0, 1024, 1024);
  base.addColorStop(0, '#a67c54');
  base.addColorStop(0.48, '#b98d61');
  base.addColorStop(1, '#916a45');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 1024, 1024);

  for (let i = 0; i < 84; i += 1) {
    const y = (i / 84) * 1024 + Math.sin(i * 1.7) * 8;
    ctx.beginPath();
    ctx.moveTo(-20, y);
    for (let x = 0; x <= 1024; x += 64) {
      ctx.lineTo(x, y + Math.sin(x * 0.008 + i * 0.9) * (5 + (i % 5)) + Math.sin(x * 0.022 + i) * 2);
    }
    ctx.strokeStyle = `rgba(66, 43, 25, ${0.05 + (i % 4) * 0.022})`;
    ctx.lineWidth = 1 + (i % 3);
    ctx.stroke();
  }

  for (let k = 0; k < 6; k += 1) {
    const x = 120 + k * 155 + Math.sin(k * 2.4) * 45;
    const y = 170 + ((k * 211) % 680);
    const g = ctx.createRadialGradient(x, y, 2, x, y, 32);
    g.addColorStop(0, 'rgba(66, 43, 25, 0.3)');
    g.addColorStop(1, 'rgba(66, 43, 25, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, 38, 13, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 7000; i += 1) {
    const x = Math.random() * 1024;
    const y = Math.random() * 1024;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255, 235, 200, 0.025)' : 'rgba(40, 25, 12, 0.03)';
    ctx.fillRect(x, y, 1.2, 1.2);
  }

  return finishTexture(c, maxAniso, 2.2, 2.2);
}

function makeTerracottaTexture(maxAniso) {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#c57651');
  g.addColorStop(0.45, '#b5623c');
  g.addColorStop(1, '#9f4f30');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 7) {
    ctx.fillStyle = `rgba(80, 35, 20, ${0.02 + (y % 3) * 0.012})`;
    ctx.fillRect(0, y, 512, 1.2);
  }
  for (let i = 0; i < 2400; i += 1) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255, 220, 190, 0.055)' : 'rgba(55, 25, 15, 0.07)';
    ctx.fillRect(x, y, Math.random() * 2 + 0.5, Math.random() * 2 + 0.5);
  }
  return finishTexture(c, maxAniso, 2, 1);
}

function makeSoilTexture(maxAniso) {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4b3a29';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 3200; i += 1) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const light = Math.random();
    ctx.fillStyle = light > 0.82
      ? 'rgba(230, 220, 200, 0.3)'
      : light > 0.45
        ? 'rgba(96, 74, 52, 0.4)'
        : 'rgba(24, 18, 12, 0.35)';
    const size = light > 0.82 ? 1.8 : 2.6;
    ctx.beginPath();
    ctx.arc(x, y, Math.random() * size + 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 380; i += 1) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.strokeStyle = 'rgba(130, 100, 65, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.random() * 8 - 4, y + Math.random() * 10 - 5);
    ctx.stroke();
  }
  return finishTexture(c, maxAniso, 2, 2);
}

function makeBarkTexture(maxAniso) {
  const c = makeCanvas(256, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#796447';
  ctx.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 90; i += 1) {
    const x = Math.random() * 256;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    for (let y = 0; y <= 512; y += 24) {
      ctx.lineTo(x + Math.sin(y * 0.03 + i) * 3, y);
    }
    ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(50, 36, 22, 0.28)' : 'rgba(190, 165, 120, 0.14)';
    ctx.lineWidth = Math.random() * 2 + 0.5;
    ctx.stroke();
  }
  for (let i = 0; i < 1000; i += 1) {
    ctx.fillStyle = 'rgba(40, 28, 16, 0.08)';
    ctx.fillRect(Math.random() * 256, Math.random() * 512, 1.5, 1.5);
  }
  return finishTexture(c, maxAniso, 2, 2);
}

function makeJuteTexture(maxAniso) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b39363';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 4) {
    ctx.fillStyle = i % 8 === 0 ? 'rgba(70, 50, 28, 0.16)' : 'rgba(245, 225, 190, 0.13)';
    ctx.fillRect(0, i, 256, 1.5);
    ctx.fillRect(i, 0, 1.5, 256);
  }
  for (let i = 0; i < 900; i += 1) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(60, 40, 22, 0.08)' : 'rgba(255, 240, 210, 0.1)';
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1, 3);
  }
  return finishTexture(c, maxAniso, 2, 2);
}

function makeSoftCircleTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.75)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeContactShadowTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 128);
  g.addColorStop(0, 'rgba(20, 24, 14, 0.52)');
  g.addColorStop(0.55, 'rgba(20, 24, 14, 0.24)');
  g.addColorStop(1, 'rgba(20, 24, 14, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeTagTexture(maxAniso) {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#efe2c4';
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = 'rgba(92, 70, 40, 0.3)';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 236);
  ctx.fillStyle = '#4e5b35';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'italic 600 54px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Olea europaea', 256, 112);
  ctx.fillStyle = 'rgba(78, 91, 53, 0.7)';
  ctx.font = '600 22px "Source Sans 3", sans-serif';
  ctx.fillText('O L I V E', 256, 174);
  return finishTexture(c, maxAniso, 1, 1);
}

/* ============================================================
   Geometry helpers
   ============================================================ */
function stemOffset(y) {
  return {
    x: 0.035 * Math.sin(y * 2.2),
    z: 0.025 * (Math.cos(y * 1.7) - 1)
  };
}

function makeLeafGeometry(length = 0.25, width = 0.062, fold = 0.38, curl = 0.045) {
  const rows = 10;
  const cols = 4;
  const positions = [];
  const colors = [];
  const uvs = [];
  const indices = [];
  const baseColor = new THREE.Color(0x3f5a30);
  const tipColor = new THREE.Color(0x81945a);
  const edgeColor = new THREE.Color(0x2f4626);

  for (let i = 0; i <= rows; i += 1) {
    const t = i / rows;
    const half = width * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.9)), 0.82) * (1 - 0.12 * t);
    for (let j = 0; j <= cols; j += 1) {
      const u = (j / cols) * 2 - 1;
      const x = t * length;
      const y = u * half;
      const z = fold * Math.abs(y) - curl * t * t + 0.012 * Math.sin(t * Math.PI * 2);
      positions.push(x, y, z);

      const color = baseColor.clone().lerp(tipColor, 0.2 + 0.58 * t);
      if (Math.abs(u) > 0.72) color.lerp(edgeColor, 0.3);
      colors.push(color.r, color.g, color.b);
      uvs.push(t, (u + 1) / 2);
    }
  }

  for (let i = 0; i < rows; i += 1) {
    for (let j = 0; j < cols; j += 1) {
      const a = i * (cols + 1) + j;
      const b = a + 1;
      const c = a + (cols + 1);
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function makeStemGeometry() {
  const geo = new THREE.CylinderGeometry(0.019, 0.043, 1.36, 12, 22, false);
  geo.translate(0, 0.68, 0);
  const position = geo.attributes.position;
  for (let i = 0; i < position.count; i += 1) {
    const y = position.getY(i);
    const offset = stemOffset(y);
    position.setX(i, position.getX(i) + offset.x);
    position.setZ(i, position.getZ(i) + offset.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildRootCurve(random, index, total) {
  const angle = (index / total) * Math.PI * 2 + random() * 0.45;
  const depth = 0.52 + random() * 0.18;
  const spread = 0.30 + random() * 0.12;
  const wobble = 0.035 + random() * 0.04;
  const points = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(Math.cos(angle) * 0.055, -depth * 0.14, Math.sin(angle) * 0.055),
    new THREE.Vector3(
      Math.cos(angle) * spread * 0.48 + (random() - 0.5) * wobble,
      -depth * 0.42,
      Math.sin(angle) * spread * 0.48 + (random() - 0.5) * wobble
    ),
    new THREE.Vector3(
      Math.cos(angle) * spread * 0.86 + (random() - 0.5) * wobble,
      -depth * 0.72,
      Math.sin(angle) * spread * 0.86 + (random() - 0.5) * wobble
    ),
    new THREE.Vector3(
      Math.cos(angle) * spread + (random() - 0.5) * wobble,
      -depth,
      Math.sin(angle) * spread + (random() - 0.5) * wobble
    )
  ];
  return new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.35);
}

/* ============================================================
   Canvas card helpers (for exported video)
   ============================================================ */
function setCanvasFont(ctx, lang, size, weight = 400, display = false) {
  const arabic = lang === 'ar';
  const family = display
    ? (arabic ? '"Noto Naskh Arabic", "Noto Sans Arabic", serif' : '"Cormorant Garamond", Georgia, serif')
    : (arabic ? '"Noto Sans Arabic", "Noto Naskh Arabic", sans-serif' : '"Source Sans 3", "Segoe UI", sans-serif');
  ctx.font = `${weight} ${Math.max(8, Math.round(size))}px ${family}`;
}

function fitCanvasText(ctx, lang, text, maxWidth, startSize, minSize, weight, display) {
  let size = startSize;
  while (size > minSize) {
    setCanvasFont(ctx, lang, size, weight, display);
    if (ctx.measureText(text).width <= maxWidth) return size;
    size -= 2;
  }
  setCanvasFont(ctx, lang, minSize, weight, display);
  return minSize;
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

function drawOliveSprig(ctx, x, y, scale, color, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(1, 3 * scale);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(38 * scale, -16 * scale, 78 * scale, -36 * scale, 126 * scale, -52 * scale);
  ctx.stroke();

  for (let i = 0; i < 7; i += 1) {
    const k = i / 6;
    const px = 18 * scale + k * 100 * scale;
    const py = -10 * scale - k * 38 * scale + Math.sin(k * 4) * 4 * scale;
    const side = i % 2 === 0 ? 1 : -1;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-0.55 + i * 0.14 + (side > 0 ? 0.4 : -0.4));
    ctx.beginPath();
    ctx.ellipse(side * 10 * scale, 0, 15 * scale, 5.5 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawVignette(ctx, width, height) {
  const g = ctx.createRadialGradient(
    width / 2, height / 2, Math.min(width, height) * 0.3,
    width / 2, height / 2, Math.max(width, height) * 0.72
  );
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(20,30,15,0.28)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, width, height);
}

function drawIntroCard(ctx, width, height, lang, alpha) {
  const unit = Math.min(width, height) / 1080;
  const rtl = lang === 'ar';
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.direction = rtl ? 'rtl' : 'ltr';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#f7f2e8');
  bg.addColorStop(0.55, '#fffdf7');
  bg.addColorStop(1, '#e9dfcc');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(width * 0.8, height * 0.18, 0, width * 0.8, height * 0.18, Math.max(width, height) * 0.85);
  glow.addColorStop(0, 'rgba(93,107,60,0.14)');
  glow.addColorStop(1, 'rgba(93,107,60,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const margin = Math.min(width, height) * 0.055;
  ctx.strokeStyle = 'rgba(60,74,42,0.22)';
  ctx.lineWidth = Math.max(1, Math.min(width, height) * 0.0018);
  ctx.strokeRect(margin, margin, width - margin * 2, height - margin * 2);

  drawOliveSprig(ctx, width * 0.5, height * 0.235, 0.78 * unit, 'rgba(93,107,60,0.62)', -Math.PI / 2);

  setCanvasFont(ctx, lang, 27 * unit, 600, false);
  ctx.fillStyle = '#b5623c';
  const eyebrow = t('nav.tagline');
  ctx.fillText(eyebrow, width / 2, height * 0.315);

  const title = t('export.title');
  const titleSize = fitCanvasText(ctx, lang, title, width * 0.8, 94 * unit, 44 * unit, 700, true);
  setCanvasFont(ctx, lang, titleSize, 700, true);
  ctx.fillStyle = '#3c4a2a';
  ctx.fillText(title, width / 2, height * 0.43);

  const subtitle = t('export.subtitle');
  const subtitleSize = fitCanvasText(ctx, lang, subtitle, width * 0.72, 44 * unit, 26 * unit, 400, false);
  setCanvasFont(ctx, lang, subtitleSize, 400, false);
  ctx.fillStyle = '#6f7663';
  ctx.fillText(subtitle, width / 2, height * 0.525);

  const lineWidth = Math.min(width * 0.22, 280 * unit);
  ctx.strokeStyle = '#c79a4b';
  ctx.lineWidth = Math.max(1, 2 * unit);
  ctx.beginPath();
  ctx.moveTo(width / 2 - lineWidth / 2, height * 0.585);
  ctx.lineTo(width / 2 + lineWidth / 2, height * 0.585);
  ctx.stroke();

  const credit = t('export.credit');
  const creditSize = fitCanvasText(ctx, lang, credit, width * 0.8, 30 * unit, 20 * unit, 600, false);
  setCanvasFont(ctx, lang, creditSize, 600, false);
  ctx.fillStyle = '#5d6b3c';
  ctx.fillText(credit, width / 2, height * 0.65);

  ctx.fillStyle = 'rgba(60,74,42,0.5)';
  setCanvasFont(ctx, lang, 18 * unit, 400, false);
  ctx.fillText('hazem-soussi-HA.github.io/olive-propagation-3d', width / 2, height - margin * 1.25);
  ctx.restore();
}

function drawOutroCard(ctx, width, height, lang, alpha) {
  const unit = Math.min(width, height) / 1080;
  const rtl = lang === 'ar';
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.direction = rtl ? 'rtl' : 'ltr';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#1b2417');
  bg.addColorStop(0.5, '#26351f');
  bg.addColorStop(1, '#141b11');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(width * 0.5, height * 0.36, 0, width * 0.5, height * 0.36, Math.max(width, height) * 0.75);
  glow.addColorStop(0, 'rgba(199,154,75,0.16)');
  glow.addColorStop(1, 'rgba(199,154,75,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const margin = Math.min(width, height) * 0.055;
  ctx.strokeStyle = 'rgba(199,154,75,0.35)';
  ctx.lineWidth = Math.max(1, Math.min(width, height) * 0.0018);
  ctx.strokeRect(margin, margin, width - margin * 2, height - margin * 2);

  drawOliveSprig(ctx, width * 0.5, height * 0.27, 0.9 * unit, 'rgba(199,154,75,0.8)', -Math.PI / 2);

  const title = t('export.outroTitle');
  const titleSize = fitCanvasText(ctx, lang, title, width * 0.82, 102 * unit, 46 * unit, 700, true);
  setCanvasFont(ctx, lang, titleSize, 700, true);
  ctx.fillStyle = '#fffdf7';
  ctx.fillText(title, width / 2, height * 0.47);

  const role = t('export.outroSubtitle');
  const roleSize = fitCanvasText(ctx, lang, role, width * 0.74, 38 * unit, 22 * unit, 600, false);
  setCanvasFont(ctx, lang, roleSize, 600, false);
  ctx.fillStyle = '#c79a4b';
  ctx.fillText(role, width / 2, height * 0.56);

  const tagline = t('export.outroCredit');
  const taglineSize = fitCanvasText(ctx, lang, tagline, width * 0.72, 28 * unit, 18 * unit, 400, false);
  setCanvasFont(ctx, lang, taglineSize, 400, false);
  ctx.fillStyle = 'rgba(247,242,232,0.65)';
  ctx.fillText(tagline, width / 2, height * 0.635);

  ctx.fillStyle = 'rgba(199,154,75,0.55)';
  setCanvasFont(ctx, lang, 17 * unit, 600, false);
  ctx.fillText('2026', width / 2, height - margin * 1.25);
  ctx.restore();
}

function drawWatermark(ctx, width, height, lang) {
  const unit = Math.min(width, height) / 1080;
  const rtl = lang === 'ar';
  const text = t('export.credit');
  ctx.save();
  ctx.direction = rtl ? 'rtl' : 'ltr';
  ctx.textAlign = rtl ? 'right' : 'left';
  ctx.textBaseline = 'middle';
  setCanvasFont(ctx, lang, 22 * unit, 600, false);
  const padX = 17 * unit;
  const textWidth = ctx.measureText(text).width;
  const boxWidth = textWidth + padX * 2 + 10 * unit;
  const boxHeight = 42 * unit;
  const x = width - 38 * unit - boxWidth;
  const y = height - 38 * unit - boxHeight;

  roundRect(ctx, x, y, boxWidth, boxHeight, boxHeight / 2);
  ctx.fillStyle = 'rgba(30,42,27,0.62)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(247,242,232,0.18)';
  ctx.lineWidth = Math.max(1, 1.4 * unit);
  ctx.stroke();

  ctx.fillStyle = '#c79a4b';
  roundRect(ctx, x + 9 * unit, y + 10 * unit, 3 * unit, boxHeight - 20 * unit, 2 * unit);
  ctx.fill();

  ctx.fillStyle = '#f7f2e8';
  const tx = rtl ? x + boxWidth - padX : x + padX + 10 * unit;
  ctx.fillText(text, tx, y + boxHeight / 2 + 1 * unit);
  ctx.restore();
}

function drawCaption(ctx, width, height, value, lang) {
  const phases = tArray('guide.phases');
  const phase = phases[phaseIndexAt(value)];
  if (!phase) return;
  const unit = Math.min(width, height) / 1080;
  const rtl = lang === 'ar';
  const week = Math.round(weekAt(value));
  const title = phase.name;
  const sub = t('guide.week', { n: week });

  ctx.save();
  ctx.direction = rtl ? 'rtl' : 'ltr';
  ctx.textAlign = rtl ? 'right' : 'left';
  ctx.textBaseline = 'middle';

  setCanvasFont(ctx, lang, 31 * unit, 700, true);
  const titleWidth = ctx.measureText(title).width;
  setCanvasFont(ctx, lang, 19 * unit, 600, false);
  const subWidth = ctx.measureText(sub).width;
  const boxWidth = Math.max(titleWidth, subWidth) + 44 * unit;
  const boxHeight = 78 * unit;
  const x = rtl ? width - 38 * unit - boxWidth : 38 * unit;
  const y = 38 * unit;

  roundRect(ctx, x, y, boxWidth, boxHeight, 15 * unit);
  ctx.fillStyle = 'rgba(30,42,27,0.58)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(247,242,232,0.16)';
  ctx.lineWidth = Math.max(1, 1.2 * unit);
  ctx.stroke();

  const tx = rtl ? x + boxWidth - 21 * unit : x + 21 * unit;
  setCanvasFont(ctx, lang, 31 * unit, 700, true);
  ctx.fillStyle = '#fffdf7';
  ctx.fillText(title, tx, y + 28 * unit);
  setCanvasFont(ctx, lang, 19 * unit, 600, false);
  ctx.fillStyle = '#c79a4b';
  ctx.fillText(sub, tx, y + 55 * unit);
  ctx.restore();
}

function drawProgressBar(ctx, width, height, progress) {
  const unit = Math.min(width, height) / 1080;
  const barHeight = 4 * unit;
  ctx.fillStyle = 'rgba(30,42,27,0.35)';
  ctx.fillRect(0, height - barHeight, width, barHeight);
  ctx.fillStyle = '#c79a4b';
  ctx.fillRect(0, height - barHeight, width * clamp01(progress), barHeight);
}

function drawVideoFrame(ctx, sourceCanvas, width, height, value, progress, time, intro, main, outro, lang) {
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(sourceCanvas, 0, 0, width, height);
  drawVignette(ctx, width, height);

  if (time < intro) {
    const alpha = smooth(0, 0.35, time) * (1 - smooth(intro - 0.5, intro, time));
    drawIntroCard(ctx, width, height, lang, alpha);
    return;
  }
  if (time > intro + main) {
    const alpha = smooth(intro + main, intro + main + 0.55, time);
    drawOutroCard(ctx, width, height, lang, alpha);
    return;
  }

  drawCaption(ctx, width, height, value, lang);
  drawWatermark(ctx, width, height, lang);
  drawProgressBar(ctx, width, height, progress);
}

/* ============================================================
   Main scene
   ============================================================ */
export function initSimulation(options = {}) {
  const stage = document.getElementById('stage');
  if (!stage) throw new Error('Scene container not found');

  const onPhaseChange = typeof options.onPhaseChange === 'function' ? options.onPhaseChange : null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maxAniso = 4;
  const state = {
    t: 0,
    playing: false,
    speed: 1,
    duration: 34,
    view: 'overview',
    orbit: false,
    xray: 0,
    lang: getLang(),
    exporting: false,
    support: 'checking',
    recordOpen: false,
    recordSupportToken: 0,
    lastPhase: -1,
    lastWeekText: '',
    scrubbing: false
  };

  const refs = {
    playBtn: document.getElementById('playBtn'),
    resetBtn: document.getElementById('resetBtn'),
    orbitBtn: document.getElementById('orbitBtn'),
    recordBtn: document.getElementById('recordBtn'),
    speedGroup: document.getElementById('speedGroup'),
    weekPill: document.getElementById('weekPill'),
    timeline: document.getElementById('timeline'),
    recordDialog: document.getElementById('recordDialog'),
    recRes: document.getElementById('recRes'),
    recSpeed: document.getElementById('recSpeed'),
    recSupport: document.getElementById('recSupport'),
    recProgress: document.getElementById('recProgress'),
    recProgressFill: document.getElementById('recProgressFill'),
    recProgressText: document.getElementById('recProgressText'),
    recStart: document.getElementById('recStart'),
    recClose: document.getElementById('recClose'),
    viewButtons: [...document.querySelectorAll('.scene-view')]
  };

  const playLabel = refs.playBtn ? refs.playBtn.querySelector('.control-label') : null;
  if (playLabel) playLabel.removeAttribute('data-i18n');

  /* ---------- renderer / scene / camera ---------- */
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(stage.clientWidth || 900, stage.clientHeight || 560, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.03;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.setAttribute('aria-label', 'Interactive olive propagation scene');
  stage.appendChild(renderer.domElement);
  const rendererCanvas = renderer.domElement;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xd8dfc9, 0.022);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
  camera.position.set(2.95, 2.45, 4.55);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 1.34, 0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 2.4;
  controls.maxDistance = 9;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.autoRotateSpeed = 0.55;
  controls.update();

  /* ---------- environment ---------- */
  const backdrop = new THREE.TextureLoader().load('assets/img/olive-grove-backdrop.jpg', texture => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = maxAniso;
    scene.background = texture;
    scene.backgroundIntensity = 0.82;
  });
  backdrop.colorSpace = THREE.SRGBColorSpace;
  scene.background = new THREE.Color(0xd9dfc9);

  const envCanvas = makeCanvas(512, 256);
  const envCtx = envCanvas.getContext('2d');
  const envGradient = envCtx.createLinearGradient(0, 0, 0, 256);
  envGradient.addColorStop(0, '#dce9ee');
  envGradient.addColorStop(0.42, '#f7f0df');
  envGradient.addColorStop(0.58, '#e5d9bf');
  envGradient.addColorStop(1, '#5b4a35');
  envCtx.fillStyle = envGradient;
  envCtx.fillRect(0, 0, 512, 256);
  const sunGlow = envCtx.createRadialGradient(380, 58, 0, 380, 58, 92);
  sunGlow.addColorStop(0, 'rgba(255,250,225,1)');
  sunGlow.addColorStop(1, 'rgba(255,250,225,0)');
  envCtx.fillStyle = sunGlow;
  envCtx.fillRect(0, 0, 512, 256);
  const envTexture = new THREE.CanvasTexture(envCanvas);
  envTexture.mapping = THREE.EquirectangularReflectionMapping;
  envTexture.colorSpace = THREE.SRGBColorSpace;
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromEquirectangular(envTexture).texture;
    pmrem.dispose();
  } catch {
    scene.environment = null;
  }
  envTexture.dispose();

  /* ---------- lighting ---------- */
  scene.add(new THREE.HemisphereLight(0xf4f0df, 0x4b3d2b, 1.05));

  const sun = new THREE.DirectionalLight(0xfff1d6, 2.55);
  sun.position.set(4.4, 7.4, 5.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 24;
  sun.shadow.camera.left = -4.2;
  sun.shadow.camera.right = 4.2;
  sun.shadow.camera.top = 4.8;
  sun.shadow.camera.bottom = -3.2;
  sun.shadow.bias = -0.00045;
  sun.shadow.normalBias = 0.022;
  sun.shadow.radius = 4;
  scene.add(sun);

  const fill = new THREE.DirectionalLight(0xd7e6ef, 0.52);
  fill.position.set(-5.2, 3.6, -3.4);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffd9a6, 0.75);
  rim.position.set(-2.8, 4.8, -5.2);
  scene.add(rim);

  const frontFill = new THREE.PointLight(0xfff2df, 0.4, 12, 2);
  frontFill.position.set(0.5, 1.6, 4.2);
  scene.add(frontFill);

  /* ---------- table ---------- */
  const woodMap = makeWoodTexture(maxAniso);
  const woodBump = woodMap.clone();
  woodBump.colorSpace = THREE.NoColorSpace;
  woodBump.needsUpdate = true;
  const woodMat = new THREE.MeshStandardMaterial({
    map: woodMap,
    bumpMap: woodBump,
    bumpScale: 0.018,
    color: 0xffffff,
    roughness: 0.64,
    metalness: 0.02,
    envMapIntensity: 0.28
  });
  const table = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 0.18, 72), woodMat);
  table.position.y = -0.09;
  table.receiveShadow = true;
  table.castShadow = true;
  scene.add(table);

  const juteMap = makeJuteTexture(maxAniso);
  const juteMat = new THREE.MeshStandardMaterial({
    map: juteMap,
    color: 0xffffff,
    roughness: 0.94,
    metalness: 0,
    envMapIntensity: 0.15
  });
  const mat = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.06, 0.012, 56), juteMat);
  mat.position.y = 0.006;
  mat.receiveShadow = true;
  scene.add(mat);

  const shadowTexture = makeContactShadowTexture();
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTexture,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    toneMapped: false
  });
  const contactShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.25, 2.25), shadowMat);
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.013;
  contactShadow.renderOrder = 1;
  scene.add(contactShadow);

  /* ---------- terracotta pot, saucer and soil ---------- */
  const terracottaMap = makeTerracottaTexture(maxAniso);
  const terracottaBump = terracottaMap.clone();
  terracottaBump.colorSpace = THREE.NoColorSpace;
  terracottaBump.needsUpdate = true;
  const potMat = new THREE.MeshStandardMaterial({
    map: terracottaMap,
    bumpMap: terracottaBump,
    bumpScale: 0.02,
    color: 0xffffff,
    roughness: 0.83,
    metalness: 0,
    side: THREE.DoubleSide,
    envMapIntensity: 0.28
  });
  const potProfile = [
    new THREE.Vector2(0.00, 0.00),
    new THREE.Vector2(0.40, 0.00),
    new THREE.Vector2(0.44, 0.03),
    new THREE.Vector2(0.48, 0.12),
    new THREE.Vector2(0.55, 0.35),
    new THREE.Vector2(0.62, 0.62),
    new THREE.Vector2(0.67, 0.84),
    new THREE.Vector2(0.69, 0.92),
    new THREE.Vector2(0.72, 0.96),
    new THREE.Vector2(0.72, 1.00),
    new THREE.Vector2(0.69, 1.01)
  ];
  const potGroup = new THREE.Group();
  potGroup.position.y = 0.075;
  scene.add(potGroup);

  const pot = new THREE.Mesh(new THREE.LatheGeometry(potProfile, 56), potMat);
  pot.castShadow = true;
  pot.receiveShadow = true;
  potGroup.add(pot);

  const potRim = new THREE.Mesh(new THREE.TorusGeometry(0.705, 0.028, 10, 64), potMat);
  potRim.rotation.x = -Math.PI / 2;
  potRim.position.y = 1.0;
  potRim.castShadow = true;
  potGroup.add(potRim);

  const saucerMat = new THREE.MeshStandardMaterial({
    map: terracottaMap,
    bumpMap: terracottaBump,
    bumpScale: 0.018,
    color: 0xd6a07f,
    roughness: 0.88,
    metalness: 0,
    envMapIntensity: 0.2
  });
  const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.83, 0.75, 0.06, 48), saucerMat);
  saucer.position.y = 0.045;
  saucer.castShadow = true;
  saucer.receiveShadow = true;
  scene.add(saucer);
  const saucerRim = new THREE.Mesh(new THREE.TorusGeometry(0.815, 0.018, 8, 48), saucerMat);
  saucerRim.rotation.x = -Math.PI / 2;
  saucerRim.position.y = 0.073;
  scene.add(saucerRim);

  const soilMap = makeSoilTexture(maxAniso);
  const soilBump = soilMap.clone();
  soilBump.colorSpace = THREE.NoColorSpace;
  soilBump.needsUpdate = true;
  const soilMat = new THREE.MeshStandardMaterial({
    map: soilMap,
    bumpMap: soilBump,
    bumpScale: 0.035,
    color: 0xffffff,
    roughness: 0.99,
    metalness: 0,
    side: THREE.DoubleSide,
    envMapIntensity: 0.12
  });
  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.642, 0.565, 0.86, 40, 1, false), soilMat);
  soil.position.y = 0.49;
  soil.receiveShadow = true;
  potGroup.add(soil);

  /* ---------- glass cloche ---------- */
  const clocheProfile = [
    new THREE.Vector2(0.745, 0.00),
    new THREE.Vector2(0.745, 0.035),
    new THREE.Vector2(0.72, 0.11),
    new THREE.Vector2(0.68, 0.28),
    new THREE.Vector2(0.62, 0.55),
    new THREE.Vector2(0.53, 0.85),
    new THREE.Vector2(0.40, 1.15),
    new THREE.Vector2(0.25, 1.40),
    new THREE.Vector2(0.12, 1.52),
    new THREE.Vector2(0.05, 1.56),
    new THREE.Vector2(0.00, 1.57)
  ];
  const clocheMat = new THREE.MeshPhysicalMaterial({
    color: 0xe4f0ec,
    transparent: true,
    opacity: 0.16,
    roughness: 0.045,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.035,
    side: THREE.DoubleSide,
    depthWrite: false,
    envMapIntensity: 1.3
  });
  const clocheGroup = new THREE.Group();
  clocheGroup.position.y = 1.075;
  scene.add(clocheGroup);
  const cloche = new THREE.Mesh(new THREE.LatheGeometry(clocheProfile, 56), clocheMat);
  cloche.castShadow = false;
  clocheGroup.add(cloche);
  const clocheRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.745, 0.016, 8, 56),
    new THREE.MeshPhysicalMaterial({
      color: 0xdcebe7,
      transparent: true,
      opacity: 0.34,
      roughness: 0.04,
      metalness: 0,
      clearcoat: 1,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  clocheRim.rotation.x = -Math.PI / 2;
  clocheRim.position.y = 0.012;
  clocheGroup.add(clocheRim);
  const clocheKnob = new THREE.Mesh(new THREE.SphereGeometry(0.07, 20, 14), clocheMat);
  clocheKnob.position.y = 1.62;
  clocheGroup.add(clocheKnob);
  clocheGroup.visible = false;

  /* ---------- cutting, leaves, roots ---------- */
  const barkMap = makeBarkTexture(maxAniso);
  const barkBump = barkMap.clone();
  barkBump.colorSpace = THREE.NoColorSpace;
  barkBump.needsUpdate = true;
  const barkMat = new THREE.MeshStandardMaterial({
    map: barkMap,
    bumpMap: barkBump,
    bumpScale: 0.012,
    color: 0xffffff,
    roughness: 0.9,
    metalness: 0,
    envMapIntensity: 0.2
  });
  const nodeMat = new THREE.MeshStandardMaterial({ color: 0x8a7654, roughness: 0.9 });
  const cutMat = new THREE.MeshStandardMaterial({ color: 0xd9c7a3, roughness: 0.95 });

  const cuttingGroup = new THREE.Group();
  cuttingGroup.position.set(0, 0.98, 0);
  scene.add(cuttingGroup);

  const plantGroup = new THREE.Group();
  cuttingGroup.add(plantGroup);

  const stem = new THREE.Mesh(makeStemGeometry(), barkMat);
  stem.castShadow = true;
  stem.receiveShadow = true;
  plantGroup.add(stem);

  for (const y of [0.28, 0.52, 0.78, 1.03, 1.23]) {
    const offset = stemOffset(y);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.033, 0.0055, 6, 16), nodeMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(offset.x, y, offset.z);
    ring.castShadow = true;
    plantGroup.add(ring);
  }

  const topOffset = stemOffset(1.36);
  const bud = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.05, 8), nodeMat);
  bud.position.set(topOffset.x, 1.385, topOffset.z);
  bud.castShadow = true;
  plantGroup.add(bud);

  const cutSurface = new THREE.Mesh(new THREE.CircleGeometry(0.041, 20), cutMat);
  cutSurface.rotation.x = Math.PI / 2;
  cutSurface.position.y = -0.001;
  cuttingGroup.add(cutSurface);

  const leafGeometry = makeLeafGeometry();
  const leafMaterials = [
    new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.62, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.35 }),
    new THREE.MeshStandardMaterial({ color: 0xe7efdb, vertexColors: true, roughness: 0.66, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.32 }),
    new THREE.MeshStandardMaterial({ color: 0xd9e5c9, vertexColors: true, roughness: 0.6, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.38 })
  ];
  const petioleGeo = new THREE.CylinderGeometry(0.0045, 0.0055, 0.075, 6);
  const leaves = [];
  const random = seededRandom(7412);

  function addLeaf(y, angle, tilt, options = {}) {
    const offset = stemOffset(y);
    const pivot = new THREE.Group();
    pivot.position.set(offset.x, y, offset.z);
    pivot.rotation.y = angle;
    pivot.rotation.z = tilt;
    plantGroup.add(pivot);

    const petiole = new THREE.Mesh(petioleGeo, nodeMat);
    petiole.rotation.z = -Math.PI / 2;
    petiole.position.x = 0.038;
    petiole.castShadow = true;
    pivot.add(petiole);

    const leaf = new THREE.Mesh(leafGeometry, leafMaterials[Math.floor(random() * leafMaterials.length)]);
    leaf.position.x = 0.078;
    leaf.rotation.x = (random() - 0.5) * 0.28;
    leaf.rotation.z = (random() - 0.5) * 0.12;
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    pivot.add(leaf);

    const record = {
      pivot,
      leaf,
      baseTilt: tilt,
      baseRotationX: leaf.rotation.x,
      t0: options.t0 ?? null,
      dur: options.dur ?? 0.07,
      removeAt: options.removeAt ?? null,
      swayPhase: random() * Math.PI * 2,
      initialScale: options.initialScale ?? 1
    };
    leaves.push(record);
    return record;
  }

  function addLeafPair(y, angle, tilt, options = {}) {
    addLeaf(y, angle, tilt, options);
    addLeaf(y, angle + Math.PI, tilt, options);
  }

  // Leaves present when the cutting is selected.
  addLeafPair(0.96, 0.35, 0.28);
  addLeafPair(1.14, 2.05, 0.34);
  addLeaf(1.285, 3.85, 0.3);
  // Lower leaves removed during preparation.
  addLeafPair(0.38, 1.1, 0.2, { removeAt: 0.115 });
  addLeafPair(0.58, 3.0, 0.24, { removeAt: 0.13 });
  addLeafPair(0.77, 4.7, 0.26, { removeAt: 0.145 });
  // New growth after rooting and acclimatisation.
  addLeafPair(0.62, 0.9, 0.28, { t0: 0.45, dur: 0.075 });
  addLeafPair(0.76, 2.5, 0.3, { t0: 0.51, dur: 0.075 });
  addLeafPair(0.9, 4.2, 0.32, { t0: 0.57, dur: 0.075 });
  addLeafPair(1.04, 0.25, 0.34, { t0: 0.63, dur: 0.075 });
  addLeafPair(1.18, 1.9, 0.36, { t0: 0.7, dur: 0.075 });
  addLeafPair(1.3, 3.6, 0.38, { t0: 0.78, dur: 0.075 });

  const rootGroup = new THREE.Group();
  cuttingGroup.add(rootGroup);
  const rootMat = new THREE.MeshStandardMaterial({
    color: 0xe8d9ba,
    roughness: 0.95,
    metalness: 0,
    side: THREE.DoubleSide,
    envMapIntensity: 0.18
  });
  const roots = [];
  const rootRandom = seededRandom(98123);

  for (let i = 0; i < 11; i += 1) {
    const curve = buildRootCurve(rootRandom, i, 11);
    const radius = 0.0125 + rootRandom() * 0.006;
    const geo = new THREE.TubeGeometry(curve, 30, radius, 5, false);
    const mesh = new THREE.Mesh(geo, rootMat);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    rootGroup.add(mesh);
    const total = geo.index.count;
    roots.push({
      mesh,
      geo,
      total,
      delay: rootRandom() * 0.28,
      dur: 0.42 + rootRandom() * 0.18
    });

    if (i % 2 === 0) {
      const fraction = 0.46 + rootRandom() * 0.18;
      const start = curve.getPointAt(fraction);
      const tangent = curve.getTangentAt(fraction);
      const branchAngle = rootRandom() * Math.PI * 2;
      const branchDir = new THREE.Vector3(
        tangent.x * 0.55 + Math.cos(branchAngle) * 0.55,
        tangent.y * 0.45 - 0.25,
        tangent.z * 0.55 + Math.sin(branchAngle) * 0.55
      ).normalize();
      const branchEnd = start.clone().addScaledVector(branchDir, 0.17 + rootRandom() * 0.08);
      branchEnd.y = Math.max(-0.72, branchEnd.y);
      const branchCurve = new THREE.CatmullRomCurve3([
        start,
        start.clone().addScaledVector(branchDir, 0.07),
        branchEnd
      ]);
      const branchGeo = new THREE.TubeGeometry(branchCurve, 18, radius * 0.55, 5, false);
      const branchMesh = new THREE.Mesh(branchGeo, rootMat);
      branchMesh.castShadow = false;
      rootGroup.add(branchMesh);
      roots.push({
        mesh: branchMesh,
        geo: branchGeo,
        total: branchGeo.index.count,
        delay: 0.18 + rootRandom() * 0.2,
        dur: 0.3 + rootRandom() * 0.12
      });
    }
  }
  rootGroup.visible = false;

  const callus = new THREE.Mesh(
    new THREE.SphereGeometry(0.056, 18, 14),
    new THREE.MeshStandardMaterial({ color: 0xdccaa4, roughness: 0.92, metalness: 0 })
  );
  callus.scale.set(1, 0.72, 1);
  callus.position.y = -0.012;
  callus.castShadow = false;
  cuttingGroup.add(callus);
  callus.visible = false;

  /* ---------- hormone dish, olives, tag, dibber ---------- */
  const dishMat = new THREE.MeshStandardMaterial({ color: 0xd9d0bd, roughness: 0.82, metalness: 0 });
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.045, 32), dishMat);
  dish.position.set(1.08, 0.038, 0.55);
  dish.castShadow = true;
  dish.receiveShadow = true;
  scene.add(dish);
  const powder = new THREE.Mesh(
    new THREE.CircleGeometry(0.135, 24),
    new THREE.MeshStandardMaterial({ color: 0xf1ecdc, roughness: 0.95, metalness: 0 })
  );
  powder.rotation.x = -Math.PI / 2;
  powder.position.set(1.08, 0.061, 0.55);
  scene.add(powder);

  const bowlMat = new THREE.MeshStandardMaterial({ color: 0xefe6d2, roughness: 0.72, metalness: 0 });
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.14, 0.075, 32), bowlMat);
  bowl.position.set(-1.02, 0.04, 0.58);
  bowl.castShadow = true;
  bowl.receiveShadow = true;
  scene.add(bowl);

  const oliveMats = [
    new THREE.MeshStandardMaterial({ color: 0x66753a, roughness: 0.5, metalness: 0 }),
    new THREE.MeshStandardMaterial({ color: 0x4c5c2f, roughness: 0.52, metalness: 0 }),
    new THREE.MeshStandardMaterial({ color: 0x3f4a2b, roughness: 0.5, metalness: 0 })
  ];
  const oliveGeo = new THREE.SphereGeometry(0.048, 16, 12);
  for (let i = 0; i < 6; i += 1) {
    const olive = new THREE.Mesh(oliveGeo, oliveMats[i % oliveMats.length]);
    const angle = i * 2.1;
    const radius = i === 0 ? 0 : 0.06 + (i % 3) * 0.025;
    olive.position.set(
      -1.02 + Math.cos(angle) * radius,
      0.085 + (i % 2) * 0.015,
      0.58 + Math.sin(angle) * radius
    );
    olive.scale.set(1, 0.82, 1);
    olive.rotation.set(0.2, angle, 0.15);
    olive.castShadow = true;
    scene.add(olive);
  }

  const tableLeafMat = new THREE.MeshStandardMaterial({
    color: 0x647a46,
    roughness: 0.72,
    metalness: 0,
    side: THREE.DoubleSide
  });
  const tableLeafGeo = makeLeafGeometry(0.22, 0.055, 0.3, 0.03);
  for (let i = 0; i < 5; i += 1) {
    const leaf = new THREE.Mesh(tableLeafGeo, tableLeafMat);
    leaf.rotation.x = -Math.PI / 2;
    leaf.rotation.z = random() * Math.PI * 2;
    leaf.position.set(-0.55 - random() * 0.5, 0.016, 0.95 + random() * 0.35);
    leaf.castShadow = true;
    scene.add(leaf);
  }

  const tagGroup = new THREE.Group();
  tagGroup.position.set(0.54, 0.02, 0.72);
  tagGroup.rotation.y = -0.4;
  tagGroup.rotation.z = -0.08;
  scene.add(tagGroup);
  const tagStake = new THREE.Mesh(
    new THREE.BoxGeometry(0.025, 0.42, 0.012),
    new THREE.MeshStandardMaterial({ color: 0x9b7b4e, roughness: 0.85 })
  );
  tagStake.position.y = 0.21;
  tagStake.castShadow = true;
  tagGroup.add(tagStake);
  const tagTexture = makeTagTexture(maxAniso);
  const tag = new THREE.Mesh(
    new THREE.PlaneGeometry(0.31, 0.155),
    new THREE.MeshStandardMaterial({ map: tagTexture, roughness: 0.8, metalness: 0, side: THREE.DoubleSide })
  );
  tag.position.set(0, 0.34, 0.012);
  tag.rotation.x = -0.18;
  tag.castShadow = true;
  tagGroup.add(tag);

  const dibber = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.026, 0.46, 10),
    new THREE.MeshStandardMaterial({ color: 0x9a774d, roughness: 0.82 })
  );
  dibber.rotation.z = Math.PI / 2;
  dibber.rotation.y = 0.4;
  dibber.position.set(-0.58, 0.032, 0.95);
  dibber.castShadow = true;
  scene.add(dibber);

  /* ---------- mist and dust ---------- */
  const softCircle = makeSoftCircleTexture();
  const mistGeo = new THREE.BufferGeometry();
  const mistPositions = new Float32Array(80 * 3);
  const mistSeeds = [];
  for (let i = 0; i < 80; i += 1) {
    const angle = random() * Math.PI * 2;
    const radius = 0.12 + random() * 0.48;
    mistPositions[i * 3] = Math.cos(angle) * radius;
    mistPositions[i * 3 + 1] = 1.12 + random() * 1.32;
    mistPositions[i * 3 + 2] = Math.sin(angle) * radius;
    mistSeeds.push({ angle, radius, baseY: mistPositions[i * 3 + 1], speed: 0.2 + random() * 0.5, phase: random() * Math.PI * 2 });
  }
  mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPositions, 3));
  const mistMat = new THREE.PointsMaterial({
    map: softCircle,
    color: 0xffffff,
    size: 0.085,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    sizeAttenuation: true
  });
  const mist = new THREE.Points(mistGeo, mistMat);
  mist.position.y = 0.075;
  scene.add(mist);

  const dustGeo = new THREE.BufferGeometry();
  const dustPositions = new Float32Array(130 * 3);
  for (let i = 0; i < 130; i += 1) {
    dustPositions[i * 3] = (random() - 0.5) * 6;
    dustPositions[i * 3 + 1] = 0.3 + random() * 3.4;
    dustPositions[i * 3 + 2] = (random() - 0.5) * 5;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMat = new THREE.PointsMaterial({
    map: softCircle,
    color: 0xfff0cf,
    size: 0.022,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  /* ---------- animation tracks ---------- */
  const cuttingTrack = [
    { t: 0.00, p: [-0.95, 0.06, 0.55], r: [0, 0.35, 1.02] },
    { t: 0.075, p: [-0.95, 0.06, 0.55], r: [0, 0.35, 1.02] },
    { t: 0.15, p: [-0.52, 0.76, 0.42], r: [0, 0.15, 0.52] },
    { t: 0.21, p: [1.08, 0.24, 0.55], r: [0, -0.15, 0.05] },
    { t: 0.245, p: [1.08, 0.11, 0.55], r: [0, -0.15, 0.0] },
    { t: 0.29, p: [1.08, 0.4, 0.55], r: [0, -0.1, 0.0] },
    { t: 0.35, p: [0, 1.5, 0], r: [0, 0, 0] },
    { t: 0.40, p: [0, 0.98, 0], r: [0, 0, 0] },
    { t: 1.00, p: [0, 0.98, 0], r: [0, 0, 0] }
  ];

  /* ---------- UI helpers ---------- */
  function updatePlayButton() {
    if (!refs.playBtn) return;
    const label = refs.playBtn.querySelector('.control-label');
    const use = refs.playBtn.querySelector('use');
    if (label) label.textContent = t(state.playing ? 'guide.pause' : 'guide.play');
    if (use) use.setAttribute('href', state.playing ? '#i-pause' : '#i-play');
    refs.playBtn.setAttribute('aria-pressed', String(state.playing));
  }

  function updateWeekPill(value) {
    if (!refs.weekPill) return;
    const week = Math.round(weekAt(value));
    const text = t('guide.week', { n: formatNumber(week) });
    if (text !== state.lastWeekText) {
      refs.weekPill.textContent = text;
      state.lastWeekText = text;
    }
  }

  function updateTimeline(value) {
    if (!refs.timeline) return;
    const percent = `${(clamp01(value) * 100).toFixed(2)}%`;
    refs.timeline.style.setProperty('--p', percent);
    if (!state.scrubbing) refs.timeline.value = String(Math.round(clamp01(value) * 1000));
  }

  function updateHUD(value, force = false) {
    if (state.exporting) return;
    updateWeekPill(value);
    updateTimeline(value);
    const index = phaseIndexAt(value);
    if (force || index !== state.lastPhase) {
      state.lastPhase = index;
      if (onPhaseChange) onPhaseChange(index);
    }
  }

  /* ---------- scene update ---------- */
  function updateXray(delta, exportMode) {
    const phaseXray = smooth(0.42, 0.49, state.t) * (1 - smooth(0.63, 0.71, state.t)) * 0.55;
    const target = exportMode ? phaseXray : Math.max(phaseXray, state.view === 'roots' ? 1 : 0);
    state.xray += (target - state.xray) * Math.min(1, delta * 4.5);
    if (Math.abs(target - state.xray) < 0.002) state.xray = target;

    const xray = state.xray;
    const potTransparent = xray > 0.012;
    if (potMat.transparent !== potTransparent) {
      potMat.transparent = potTransparent;
      potMat.needsUpdate = true;
    }
    potMat.opacity = 1 - 0.76 * xray;
    potMat.depthWrite = !potTransparent;
    pot.castShadow = !potTransparent;
    potRim.castShadow = !potTransparent;

    if (soilMat.transparent !== potTransparent) {
      soilMat.transparent = potTransparent;
      soilMat.needsUpdate = true;
    }
    soilMat.opacity = 1 - 0.9 * xray;
    soilMat.depthWrite = !potTransparent;
    soil.visible = xray < 0.985;
  }

  function updateLeaves(value, elapsed) {
    for (const item of leaves) {
      let grow = 1;
      if (item.removeAt !== null) {
        grow = 1 - smooth(item.removeAt, item.removeAt + 0.055, value);
      } else if (item.t0 !== null) {
        grow = smooth(item.t0, item.t0 + item.dur, value);
      }
      const scale = Math.max(0.0001, grow * item.initialScale);
      item.pivot.scale.setScalar(scale);
      item.pivot.visible = scale > 0.012;
      const droop = item.removeAt !== null ? (1 - grow) * 0.8 : 0;
      const sway = reducedMotion ? 0 : Math.sin(elapsed * 1.35 + item.swayPhase) * 0.012 * grow;
      item.pivot.rotation.z = item.baseTilt - droop + sway;
      item.leaf.rotation.x = item.baseRotationX + (reducedMotion ? 0 : Math.sin(elapsed * 0.9 + item.swayPhase) * 0.02);
    }
  }

  function updateRoots(value) {
    const progress = smooth(0.40, 0.68, value);
    let visible = false;
    for (const root of roots) {
      const k = smooth(root.delay, Math.min(1, root.delay + root.dur), progress);
      root.geo.setDrawRange(0, Math.max(0, Math.floor(root.total * k)));
      root.mesh.visible = k > 0.004;
      if (root.mesh.visible) visible = true;
    }
    rootGroup.visible = visible;
    const callusScale = smooth(0.40, 0.49, value);
    callus.visible = callusScale > 0.01;
    callus.scale.set(callusScale, callusScale * 0.72, callusScale);
  }

  function updateMist(value, elapsed) {
    const clocheVisibility = smooth(0.33, 0.41, value) * (1 - smooth(0.68, 0.77, value));
    mistMat.opacity = clocheVisibility * (reducedMotion ? 0.18 : 0.28);
    mist.visible = clocheVisibility > 0.01;
    if (!mist.visible) return;
    const position = mistGeo.attributes.position;
    for (let i = 0; i < mistSeeds.length; i += 1) {
      const seed = mistSeeds[i];
      const angle = seed.angle + (reducedMotion ? 0 : elapsed * 0.08 * seed.speed);
      const radius = seed.radius + (reducedMotion ? 0 : Math.sin(elapsed * 0.5 + seed.phase) * 0.025);
      position.setXYZ(
        i,
        Math.cos(angle) * radius,
        seed.baseY + (reducedMotion ? 0 : Math.sin(elapsed * 0.35 * seed.speed + seed.phase) * 0.09),
        Math.sin(angle) * radius
      );
    }
    position.needsUpdate = true;
  }

  function updateCloche(value) {
    const visibility = smooth(0.33, 0.41, value) * (1 - smooth(0.68, 0.77, value));
    clocheGroup.visible = visibility > 0.008;
    if (!clocheGroup.visible) return;
    clocheMat.opacity = 0.16 * visibility;
    clocheRim.material.opacity = 0.34 * visibility;
    clocheKnob.material.opacity = 0.16 * visibility;
    const extra = state.view === 'roots' ? 0.55 : 1;
    clocheMat.opacity *= extra;
    clocheRim.material.opacity *= extra;
    clocheKnob.material.opacity *= extra;
  }

  function updateScene(value, elapsed, delta, exportMode = false) {
    state.t = value;
    const pose = sampleTrack(cuttingTrack, value);
    cuttingGroup.position.set(pose.p[0], pose.p[1], pose.p[2]);
    cuttingGroup.rotation.set(pose.r[0], pose.r[1], pose.r[2]);

    const plantGrow = 1 + 0.11 * smooth(0.70, 0.98, value);
    plantGroup.scale.set(1 + 0.025 * smooth(0.70, 0.98, value), plantGrow, 1 + 0.025 * smooth(0.70, 0.98, value));

    updateLeaves(value, elapsed);
    updateRoots(value);
    updateCloche(value);
    updateMist(value, elapsed);
    updateXray(delta, exportMode);

    if (!exportMode) {
      updateHUD(value);
    }

    if (!reducedMotion) {
      dust.rotation.y = elapsed * 0.008;
      dust.position.y = Math.sin(elapsed * 0.08) * 0.02;
    }
  }

  /* ---------- camera views ---------- */
  const views = {
    overview: { position: new THREE.Vector3(2.95, 2.45, 4.55), target: new THREE.Vector3(0, 1.34, 0), fov: 38 },
    roots: { position: new THREE.Vector3(2.35, 1.15, 3.65), target: new THREE.Vector3(0, 0.62, 0), fov: 34 },
    leaves: { position: new THREE.Vector3(1.95, 2.35, 3.05), target: new THREE.Vector3(0, 1.9, 0), fov: 32 }
  };
  let cameraTween = null;

  function applyView(view, animate = true) {
    const config = views[view] || views.overview;
    state.view = view;
    refs.viewButtons.forEach(button => {
      const active = button.dataset.view === view;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (!animate || reducedMotion) {
      camera.position.copy(config.position);
      controls.target.copy(config.target);
      camera.fov = config.fov;
      camera.updateProjectionMatrix();
      controls.update(0);
      cameraTween = null;
      controls.enabled = true;
      return;
    }
    cameraTween = {
      start: performance.now(),
      duration: 900,
      fromPosition: camera.position.clone(),
      toPosition: config.position.clone(),
      fromTarget: controls.target.clone(),
      toTarget: config.target.clone(),
      fromFov: camera.fov,
      toFov: config.fov
    };
    controls.enabled = false;
  }

  controls.addEventListener('start', () => {
    if (cameraTween) {
      cameraTween = null;
      controls.enabled = true;
    }
  });

  function updateCameraTween(now) {
    if (!cameraTween) return;
    const k = clamp01((now - cameraTween.start) / cameraTween.duration);
    const e = easeInOut(k);
    camera.position.lerpVectors(cameraTween.fromPosition, cameraTween.toPosition, e);
    controls.target.lerpVectors(cameraTween.fromTarget, cameraTween.toTarget, e);
    camera.fov = lerp(cameraTween.fromFov, cameraTween.toFov, e);
    camera.updateProjectionMatrix();
    controls.update(0);
    if (k >= 1) {
      cameraTween = null;
      controls.enabled = true;
    }
  }

  /* ---------- playback / controls ---------- */
  function setPlaying(next) {
    if (state.exporting) return;
    if (next && state.t >= 0.999) state.t = 0;
    state.playing = next;
    updatePlayButton();
    clock.getDelta();
  }

  function togglePlay() {
    setPlaying(!state.playing);
  }

  function resetScene() {
    if (state.exporting) return;
    state.playing = false;
    state.t = 0;
    state.xray = 0;
    applyView('overview');
    updatePlayButton();
    updateScene(0, performance.now() / 1000, 0.016);
    updateHUD(0, true);
  }

  function goToPhase(index) {
    if (state.exporting) return;
    const safe = Math.max(0, Math.min(PHASE_STARTS.length - 1, Number(index) || 0));
    state.playing = false;
    state.t = PHASE_STARTS[safe] + 0.0001;
    updatePlayButton();
    updateScene(state.t, performance.now() / 1000, 0.016);
    updateHUD(state.t, true);
  }

  if (refs.playBtn) refs.playBtn.addEventListener('click', togglePlay);
  if (refs.resetBtn) refs.resetBtn.addEventListener('click', resetScene);
  if (refs.orbitBtn) {
    refs.orbitBtn.addEventListener('click', () => {
      if (state.exporting) return;
      state.orbit = !state.orbit;
      controls.autoRotate = state.orbit;
      refs.orbitBtn.classList.toggle('on', state.orbit);
      refs.orbitBtn.setAttribute('aria-pressed', String(state.orbit));
    });
  }
  refs.viewButtons.forEach(button => {
    button.addEventListener('click', () => applyView(button.dataset.view || 'overview'));
  });

  if (refs.speedGroup) {
    refs.speedGroup.addEventListener('click', event => {
      const button = event.target.closest('button[data-speed]');
      if (!button || state.exporting) return;
      const speed = Number(button.dataset.speed) || 1;
      state.speed = speed;
      [...refs.speedGroup.querySelectorAll('button')].forEach(item => {
        const active = item === button;
        item.classList.toggle('on', active);
        item.setAttribute('aria-pressed', String(active));
      });
    });
  }

  if (refs.timeline) {
    refs.timeline.addEventListener('input', () => {
      if (state.exporting) return;
      state.scrubbing = true;
      state.playing = false;
      updatePlayButton();
      const value = Number(refs.timeline.value) / 1000;
      state.t = clamp01(value);
      updateScene(state.t, performance.now() / 1000, 0.016);
      updateHUD(state.t);
    });
    refs.timeline.addEventListener('change', () => {
      state.scrubbing = false;
    });
  }

  document.addEventListener('keydown', event => {
    if (state.exporting || state.recordOpen) return;
    const target = event.target;
    const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'select' || tag === 'textarea' || tag === 'button' || (target && target.isContentEditable)) return;
    if (event.code === 'Space') {
      event.preventDefault();
      togglePlay();
    }
  });

  /* ---------- resize ---------- */
  function resize() {
    if (state.exporting) return;
    const width = Math.max(1, stage.clientWidth);
    const height = Math.max(1, stage.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  window.addEventListener('resize', resize);

  /* ---------- recording dialog ---------- */
  const recordDialog = refs.recordDialog;
  let lastFocus = null;
  let recording = false;
  let cancelRequested = false;

  function setRecordSupportText(kind) {
    if (!refs.recSupport) return;
    refs.recSupport.classList.remove('ok', 'warn');
    if (kind === 'webcodecs') {
      refs.recSupport.textContent = t('record.supportReady');
      refs.recSupport.classList.add('ok');
    } else if (kind === 'mediarecorder') {
      refs.recSupport.textContent = t('record.supportFallback');
      refs.recSupport.classList.add('warn');
    } else if (kind === 'none') {
      refs.recSupport.textContent = t('record.supportNo');
      refs.recSupport.classList.add('warn');
    } else {
      refs.recSupport.textContent = t('record.supportChecking');
    }
    if (refs.recStart) refs.recStart.disabled = kind === 'none' || kind === 'checking' || recording;
  }

  async function detectSupport() {
    const token = ++state.recordSupportToken;
    setRecordSupportText('checking');
    let kind = 'none';
    if (typeof window.VideoEncoder === 'function' && typeof window.VideoFrame === 'function') {
      kind = 'webcodecs';
      try {
        const config = await pickEncoderConfig(1280, 720, FPS);
        if (!config) kind = 'none';
      } catch {
        kind = 'none';
      }
    }
    if (kind === 'none' && typeof window.MediaRecorder !== 'undefined' && typeof HTMLCanvasElement.prototype.captureStream === 'function') {
      kind = 'mediarecorder';
    }
    if (token !== state.recordSupportToken) return;
    state.support = kind;
    setRecordSupportText(kind);
  }

  function openRecord() {
    if (!recordDialog || state.exporting) return;
    lastFocus = document.activeElement;
    recordDialog.hidden = false;
    recordDialog.classList.remove('hidden');
    recordDialog.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    state.recordOpen = true;
    if (refs.recProgress) refs.recProgress.classList.add('hidden');
    if (refs.recProgressFill) refs.recProgressFill.style.width = '0%';
    if (refs.recProgressText) refs.recProgressText.textContent = '';
    detectSupport().then(() => {
      if (refs.recStart && state.support !== 'none') refs.recStart.focus();
      else if (refs.recClose) refs.recClose.focus();
    });
  }

  function closeRecord() {
    if (!recordDialog || recording) return;
    recordDialog.classList.add('hidden');
    recordDialog.hidden = true;
    recordDialog.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    state.recordOpen = false;
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  if (refs.recordBtn) refs.recordBtn.addEventListener('click', openRecord);
  if (refs.recClose) refs.recClose.addEventListener('click', closeRecord);
  if (recordDialog) {
    recordDialog.addEventListener('click', event => {
      if (event.target === recordDialog) closeRecord();
    });
    recordDialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const focusable = [...recordDialog.querySelectorAll('button:not([disabled]), select:not([disabled])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && state.recordOpen && !recording) closeRecord();
  });

  if (refs.recRes) refs.recRes.addEventListener('change', () => { if (!recording) detectSupport(); });
  if (refs.recStart) refs.recStart.addEventListener('click', () => {
    if (recording || state.support === 'none') return;
    startRecording().catch(error => {
      console.error('Video export failed:', error);
      if (refs.recSupport) {
        refs.recSupport.textContent = t('record.error');
        refs.recSupport.classList.remove('ok');
        refs.recSupport.classList.add('warn');
      }
    });
  });

  /* ---------- export helpers ---------- */
  function currentRecordSize() {
    const value = refs.recRes ? refs.recRes.value : '1920x1080';
    const [width, height] = value.split('x').map(Number);
    return {
      width: Number.isFinite(width) ? width : 1920,
      height: Number.isFinite(height) ? height : 1080
    };
  }

  function updateProgress(index, total) {
    if (!refs.recProgress) return;
    const percent = Math.round((index / Math.max(1, total)) * 100);
    if (refs.recProgressFill) refs.recProgressFill.style.width = `${percent}%`;
    refs.recProgress.setAttribute('aria-valuenow', String(percent));
    if (refs.recProgressText) {
      refs.recProgressText.textContent = t('record.encoding', {
        i: formatNumber(index),
        n: formatNumber(total)
      });
    }
  }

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
    } catch {
      /* fall back to system fonts */
    }
  }

  function prepareExportRenderer(width, height, exportCamera) {
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    exportCamera.aspect = width / height;
    exportCamera.fov = 38;
    exportCamera.updateProjectionMatrix();
    renderer.compile(scene, exportCamera);
  }

  function restoreRenderer() {
    const width = Math.max(1, stage.clientWidth);
    const height = Math.max(1, stage.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  function updateExportCamera(exportCamera, value, progress) {
    const aspect = exportCamera.aspect;
    const rootBell = Math.exp(-Math.pow((value - 0.54) / 0.17, 2));
    const fit = aspect < 0.9 ? 1.62 : aspect < 1.1 ? 1.16 : 1;
    const angle = -0.58 + 1.28 * progress;
    const radius = (4.95 - 0.72 * rootBell) * fit;
    const camY = 2.38 - 0.78 * rootBell + 0.08 * progress;
    const targetY = 1.34 - 0.52 * rootBell + 0.04 * progress;
    exportCamera.position.set(Math.sin(angle) * radius, camY, Math.cos(angle) * radius);
    exportCamera.lookAt(0, targetY, 0);
    exportCamera.updateMatrixWorld();
  }

  function videoTimeline(time, intro, main, outro) {
    if (time < intro) return 0;
    if (time < intro + main) return clamp01((time - intro) / main);
    return 1;
  }

  async function pickEncoderConfig(width, height, fps) {
    if (typeof window.VideoEncoder !== 'function' || typeof window.VideoEncoder.isConfigSupported !== 'function') return null;
    const base = {
      width,
      height,
      bitrate: Math.min(22_000_000, Math.round(width * height * fps * 0.13)),
      framerate: fps,
      latencyMode: 'quality'
    };
    for (const codec of CODECS) {
      for (const extra of [{ avc: { format: 'avc' } }, {}]) {
        const config = { ...base, codec, ...extra };
        try {
          const result = await window.VideoEncoder.isConfigSupported(config);
          if (result && result.supported) return result.config || config;
        } catch {
          /* try next */
        }
      }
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

    const exportCamera = new THREE.PerspectiveCamera(38, width / height, 0.1, 80);
    const exportCanvas = makeCanvas(width, height);
    const ctx = exportCanvas.getContext('2d', { alpha: false });
    prepareExportRenderer(width, height, exportCamera);
    await ensureFonts();

    const intro = Math.min(2.6, totalSeconds * 0.09);
    const outro = Math.min(3.4, totalSeconds * 0.12);
    const main = Math.max(0.1, totalSeconds - intro - outro);

    for (let i = 0; i < totalFrames; i += 1) {
      if (encoderError) throw encoderError;
      const time = (i / Math.max(1, totalFrames - 1)) * totalSeconds;
      const value = videoTimeline(time, intro, main, outro);
      updateExportCamera(exportCamera, value, i / Math.max(1, totalFrames - 1));
      updateScene(value, time, 1 / 60, true);
      renderer.render(scene, exportCamera);
      drawVideoFrame(ctx, rendererCanvas, width, height, value, i / Math.max(1, totalFrames - 1), time, intro, main, outro, state.lang);

      const frame = new window.VideoFrame(exportCanvas, {
        timestamp: Math.round((i * 1e6) / fps),
        duration: Math.round(1e6 / fps)
      });
      encoder.encode(frame, { keyFrame: i % (fps * 2) === 0 });
      frame.close();

      if (i % 4 === 0 || i === totalFrames - 1) updateProgress(i + 1, totalFrames);
      if (i % 3 === 0) await sleep(0);
      while (encoder.encodeQueueSize > 8) {
        await sleep(4);
        if (encoderError) throw encoderError;
      }
      if (cancelRequested) throw new Error('cancelled');
    }

    if (refs.recProgressText) refs.recProgressText.textContent = t('record.finishing');
    await encoder.flush();
    encoder.close();
    muxer.finalize();
    return new Blob([target.buffer], { type: 'video/mp4' });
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

    const exportCamera = new THREE.PerspectiveCamera(38, width / height, 0.1, 80);
    prepareExportRenderer(width, height, exportCamera);
    await ensureFonts();

    const intro = Math.min(2.6, totalSeconds * 0.09);
    const outro = Math.min(3.4, totalSeconds * 0.12);
    const main = Math.max(0.1, totalSeconds - intro - outro);

    recorder.start(500);
    for (let i = 0; i < totalFrames; i += 1) {
      const time = (i / Math.max(1, totalFrames - 1)) * totalSeconds;
      const value = videoTimeline(time, intro, main, outro);
      updateExportCamera(exportCamera, value, i / Math.max(1, totalFrames - 1));
      updateScene(value, time, 1 / 60, true);
      renderer.render(scene, exportCamera);
      drawVideoFrame(ctx, rendererCanvas, width, height, value, i / Math.max(1, totalFrames - 1), time, intro, main, outro, state.lang);
      if (i % 4 === 0 || i === totalFrames - 1) updateProgress(i + 1, totalFrames);
      await sleep(1000 / fps);
      if (cancelRequested) break;
    }
    recorder.stop();
    await stopped;
    stream.getTracks().forEach(track => track.stop());
    return new Blob(chunks, { type: mime.split(';')[0] });
  }

  async function startRecording() {
    if (recording || state.exporting) return;
    const previousT = state.t;
    const { width, height } = currentRecordSize();
    const speed = refs.recSpeed ? Number(refs.recSpeed.value) || 1 : 1;
    const totalSeconds = RECORD_SECONDS[speed] || 28;
    const totalFrames = Math.round(totalSeconds * FPS);

    recording = true;
    cancelRequested = false;
    state.exporting = true;
    state.playing = false;
    updatePlayButton();
    if (refs.recStart) refs.recStart.disabled = true;
    if (refs.recClose) refs.recClose.disabled = true;
    if (refs.recProgress) refs.recProgress.classList.remove('hidden');
    if (refs.recProgressFill) refs.recProgressFill.style.width = '0%';
    if (refs.recProgressText) refs.recProgressText.textContent = t('record.preparing');
    if (refs.recProgress) refs.recProgress.setAttribute('aria-valuenow', '0');
    if (refs.recSupport) {
      refs.recSupport.textContent = t('record.preparing');
      refs.recSupport.classList.remove('warn');
      refs.recSupport.classList.add('ok');
    }
    await nextFrame();

    try {
      let blob = null;
      let extension = 'mp4';
      if (state.support === 'webcodecs') {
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
      } else if (state.support === 'mediarecorder') {
        blob = await recordWithMediaRecorder(width, height, FPS, totalFrames, totalSeconds);
        const mime = pickRecorderMime() || '';
        extension = mime.includes('mp4') ? 'mp4' : 'webm';
      } else {
        throw new Error('Video export is not supported in this browser');
      }

      if (!blob || !blob.size) throw new Error('Empty video file');
      const filename = `olive-guide-${state.lang}-${width}x${height}.${extension}`;
      downloadBlob(blob, filename);
      if (refs.recProgressFill) refs.recProgressFill.style.width = '100%';
      if (refs.recProgress) refs.recProgress.setAttribute('aria-valuenow', '100');
      if (refs.recProgressText) refs.recProgressText.textContent = t('record.done', { size: formatBytes(blob.size) });
      if (refs.recSupport) {
        refs.recSupport.textContent = t('record.done', { size: formatBytes(blob.size) });
        refs.recSupport.classList.remove('warn');
        refs.recSupport.classList.add('ok');
      }
    } finally {
      recording = false;
      state.exporting = false;
      state.t = previousT;
      restoreRenderer();
      updateScene(state.t, performance.now() / 1000, 0.016);
      updateHUD(state.t, true);
      if (refs.recStart) refs.recStart.disabled = state.support === 'none';
      if (refs.recClose) refs.recClose.disabled = false;
      clock.getDelta();
    }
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

  /* ---------- language ---------- */
  function setLanguage(lang) {
    state.lang = lang;
    renderer.domElement.setAttribute('aria-label', t('guide.sceneLabel'));
    updatePlayButton();
    state.lastWeekText = '';
    updateWeekPill(state.t);
    if (state.recordOpen && !recording) {
      if (state.support === 'webcodecs' || state.support === 'mediarecorder' || state.support === 'none') {
        setRecordSupportText(state.support);
      } else {
        detectSupport();
      }
    }
  }

  /* ---------- render loop ---------- */
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    if (state.exporting) return;

    if (state.playing) {
      state.t += (delta * state.speed) / state.duration;
      if (state.t >= 1) {
        state.t = 1;
        state.playing = false;
        updatePlayButton();
      }
    }

    updateScene(state.t, elapsed, delta);
    if (cameraTween) updateCameraTween(performance.now());
    controls.autoRotate = state.orbit;
    controls.update(delta);
    renderer.render(scene, camera);
  }

  /* ---------- init ---------- */
  if (recordDialog) {
    recordDialog.hidden = true;
    recordDialog.setAttribute('aria-hidden', 'true');
  }
  updatePlayButton();
  updateWeekPill(0);
  applyView('overview', false);
  updateScene(0, 0, 0.016);
  updateHUD(0, true);
  resize();
  animate();
  detectSupport();

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) clock.getDelta();
  });

  const api = {
    goToPhase,
    setLanguage,
    setView: view => applyView(view),
    reset: resetScene,
    play: () => setPlaying(true),
    pause: () => setPlaying(false),
    getState: () => ({
      t: state.t,
      playing: state.playing,
      view: state.view,
      lang: state.lang,
      xray: state.xray
    })
  };
  window.__oliveGuideSim = api;
  return api;
}
