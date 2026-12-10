// "I Have 0 Followers" (head-light story) — blocky-town story short, every frame a pure function of t.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const W = 1080, H = 1920, FPS = 30;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const sm = (k) => k * k * (3 - 2 * k);
const eo = (k) => 1 - Math.pow(1 - k, 3);
const eio = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const backOut = (k, s = 1.7) => 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2);
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

let cheetah, concorde;
let renderer, scene, camera, glc, stage, ctx, sun, hemi, skyMat, logoImg, composer, gtao, bloom, bokeh, fill;
let NIGHT = 0, SNOW = 0;
let TIMING, END_CARD = 3.2;
const Q = new URLSearchParams(location.search);
const chars = {};
const props = {};

// ---------- textures ----------
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const faceCache = {};
function faceTex(kind) {
  if (faceCache[kind]) return faceCache[kind];
  return (faceCache[kind] = canvasTex(256, 256, (g) => {
    g.fillStyle = '#000'; g.strokeStyle = '#111'; g.lineCap = 'round'; g.lineWidth = 12;
    const eye = (x, y, rx, ry) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - rx * 0.3, y - ry * 0.4, rx * 0.35, 0, 7); g.fill(); g.fillStyle = '#000'; };
    const brow = (x1, y1, x2, y2) => { g.lineWidth = 10; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
    if (kind === 'scream') { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(86, 104, 26, 32, 0, 0, 7); g.ellipse(170, 104, 26, 32, 0, 0, 7); g.fill(); g.lineWidth = 7; g.stroke(); g.fillStyle = '#000'; g.beginPath(); g.arc(88, 108, 9, 0, 7); g.arc(168, 108, 9, 0, 7); g.fill(); brow(56, 58, 104, 46); brow(152, 46, 200, 58);
      g.beginPath(); g.moveTo(84, 158); g.quadraticCurveTo(128, 140, 172, 158); g.quadraticCurveTo(178, 250, 128, 250); g.quadraticCurveTo(78, 250, 84, 158); g.fill(); g.fillStyle = '#fff'; g.fillRect(98, 154, 60, 12); g.fillStyle = '#e8606a'; g.beginPath(); g.ellipse(128, 228, 30, 14, 0, 0, 7); g.fill(); g.fillStyle = '#000'; return; }
    if (kind === 'shock') { eye(88, 110, 16, 22); eye(168, 110, 16, 22); g.beginPath(); g.ellipse(128, 180, 22, 28, 0, 0, 7); g.fill(); brow(68, 72, 104, 64); brow(152, 64, 188, 72); return; }
    if (kind === 'sad') { eye(90, 115, 13, 17); eye(166, 115, 13, 17); brow(70, 80, 106, 92); brow(150, 92, 186, 80); g.lineWidth = 10; g.beginPath(); g.arc(128, 200, 30, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); return; }
    if (kind === 'determined') { eye(90, 118, 14, 15); eye(166, 118, 14, 15); brow(66, 86, 108, 100); brow(148, 100, 190, 86); g.lineWidth = 10; g.beginPath(); g.moveTo(100, 182); g.lineTo(156, 178); g.stroke(); return; }
    if (kind === 'laugh') { g.lineWidth = 10; g.beginPath(); g.arc(90, 118, 16, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.beginPath(); g.arc(166, 118, 16, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
      g.beginPath(); g.moveTo(84, 158); g.quadraticCurveTo(128, 236, 172, 158); g.closePath(); g.fill(); g.fillStyle = '#e8606a'; g.beginPath(); g.ellipse(128, 194, 20, 10, 0, 0, 7); g.fill(); return; }
    if (kind === 'worried') { eye(90, 116, 13, 18); eye(166, 116, 13, 18); brow(72, 84, 106, 76); brow(150, 76, 184, 84); g.lineWidth = 9; g.beginPath(); g.moveTo(102, 186); g.quadraticCurveTo(116, 176, 128, 186); g.quadraticCurveTo(140, 196, 154, 186); g.stroke(); return; }
    if (kind === 'grin') { eye(90, 112, 14, 18); eye(166, 112, 14, 18); g.beginPath(); g.moveTo(86, 160); g.quadraticCurveTo(128, 222, 170, 160); g.quadraticCurveTo(128, 178, 86, 160); g.fill(); return; }
    // smile
    eye(90, 112, 13, 17); eye(166, 112, 13, 17); g.lineWidth = 10; g.beginPath(); g.arc(128, 150, 40, Math.PI * 0.2, Math.PI * 0.8); g.stroke();
  }));
}
