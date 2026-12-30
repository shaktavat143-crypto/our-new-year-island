import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { loadConfig, saveConfig, resetConfig } from './data/config.js';
import { buildIslandEnvironment } from './world/buildIsland.js';
import { CoupleController } from './world/characters.js';
import { EffectsManager } from './world/fx.js';
import { buildStations } from './world/stations.js';
import { buildStoryBeats, INTRO_SHOTS, LANDMARKS, POS, SIDE_QUESTS } from './world/islandLayout.js';
import { OverlayManager } from './ui/overlays.js';
import { sfx } from './world/audio.js';

let cfg = loadConfig();
const completed = new Set();
let loveScore = 0;
let started = false;
let introActive = false;
let introIdx = 0;
let introElapsed = 0;
let clockAwake = false;
let midnightDone = false;
let midnightRunning = false;
let dawnProgress = 0;
let dawnActive = false;
let fireworkCount = 0;
let activeRide = null; // { kind: 'balloon' | 'boat', t: 0, phase: 'up'|'cruise'|'down', ... }
let dialogueQueue = [];
let dialogueTimer = null;
let quoteTimer = null;
let idleTimer = 0;
let nearestHotspot = null;

// ===== Three.js + REAL Cinematic Soft Bloom Post-Processing! =====
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#131b4a');
scene.fog = new THREE.FogExp2('#263262', 0.0068);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 260);
camera.position.set(0, 14, 34);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.16, // gentle airy dreamy moonlit bloom matching real video
  0.54,
  0.93
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

const env = buildIslandEnvironment(scene, cfg);
const couple = new CoupleController(scene, cfg);
couple.setLabelsVisible(false);
const fx = new EffectsManager(scene);
fx.initTwoLightParticles(POS.circles[0], POS.circles[2]);
const stations = buildStations(scene, cfg);
const allOccluders = [...env.occluders, ...stations.occluders];
const overlays = new OverlayManager();
let beats = buildStoryBeats(cfg);

// ===== DOM Refs =====
const gateEl = document.getElementById('landing-gate');
const gateNames = document.getElementById('gate-names');
const gateSub = document.getElementById('gate-subtitle');
const playBtn = document.getElementById('play-btn');
const roleToggle = document.getElementById('role-toggle');
const introOverlay = document.getElementById('intro-overlay');
const introTitle = document.getElementById('intro-title');
const hud = document.getElementById('hud');
const beatIcon = document.getElementById('beat-icon');
const beatLabel = document.getElementById('beat-label');
const beatProg = document.getElementById('beat-prog');
const beatFill = document.getElementById('beat-fill');
const ridesProg = document.getElementById('rides-prog');
const ridesFill = document.getElementById('rides-fill');
const partyProg = document.getElementById('party-prog');
const partyFill = document.getElementById('party-fill');
const loveBadge = document.getElementById('love-badge');
const questBadge = document.getElementById('quest-badge');
const quoteToast = document.getElementById('quote-toast');
const skyBanner = document.getElementById('sky-banner');
const countdownEl = document.getElementById('countdown-overlay');
const thoughtEl = document.getElementById('thought-bubble');
const distPill = document.getElementById('dist-pill');
const distVal = document.getElementById('dist-val');
const actionPrompt = document.getElementById('action-prompt');
const actionIcon = document.getElementById('action-icon');
const actionLabel = document.getElementById('action-label');
const scenePill = document.getElementById('scene-pill');
const dialogueBox = document.getElementById('dialogue-box');
const dialogueWho = document.getElementById('dialogue-who');
const dialogueText = document.getElementById('dialogue-text');
const btnSparkler = document.getElementById('btn-sparkler');
const btnCarry = document.getElementById('btn-carry');
const btnAudio = document.getElementById('btn-audio');
const minimapCanvas = document.getElementById('minimap-canvas');
const minimapCtx = minimapCanvas.getContext('2d');

function syncIdentityText() {
  gateNames.textContent = `${cfg.senderName} and ${cfg.recipientName}`;
  gateSub.textContent = cfg.subtitle || `The last night of ${cfg.year - 1}, made for ${cfg.recipientName}`;
  const btns = roleToggle.querySelectorAll('button');
  btns[0].textContent = cfg.senderName;
  btns[1].textContent = cfg.recipientName;
  document.title = `Our New Year Island — ${cfg.senderName} & ${cfg.recipientName}`;
  beats = buildStoryBeats(cfg);
  couple.applyIdentity(cfg);
  updateHUD();
}

setTimeout(() => { playBtn.querySelector('.btn-label').textContent = 'Play'; }, 240);
syncIdentityText();

function starsCount() {
  let n = 0;
  for (let i = 0; i < 5; i++) if (completed.has(`star-${i}`)) n++;
  return n;
}
function laneCount() {
  let n = 0;
  for (let i = 0; i < 3; i++) if (completed.has(`photo-${i}`)) n++;
  return n;
}
function currentBeat() {
  for (let i = 0; i < beats.length; i++) {
    const b = beats[i];
    if (b.id === 'stars' && starsCount() < 5) return { ...b, index: i + 1, cur: starsCount(), max: 5 };
    if (b.id === 'lane' && laneCount() < 3) return { ...b, index: i + 1, cur: laneCount(), max: 3 };
    if (!completed.has(b.id) && b.id !== 'stars' && b.id !== 'lane') return { ...b, index: i + 1, cur: 0, max: 1 };
  }
  return { ...beats[beats.length - 1], index: beats.length, cur: 1, max: 1, allDone: true };
}
function addLove(amount) {
  loveScore += amount;
  loveBadge.textContent = String(loveScore);
  const p = couple.leader.position;
  fx.spawnHeart(p.x, p.y + 2.4, p.z);
  fx.spawnHeart(couple.partner.position.x, couple.partner.position.y + 2.3, couple.partner.position.z);
}
function markDone(id) {
  completed.add(id);
  env.lightClockStars(starsCount());
  updateHUD();
}
function say(lines) {
  if (!lines || !lines.length) { dialogueQueue = []; dialogueBox.classList.add('hidden'); return; }
  dialogueQueue = [...lines];
  showNextLine();
}
function showNextLine() {
  clearTimeout(dialogueTimer);
  if (!dialogueQueue.length) { dialogueBox.classList.add('hidden'); return; }
  const line = dialogueQueue.shift();
  const whoName = line.who === 'A' ? cfg.senderName : line.who === 'B' ? cfg.recipientName : '';
  dialogueWho.textContent = whoName;
  dialogueWho.style.color = line.who === 'A' ? '#ffb3a8' : line.who === 'B' ? '#ffd9a0' : '#bfe3cf';
  dialogueText.textContent = line.text;
  dialogueBox.classList.remove('hidden');
  dialogueTimer = setTimeout(showNextLine, 2100 + line.text.length * 44);
}
dialogueBox.addEventListener('click', showNextLine);

function showQuote(text, duration = 5200) {
  clearTimeout(quoteTimer);
  quoteToast.textContent = text;
  quoteToast.classList.remove('hidden');
  quoteTimer = setTimeout(() => quoteToast.classList.add('hidden'), duration);
}
function showSkyBanner(text, duration = 6500) {
  skyBanner.textContent = text;
  skyBanner.classList.remove('hidden');
  setTimeout(() => skyBanner.classList.add('hidden'), duration);
}
// Crisp thin dark line-art SVG icons matching the real golden action orb (frame_02/06/17/18/22!)
const ACTION_SVGS = {
  view: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-5-6 6-2-2-5 5"/></svg>',
  dance: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="6"/><path d="M12 3v4M6 13h12M9.5 7.6c1 2.2 1 8.6 0 10.8M14.5 7.6c-1 2.2-1 8.6 0 10.8"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><polygon points="12 3 14.8 9 21 9.8 16.5 14 17.6 20.5 12 17.2 6.4 20.5 7.5 14 3 9.8 9.2 9 12 3"/></svg>',
  balloon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0-6 6c0 4 6 8 6 8s6-4 6-8a6 6 0 0 0-6-6z"/><path d="M10 17h4l-1 4h-2l-1-4z"/></svg>',
  boat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h18l-2 4H5l-2-4z"/><path d="M12 4v12M12 4l6 8h-6"/></svg>',
  tea: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9z"/><path d="M16 11h2a2 2 0 1 1 0 4h-2M8 4v2M12 4v2"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h4l2-2h4l2 2h4v11H4z"/><circle cx="12" cy="13" r="3"/></svg>',
  fire: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c2.5 3.2 5 6 5 9.5a5 5 0 0 1-10 0C7 9 9.5 6.2 12 3z"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l5 5L8 21H3v-5L16 3z"/></svg>',
  quiz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 4.2 1.8c-1 .9-1.7 1.3-1.7 2.7"/><circle cx="12" cy="17.5" r=".6" fill="currentColor"/></svg>',
  lantern: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="6" width="10" height="12" rx="4"/><path d="M9 6V4h6v2M9 18v2h6v-2"/></svg>',
  letter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  sunrise: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18M7 17a5 5 0 0 1 10 0M12 6v3M5.6 10.6l2.1 2.1M18.4 10.6l-2.1 2.1"/></svg>',
  ribbon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c-4-4-7-6.5-7-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 14.5 16 17 12 21z"/></svg>',
};

function updateHUD() {
  const b = currentBeat();
  beatLabel.textContent = b.allDone ? 'Happy New Year!' : b.label;
  beatProg.textContent = `${b.cur}/${b.max}`;
  beatFill.style.width = `${Math.round((b.cur / b.max) * 100)}%`;

  const rides = ['x-balloon', 'x-boat'].filter((id) => completed.has(id)).length;
  ridesProg.textContent = `${rides}/2`;
  ridesFill.style.width = `${(rides / 2) * 100}%`;

  const party = ['x-dance', 'x-chai', 'x-booth', 'x-bonfire'].filter((id) => completed.has(id)).length;
  partyProg.textContent = `${party}/4`;
  partyFill.style.width = `${(party / 4) * 100}%`;

  const rem = SIDE_QUESTS.length - SIDE_QUESTS.filter((q) => completed.has(q.id)).length;
  questBadge.textContent = String(rem);
  questBadge.classList.toggle('hidden', rem === 0);
}

function drawMiniMap() {
  const ctx = minimapCtx;
  ctx.clearRect(0, 0, 160, 160);
  ctx.fillStyle = '#0e1b3d';
  ctx.beginPath();
  ctx.arc(80, 80, 80, 0, Math.PI * 2);
  ctx.fill();

  const lp = couple.leader.position;
  const scale = 2.6;
  const toMap = (x, z) => {
    const dx = x - lp.x;
    const dz = z - lp.z;
    const c = Math.cos(-couple.camYaw);
    const s = Math.sin(-couple.camYaw);
    return { mx: 80 + (dx * c - dz * s) * scale, my: 80 + (dx * s + dz * c) * scale };
  };
  const center = toMap(0, 0);
  // Sand beach ring
  ctx.fillStyle = 'rgba(210, 186, 148, 0.42)';
  ctx.beginPath();
  ctx.arc(center.mx, center.my, 24.2 * scale, 0, Math.PI * 2);
  ctx.fill();
  // Grass core
  ctx.fillStyle = 'rgba(112, 148, 98, 0.56)';
  ctx.beginPath();
  ctx.arc(center.mx, center.my, 18.6 * scale, 0, Math.PI * 2);
  ctx.fill();
  // Sunrise Pier wooden deck
  const pierA = toMap(20.5, 0);
  const pierB = toMap(35.0, 0);
  ctx.strokeStyle = 'rgba(190, 152, 108, 0.85)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(pierA.mx, pierA.my);
  ctx.lineTo(pierB.mx, pierB.my);
  ctx.stroke();
  // Cobblestone path spokes
  ctx.strokeStyle = 'rgba(226, 214, 198, 0.55)';
  ctx.lineWidth = 3.5;
  [[0, 22], [POS.balloon[0], POS.balloon[2]], [POS.dance[0], POS.dance[2]], [POS.tea[0], POS.tea[2]], [POS.booth[0], POS.booth[2]], [POS.bonfire[0], POS.bonfire[2]], [POS.quiz[0], POS.quiz[2]], [POS.fireworks[0], POS.fireworks[2]]].forEach(([tx, tz]) => {
    const tp = toMap(tx, tz);
    ctx.beginPath();
    ctx.moveTo(center.mx, center.my);
    ctx.lineTo(tp.mx, tp.my);
    ctx.stroke();
  });
  // Central plaza circle
  ctx.fillStyle = 'rgba(228, 218, 204, 0.65)';
  ctx.beginPath();
  ctx.arc(center.mx, center.my, 7.2 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(72, 130, 168, 0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const b = currentBeat();
  for (const lm of LANDMARKS) {
    const p = toMap(lm.x, lm.z);
    if (Math.hypot(p.mx - 80, p.my - 80) > 74) continue;
    const isTarget = b.target && Math.hypot(lm.x - b.target[0], lm.z - b.target[2]) < 4;
    ctx.fillStyle = isTarget ? '#fae3a2' : 'rgba(255,255,255,0.78)';
    ctx.beginPath();
    ctx.arc(p.mx, p.my, isTarget ? 5.5 : 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.save();
  ctx.translate(80, 80);
  ctx.rotate(-(couple.leader.rotation.y - couple.camYaw) + Math.PI);
  ctx.fillStyle = '#e04f63';
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(7, 8);
  ctx.lineTo(0, 4);
  ctx.lineTo(-7, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

const stateApi = {
  get cfg() { return cfg; },
  completed,
  starsCount,
  get midnightDone() { return midnightDone; },
  currentBeatId: () => currentBeat().id,
};

roleToggle.querySelectorAll('button').forEach((btn) => {
  btn.addEventListener('click', () => {
    roleToggle.querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', 'false'));
    btn.setAttribute('aria-checked', 'true');
    couple.setRole(btn.dataset.role);
  });
});

playBtn.addEventListener('click', () => {
  if (started) return;
  sfx.unlock();
  sfx.sparkle();
  started = true;
  gateEl.classList.add('fade-out');
  setTimeout(() => gateEl.classList.add('hidden'), 700);
  startIntro();
});

function startIntro() {
  introActive = true;
  introIdx = 0;
  introElapsed = 0;
  introOverlay.classList.remove('hidden');
  introTitle.textContent = INTRO_SHOTS[0].title;
  introTitle.classList.toggle('show', Boolean(INTRO_SHOTS[0].title));
}

function endIntro() {
  if (!introActive) return;
  introActive = false;
  introOverlay.classList.add('hidden');
  hud.classList.remove('hidden');
  couple.setLabelsVisible(true);
  couple.cameraOverride = null;
  updateHUD();
  say(beats[0].dialogue);
}
introOverlay.addEventListener('click', endIntro);

function interactWith(spot) {
  if (!spot) return;
  sfx.unlock();
  const id = spot.id;

  if (id === 'gate') {
    markDone('gate');
    sfx.sparkle();
    addLove(8);
    fx.spawnSparkBurst(POS.gate[0], 2.5, POS.gate[2], 0xffe296, 32);
    say(beats[1].dialogue);
    return;
  }
  if (id.startsWith('photo-')) {
    const idx = Number(id.split('-')[1]);
    sfx.sparkle();
    overlays.showPhoto(
      cfg.photos[idx], idx,
      () => {
        if (!completed.has(id)) { markDone(id); addLove(6); }
        if (laneCount() >= 3 && !completed.has('lane-said')) { completed.add('lane-said'); say(beats[2].dialogue); }
      },
      () => {
        addLove(8);
        sfx.sparkle();
        for (let i = 0; i < 4; i++) setTimeout(() => fx.spawnHeart(couple.leader.position.x + (Math.random() - 0.5) * 1.4, 2.2, couple.leader.position.z), i * 160);
      }
    );
    return;
  }
  if (id.startsWith('star-')) {
    const idx = Number(id.split('-')[1]);
    const stMesh = stations.animated.stars[idx];
    if (stMesh) { fx.spawnSparkBurst(stMesh.position.x, stMesh.position.y, stMesh.position.z, 0xffe26b, 38); stMesh.visible = false; }
    sfx.pickupStar();
    markDone(id);
    addLove(10);
    const left = 5 - starsCount();
    overlays.showMessage({
      title: `This star remembers`,
      body: cfg.starMemories[idx] || 'Another glowing memory we saved together.',
      emoji: '⭐',
      buttonText: left === 0 ? 'Put the stars back!' : `${left} left to find`,
      onClose: () => { if (left === 0) say(beats[3].dialogue); },
    });
    return;
  }
  if (id === 'clock') {
    if (!clockAwake) {
      if (starsCount() < 5) { say([{ who: 'B', text: `It needs its stars. ${5 - starsCount()} still out there somewhere.` }]); return; }
      clockAwake = true;
      markDone('clock');
      env.lightClockStars(5);
      sfx.fanfare();
      addLove(18);
      fx.launchFirework(-6, 18, -10, 'heart', 0xff8fab);
      fx.launchFirework(6, 19, -8, 'willow', 0xffd166);
      showQuote('Time only stands still until the right person walks in.');
      say(beats[4].dialogue);
      return;
    }
    if (!midnightDone) { triggerMidnight(); return; }
    fx.launchFirework((Math.random() - 0.5) * 14, 18, -10, 'heart', 0xff758f);
    return;
  }
  if (id === 'bonfire') {
    if (!completed.has('leave')) {
      overlays.showPrompt({
        title: `What stays behind in ${cfg.year - 1}?`,
        placeholder: 'Leave it here…',
        buttonText: 'Burn it 🔥',
        suggestions: cfg.leaveSuggestions,
        onSubmit: (txt) => {
          sfx.sparkle();
          fx.spawnSparkBurst(POS.bonfire[0], 1.1, POS.bonfire[2], 0xffa64d, 44);
          markDone('leave'); markDone('x-bonfire'); addLove(12);
          showQuote('You can’t hold hands with the future while your arms are full of the past.');
          say([{ who: 'B', text: `“${txt}” — gone.` }, { who: 'A', text: 'And we don’t need it back.' }, ...beats[5].dialogue]);
        },
      });
    } else {
      markDone('x-bonfire'); addLove(6); couple.lockedScene = true; couple.setEyesClosed(true);
      couple.cameraOverride = { pos: new THREE.Vector3(POS.bonfire[0] + 5.5, 3.2, POS.bonfire[2] + 5.8), look: new THREE.Vector3(POS.bonfire[0], 0.9, POS.bonfire[2]) };
      showQuote('Home was never a place. It was always this.', 4500);
      say([{ who: 'B', text: 'Listen… the fire and the sea at the same time.' }, { who: 'A', text: 'And you. My three favourite sounds.' }]);
      setTimeout(() => { couple.lockedScene = false; couple.setEyesClosed(false); couple.cameraOverride = null; }, 5200);
    }
    return;
  }
  if (id === 'letter') {
    sfx.sparkle();
    overlays.showLetter({
      title: `Dear ${cfg.recipientName}`,
      body: cfg.letter,
      from: cfg.senderName,
      buttonText: 'Fold it back',
      onClose: () => { if (!completed.has('letter')) { markDone('letter'); addLove(15); say(beats[6].dialogue); } },
    });
    return;
  }
  if (id === 'wish') {
    overlays.showPrompt({
      title: `Our promise for ${cfg.year}`,
      placeholder: 'We will…',
      buttonText: 'Let it fly 🏮',
      suggestions: cfg.promiseSuggestions,
      onSubmit: (txt) => {
        sfx.fanfare();
        fx.releasePromiseLantern(POS.lanterns[0], POS.lanterns[2], txt);
        markDone('wish'); addLove(15);
        showQuote('A promise is only a wish that two people hold together.');
        say([{ who: 'B', text: 'There it goes. Now you have to keep it.' }, { who: 'A', text: 'With you? That’s the easiest promise ever.' }, ...(clockAwake && !midnightDone ? beats[7].dialogue : [])]);
      },
    });
    return;
  }
  if (id === 'balloon') {
    if (activeRide) return;
    markDone('x-balloon'); addLove(14); couple.lockedScene = true;
    couple.setLabelsVisible(false);
    couple.setSeated(true);
    const savedA = couple.charA.position.clone();
    const savedB = couple.charB.position.clone();
    activeRide = {
      kind: 'balloon',
      t: 0,
      phase: 'ascent',
      h: 0,
      fwCooldown: 2.8,
      savedA,
      savedB,
    };
    scenePill.textContent = 'Get off';
    scenePill.classList.remove('hidden');
    scenePill.onclick = () => {
      if (activeRide && activeRide.kind === 'balloon' && activeRide.phase !== 'descent') {
        activeRide.phase = 'descent';
        activeRide.descStartH = activeRide.h;
        activeRide.descT = 0;
        scenePill.classList.add('hidden');
      }
    };
    // Snap cleanly to the frontal basket shot matching frame_09!
    couple.cameraOverride = {
      pos: new THREE.Vector3(POS.balloon[0], 3.1, POS.balloon[2] + 8.6),
      look: new THREE.Vector3(POS.balloon[0], 2.5, POS.balloon[2]),
      snap: true,
      fov: 48,
    };
    say([{ who: 'B', text: 'We’re flying! Don’t let go of my hand.' }, { who: 'A', text: 'I wasn’t planning to. Ever.' }]);
    showQuote(`May ${cfg.year} lift you exactly like this, holding on together.`, 6500);
    return;
  }
  if (id === 'boat') {
    if (activeRide) return;
    markDone('x-boat'); addLove(12); couple.lockedScene = true;
    couple.setLabelsVisible(false);
    couple.setSeated(true);
    const boat = stations.animated.boat;
    const savedA = couple.charA.position.clone();
    const savedB = couple.charB.position.clone();
    activeRide = {
      kind: 'boat',
      t: 0,
      phase: 'sail',
      fwCooldown: 3.0,
      homePos: boat.position.clone(),
      homeYaw: boat.rotation.y,
      savedA,
      savedB,
    };
    scenePill.textContent = 'Get off';
    scenePill.classList.remove('hidden');
    scenePill.onclick = () => {
      if (activeRide && activeRide.kind === 'boat' && activeRide.phase === 'sail') {
        activeRide.phase = 'return';
        activeRide.retT = 0;
        activeRide.retPos = boat.position.clone();
        activeRide.retYaw = boat.rotation.y;
        scenePill.classList.add('hidden');
      }
    };
    say([{ who: 'B', text: 'It’s so quiet out here…' }, { who: 'A', text: 'Just you, me, and the last hours of the year.' }]);
    showQuote('Some people are the sea and the harbour at the same time.', 6200);
    return;
  }
  if (id === 'dance' || id === 'circles') {
    const isCircles = id === 'circles';
    markDone(isCircles ? 'x-circles' : 'x-dance');
    addLove(10);
    couple.dancing = true;
    couple.setEyesClosed(isCircles);
    if (isCircles) {
      couple.lockedScene = true;
      couple.setLabelsVisible(false);
      // Close intimate dance facing each other inside the pink light curtain on the plaza (exact midnight_1.jpg!)
      const cx = POS.circles[0] + 0.95, cz = POS.circles[2];
      couple.charA.position.set(cx - 0.34, 0.06, cz);
      couple.charB.position.set(cx + 0.34, 0.06, cz);
      couple.charA.rotation.y = Math.PI / 2;
      couple.charB.rotation.y = -Math.PI / 2;
      couple.cameraOverride = { pos: new THREE.Vector3(cx + 0.15, 1.55, cz + 3.45), look: new THREE.Vector3(cx, 0.92, cz), fov: 44 };
    }
    scenePill.textContent = 'Stop dancing';
    scenePill.classList.remove('hidden');
    const stop = () => { couple.dancing = false; couple.setEyesClosed(false); couple.setLabelsVisible(true); couple.lockedScene = false; couple.cameraOverride = null; scenePill.classList.add('hidden'); };
    scenePill.onclick = stop;
    sfx.fanfare();
    showQuote(isCircles ? 'Two lights, until you stood next to me. Now I can’t tell which one is mine.' : 'Dance with the one who makes you forget who’s watching.', 6000);
    setTimeout(stop, 6500);
    return;
  }
  if (id === 'tea') {
    markDone('x-chai'); addLove(8); sfx.clink();
    showQuote('Some conversations need nothing but two small glasses of chai.', 4800);
    say([{ who: 'A', text: 'Two hot kulhad chai, extra adrak.' }, { who: 'B', text: 'How do you always know exactly what I need?' }]);
    return;
  }
  if (id === 'booth') {
    markDone('x-booth'); couple.lockedScene = true;
    couple.setLabelsVisible(false);
    if (stations.animated.boothTripod) stations.animated.boothTripod.visible = false;
    const savedA = couple.charA.position.clone();
    const savedB = couple.charB.position.clone();
    // Seat both close together on the white-and-teal bench in front of 2027 (calibrated for CHAR_SCALE = 0.66!)
    couple.setSeated(true, true);
    couple.charA.position.set(POS.booth[0] - 0.44, 0.48, POS.booth[2] + 0.14);
    couple.charB.position.set(POS.booth[0] + 0.44, 0.48, POS.booth[2] + 0.14);
    couple.charA.rotation.y = 0;
    couple.charB.rotation.y = 0;
    const boothCamPos = new THREE.Vector3(POS.booth[0], 1.72, POS.booth[2] + 3.65);
    const boothCamLook = new THREE.Vector3(POS.booth[0], 1.56, POS.booth[2] - 0.45);
    couple.cameraOverride = { pos: boothCamPos, look: boothCamLook };
    say([{ who: 'A', text: 'Three… two… one…' }]);
    setTimeout(() => sfx.chimeTick(), 300);
    setTimeout(() => sfx.chimeTick(), 900);
    setTimeout(() => {
      // Ensure exact centered booth frame right before capture (even on slow software renderers)
      camera.position.copy(boothCamPos);
      camera.lookAt(boothCamLook);
      composer.render();
      sfx.shutter();
      overlays.showPhotoBoothSnapshot(cfg, canvas, () => {
        couple.setSeated(false);
        couple.setLabelsVisible(true);
        if (stations.animated.boothTripod) stations.animated.boothTripod.visible = true;
        couple.charA.position.copy(savedA);
        couple.charB.position.copy(savedB);
        couple.cameraOverride = null;
        couple.lockedScene = false;
        addLove(12);
      });
    }, 1500);
    return;
  }
  if (id === 'fireworks') {
    fireworkCount++; markDone('x-firework'); addLove(fireworkCount % 5 === 0 ? 14 : 6);
    const kinds = ['heart', 'willow', 'ring', 'peony'];
    const burstCount = fireworkCount % 5 === 0 ? 4 : 1;
    for (let i = 0; i < burstCount; i++) setTimeout(() => fx.launchFirework((Math.random() - 0.5) * 20, 15 + Math.random() * 8, -6 - Math.random() * 14, kinds[(fireworkCount + i) % kinds.length]), i * 320);
    if (fireworkCount === 1) say([{ who: 'A', text: 'Stand back… here it goes!' }]);
    if (fireworkCount === 5) showQuote('Even fireworks look at the sky and wish they could stay as long as we do.');
    return;
  }
  if (id === 'quiz') {
    couple.lockedScene = true;
    couple.setLabelsVisible(false);
    const savedA = couple.charA.position.clone();
    const savedB = couple.charB.position.clone();
    // Place characters squarely onto the blue (A) and pink (B) circular discs under "You or me?" (calibrated for CHAR_SCALE = 0.66!)
    couple.charA.position.set(POS.quiz[0] - 1.05, 0.32, POS.quiz[2]);
    couple.charB.position.set(POS.quiz[0] + 1.05, 0.32, POS.quiz[2]);
    couple.charA.rotation.y = 0;
    couple.charB.rotation.y = 0;
    couple.cameraOverride = { pos: new THREE.Vector3(POS.quiz[0], 1.85, POS.quiz[2] + 5.15), look: new THREE.Vector3(POS.quiz[0], 1.38, POS.quiz[2] - 0.3) };
    const cleanup = () => { couple.setLabelsVisible(true); couple.charA.position.copy(savedA); couple.charB.position.copy(savedB); couple.cameraOverride = null; couple.lockedScene = false; };
    overlays.showQuiz(cfg, () => { cleanup(); markDone('x-quiz'); addLove(14); sfx.fanfare(); showQuote('Every answer leads right back to us. 💖'); }, cleanup);
    return;
  }
  if (id === 'pop') {
    overlays.showBalloonGame(
      cfg,
      () => { sfx.pop(); fx.spawnSparkBurst(POS.pop[0], 2.2, POS.pop[2], 0xff9ec2, 16); },
      () => { markDone('x-pop'); addLove(12); sfx.sparkle(); showQuote('May every single wish we popped come true this year.'); }
    );
    return;
  }
  if (id === 'sky') {
    overlays.showPrompt({
      title: 'Write in the night sky',
      placeholder: `${cfg.senderName} ♥ ${cfg.recipientName}`,
      buttonText: 'Light it up ✨',
      suggestions: [`${cfg.senderName} ♥ ${cfg.recipientName}`, `Happy ${cfg.year}!`, 'Forever Us', 'I Love You'],
      maxLength: 26,
      onSubmit: (txt) => {
        sfx.fanfare(); fx.writeInSky(txt);
        fx.launchFirework(-8, 22, -16, 'heart', 0xff8fab);
        fx.launchFirework(8, 22, -16, 'willow', 0xffd166);
        markDone('x-sky'); addLove(12);
        showQuote('Some people write in diaries. You get the whole sky.');
      },
    });
    return;
  }
  if (id === 'sunrise') {
    if (!midnightDone) { showQuote('Somewhere between the old year and the new one, there was us.', 4600); return; }
    dawnActive = true; markDone('dawn'); addLove(20); couple.lockedScene = true;
    couple.setLabelsVisible(false);
    // Seated closely leaning gently toward each other watching the giant sunrise sun (calibrated for CHAR_SCALE = 0.66!)
    couple.setSeated(true, true);
    couple.charA.position.set(POS.sunriseBench[0] + 0.06, 0.875, -0.34);
    couple.charB.position.set(POS.sunriseBench[0] + 0.06, 0.875, 0.34);
    couple.charA.rotation.y = Math.PI / 2;
    couple.charB.rotation.y = Math.PI / 2;
    couple.cameraOverride = { pos: new THREE.Vector3(POS.sunriseBench[0] - 4.2, 2.25, 0), look: new THREE.Vector3(90, 4.6, 0) };
    scenePill.textContent = 'Stand up';
    scenePill.classList.remove('hidden');
    scenePill.onclick = () => { couple.setSeated(false); couple.setLabelsVisible(true); couple.lockedScene = false; couple.cameraOverride = null; scenePill.classList.add('hidden'); };
    say([{ who: 'B', text: 'Is that… the sun?' }, { who: 'A', text: `The very first one of ${cfg.year}. It’s ours.` }]);
    showQuote('A new year is only a new year. You are what makes it worth waking up for.', 7500);
  }
}

function triggerMidnight() {
  if (midnightRunning || midnightDone) return;
  midnightRunning = true; couple.lockedScene = true;
  couple.setLabelsVisible(false);
  couple.charA.position.set(-0.42, 0, 4.6);
  couple.charB.position.set(0.42, 0, 4.6);
  couple.charA.rotation.y = Math.PI;
  couple.charB.rotation.y = Math.PI;
  couple.cameraOverride = { pos: new THREE.Vector3(0, 2.2, 16.2), look: new THREE.Vector3(0, 7.2, 0), fov: 56 };
  say([{ who: 'A', text: `Ten seconds, ${cfg.recipientName}. Whatever comes next, I want it with you.` }]);
  let count = 10;
  countdownEl.textContent = String(count);
  countdownEl.classList.remove('hidden');
  const timer = setInterval(() => {
    count--; sfx.chimeTick();
    if (count > 0) {
      countdownEl.textContent = String(count);
      const dropFrac = (10 - count) / 10;
      env.clockBall.position.y = 14.5 - dropFrac * 5.2;
      env.clockHandMin.rotation.z = -(dropFrac * Math.PI * 0.25);
    } else {
      clearInterval(timer); countdownEl.classList.add('hidden');
      midnightDone = true; midnightRunning = false; markDone('midnight');
      env.clockBall.visible = false;
      env.spawnPhotoHeart(cfg);
      fx.spawnHeartSparkleRing(0, env.photoHeartBaseY, 2.85);
      env.clockHandHour.rotation.z = 0; env.clockHandMin.rotation.z = 0;
      sfx.fanfare();
      fx.writeInSky(`${cfg.senderName} ♡ ${cfg.recipientName}`, { y: 13.4, z: 2.85, scale: 0.0155, dotSize: 0.16 });
      addLove(25);
      say([{ who: 'B', text: 'Happy New Year!' }, { who: 'A', text: 'Happy New Year, my love.' }]);
      for (let i = 0; i < 12; i++) setTimeout(() => fx.launchFirework((Math.random() - 0.5) * 26, 14 + Math.random() * 10, -8 - Math.random() * 14, ['heart', 'willow', 'ring', 'heart'][i % 4], i % 2 === 0 ? 0xff8fab : 0xffe4b8), i * 480);
      setTimeout(() => {
        couple.setLabelsVisible(true); couple.cameraOverride = null; couple.lockedScene = false;
        overlays.showLetter({ title: `Happy New Year, ${cfg.recipientName}`, body: cfg.finalMessage, buttonText: 'Go watch the sunrise 🌅' });
      }, 6500);
    }
  }, 850);
}

actionPrompt.addEventListener('click', () => interactWith(nearestHotspot));
document.getElementById('btn-snap').addEventListener('click', () => { sfx.shutter(); overlays.showPhotoBoothSnapshot(cfg, canvas); });
document.getElementById('btn-love').addEventListener('click', () => { sfx.sparkle(); addLove(5); });
btnSparkler.addEventListener('click', () => {
  sfx.unlock(); couple.sparklersOn = !couple.sparklersOn; btnSparkler.classList.toggle('active', couple.sparklersOn);
  btnSparkler.setAttribute('aria-pressed', String(couple.sparklersOn));
  if (couple.sparklersOn) { sfx.sparkle(); showQuote('Write our names in the air, quick, before it burns out.', 3600); }
});
btnCarry.addEventListener('click', () => {
  sfx.unlock(); couple.carrying = !couple.carrying; btnCarry.classList.toggle('active', couple.carrying);
  btnCarry.setAttribute('aria-pressed', String(couple.carrying));
  if (couple.carrying) { markDone('x-carry'); addLove(6); showQuote('I’d carry you through every year they give us.', 4200); }
});
btnAudio.addEventListener('click', () => {
  sfx.unlock();
  const muted = sfx.toggleMute();
  btnAudio.setAttribute('aria-pressed', String(muted));
  btnAudio.querySelector('.ico').innerHTML = muted
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
});
document.getElementById('btn-quests').addEventListener('click', () => overlays.showQuests(completed));

const openMap = () => {
  if (activeRide) return;
  const b = currentBeat();
  overlays.showMap(couple.leader.position, b.target, (x, z) => {
    const zOff = x === 0 && z === 0 ? 4.4 : x > 20 && Math.abs(z) < 2 ? 0 : 2.15;
    const safe = couple.clampToIsland(x, z + zOff);
    couple.leader.position.set(safe.x, safe.x > 21.3 ? 0.42 : 0, safe.z);
    couple.partner.position.set(safe.x + 0.74, safe.x > 21.3 ? 0.42 : 0, safe.z);
    couple.leader.rotation.y = Math.PI;
    couple.partner.rotation.y = Math.PI;
    couple.clickTarget = null;
  });
};
document.getElementById('minimap-btn').addEventListener('click', openMap);

const openCustomizer = () => {
  overlays.showCustomizer(cfg, {
    onSave: (newCfg) => {
      cfg = newCfg; saveConfig(cfg); stations.refreshPhotos(cfg); env.rebuildMosaic(cfg); env.setYearSign(cfg.year);
      if (midnightDone) env.spawnPhotoHeart(cfg);
      syncIdentityText(); sfx.sparkle();
    },
    onReset: () => {
      cfg = resetConfig(); stations.refreshPhotos(cfg); env.rebuildMosaic(cfg); env.setYearSign(cfg.year); syncIdentityText();
    },
  });
};
document.getElementById('btn-customize').addEventListener('click', openCustomizer);
document.getElementById('gate-customize-btn').addEventListener('click', openCustomizer);

window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape' && overlays.isOpen()) { overlays.close(); return; }
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  couple.keys.add(e.code);
  if (!started || introActive || overlays.isOpen()) return;
  if (e.code === 'KeyE' || e.code === 'Space') interactWith(nearestHotspot);
  if (e.code === 'KeyF') btnSparkler.click();
  if (e.code === 'KeyC') btnCarry.click();
  if (e.code === 'KeyM') openMap();
});
window.addEventListener('keyup', (e) => couple.keys.delete(e.code));

let dragging = false, dragMoved = false, lastX = 0, lastY = 0;
const raycaster = new THREE.Raycaster();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
canvas.addEventListener('pointerdown', (e) => { if (!started || introActive) return; dragging = true; dragMoved = false; lastX = e.clientX; lastY = e.clientY; });
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  if (Math.hypot(dx, dy) > 4) dragMoved = true;
  lastX = e.clientX; lastY = e.clientY;
  couple.camYaw -= dx * 0.0065;
  couple.camPitch = Math.max(0.18, Math.min(0.95, couple.camPitch + dy * 0.0045));
});
window.addEventListener('pointerup', (e) => {
  if (!dragging) return;
  dragging = false;
  if (!dragMoved && started && !introActive && !overlays.isOpen() && !couple.lockedScene) {
    const rect = canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(groundPlane, hit)) {
      const clamped = couple.clampToIsland(hit.x, hit.z);
      couple.clickTarget = clamped;
      fx.spawnSparkBurst(clamped.x, 0.15, clamped.z, 0xffe49e, 5);
    }
  }
});
canvas.addEventListener('wheel', (e) => { couple.camDist = Math.max(4.0, Math.min(18, couple.camDist + e.deltaY * 0.008)); }, { passive: true });

const jZone = document.getElementById('joystick-zone'), jKnob = document.getElementById('joystick-knob');
let jActive = false;
jZone.addEventListener('pointerdown', (e) => { jActive = true; e.stopPropagation(); });
window.addEventListener('pointermove', (e) => {
  if (!jActive) return;
  const rect = jZone.getBoundingClientRect();
  let dx = e.clientX - (rect.left + rect.width / 2), dy = e.clientY - (rect.top + rect.height / 2);
  const max = 38, d = Math.hypot(dx, dy);
  if (d > max) { dx = (dx / d) * max; dy = (dy / d) * max; }
  jKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  couple.joystick.x = dx / max; couple.joystick.y = dy / max;
});
window.addEventListener('pointerup', () => { if (!jActive) return; jActive = false; jKnob.style.transform = 'translate(0px, 0px)'; couple.joystick.x = 0; couple.joystick.y = 0; });

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
let ambientFwTimer = 4.2;

// Reactive prefers-reduced-motion preference (ui-ux-pro-max Three.js #49!)
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let reducedMotion = reducedMotionQuery.matches;
reducedMotionQuery.addEventListener('change', (e) => { reducedMotion = e.matches; });

function animate() {
  const dt = Math.min(0.05, clock.getDelta());
  const elapsed = clock.elapsedTime;

  // GLSL Ocean waves, twinkling stars, swaying palms & parked ride idle motion!
  env.waterMat.uniforms.uTime.value = reducedMotion ? 0 : elapsed;
  env.palmCrowns.forEach((c, i) => { c.rotation.z = reducedMotion ? 0 : Math.sin(elapsed * 1.1 + i) * 0.032; });
  if (!reducedMotion) {
    env.stars.rotation.y += dt * 0.004;
    env.stars.material.opacity = 0.78 + Math.sin(elapsed * 1.6) * 0.14;
  }
  if (clockAwake && !midnightDone) env.clockHandMin.rotation.z = -elapsed * 0.08;
  if (env.photoHeartGroup) env.photoHeartGroup.position.y = env.photoHeartBaseY + (reducedMotion ? 0 : Math.sin(elapsed * 1.3) * 0.16);

  // Smooth display-synced Hot-Air Balloon & Little Boat Rides (with Get off pill!)
  if (activeRide && activeRide.kind === 'balloon') {
    const r = activeRide;
    r.t += dt;
    if (r.phase === 'ascent') {
      const p = Math.min(1, r.t / 3.2);
      const ease = 1 - Math.pow(1 - p, 3);
      r.h = ease * 14.5;
      if (p >= 1) r.phase = 'cruise';
    } else if (r.phase === 'cruise') {
      r.h = 14.5 + (reducedMotion ? 0 : Math.sin((r.t - 3.2) * 0.9) * 0.42);
      r.fwCooldown -= dt;
      if (r.fwCooldown <= 0) {
        r.fwCooldown = 4.2;
        fx.launchFirework(POS.balloon[0] - 8 + Math.random() * 4, 21, -18, 'heart', 0xff85a1);
        fx.launchFirework(POS.balloon[0] + 8 - Math.random() * 3, 20, -16, 'willow', 0xffd166);
      }
    } else if (r.phase === 'descent') {
      r.descT += dt;
      const p = Math.min(1, r.descT / 2.2);
      const ease = p * p * (3 - 2 * p);
      r.h = r.descStartH * (1 - ease);
      if (p >= 1) {
        stations.animated.balloon.position.y = 0.12;
        couple.setSeated(false);
        couple.setLabelsVisible(true);
        couple.charA.position.copy(r.savedA);
        couple.charB.position.copy(r.savedB);
        couple.cameraOverride = null;
        couple.lockedScene = false;
        activeRide = null;
      }
    }
    if (activeRide && activeRide.kind === 'balloon') {
      const h = r.h;
      stations.animated.balloon.position.y = h + 0.12;
      stations.animated.balloon.rotation.y = reducedMotion ? 0 : Math.sin(elapsed * 0.45) * 0.05;
      // Seated on the inner tan bench inside the hollow wicker basket (balloon_1/2.jpg!)
      couple.charA.position.set(POS.balloon[0] - 0.34, h + 0.46, POS.balloon[2] - 0.1);
      couple.charB.position.set(POS.balloon[0] + 0.34, h + 0.46, POS.balloon[2] - 0.1);
      if (r.phase === 'cruise' && r.t > 5.2) {
        // Panoramic elevated view behind the basket looking down across the entire glowing Clocktower island (exact balloon_2.jpg!)
        couple.charA.rotation.y = Math.PI * 0.52;
        couple.charB.rotation.y = Math.PI * 0.52;
        couple.cameraOverride = {
          pos: new THREE.Vector3(POS.balloon[0] - 3.6, h + 2.8, POS.balloon[2] + 2.8),
          look: new THREE.Vector3(2.0, 2.2, 0.0),
          lerp: 1.4,
          fov: 50,
        };
      } else {
        couple.charA.rotation.y = 0; couple.charB.rotation.y = 0;
        couple.cameraOverride = {
          pos: new THREE.Vector3(POS.balloon[0], h + 2.95, POS.balloon[2] + 8.4),
          look: new THREE.Vector3(POS.balloon[0], h + 2.35, POS.balloon[2]),
          lerp: 6.0,
          fov: 48,
        };
      }
    }
  } else if (activeRide && activeRide.kind === 'boat') {
    const r = activeRide;
    const boat = stations.animated.boat;
    r.t += dt;
    let bx = r.homePos.x, bz = r.homePos.z, yaw = r.homeYaw;
    if (r.phase === 'sail') {
      const u = r.t * 0.24;
      const sx = r.homePos.x + Math.sin(u) * 8.5 + (1 - Math.cos(u * 0.5)) * 4.5;
      const sz = r.homePos.z + (1 - Math.cos(u)) * 6.5;
      const dx = sx - boat.position.x, dz = sz - boat.position.z;
      bx = sx; bz = sz;
      if (Math.hypot(dx, dz) > 0.002) yaw = Math.atan2(dx, dz);
      r.fwCooldown -= dt;
      if (r.fwCooldown <= 0) {
        r.fwCooldown = 4.6;
        fx.launchFirework(bx + 4, 15, bz - 12, 'willow', 0xffe094);
        fx.spawnHeart(bx - 0.5, 2.3, bz - 0.2);
        fx.spawnHeart(bx + 0.5, 2.5, bz + 0.2);
      }
    } else if (r.phase === 'return') {
      r.retT += dt;
      const p = Math.min(1, r.retT / 2.2);
      const ease = p * p * (3 - 2 * p);
      bx = THREE.MathUtils.lerp(r.retPos.x, r.homePos.x, ease);
      bz = THREE.MathUtils.lerp(r.retPos.z, r.homePos.z, ease);
      const dYaw = Math.atan2(r.homePos.x - r.retPos.x, r.homePos.z - r.retPos.z);
      yaw = p < 0.8 ? dYaw : THREE.MathUtils.lerp(dYaw, r.homeYaw, (p - 0.8) / 0.2);
      if (p >= 1) {
        boat.position.copy(r.homePos);
        boat.rotation.set(0, r.homeYaw, 0);
        couple.setSeated(false);
        couple.setLabelsVisible(true);
        // Cleanly separate leader & partner beside each other on the dock (zero overlap!)
        couple.charA.position.set(r.savedA.x - 0.38, r.savedA.y, r.savedA.z);
        couple.charB.position.set(r.savedA.x + 0.38, r.savedA.y, r.savedA.z);
        couple.cameraOverride = null;
        couple.lockedScene = false;
        activeRide = null;
      }
    }
    if (activeRide && activeRide.kind === 'boat') {
      const rock = reducedMotion ? 0 : Math.sin(elapsed * 2.1) * 0.036;
      const bob = reducedMotion ? 0 : Math.sin(elapsed * 1.6) * 0.048;
      boat.position.set(bx, -0.04 + bob, bz);
      boat.rotation.set(rock * 0.6, yaw, rock);
      // Place seated couple squarely on the inner rear wooden cross bench (localZ = -0.58)
      const rx = Math.cos(yaw), rz = -Math.sin(yaw);
      const fxDir = Math.sin(yaw), fzDir = Math.cos(yaw);
      const seatX = bx - fxDir * 0.56;
      const seatZ = bz - fzDir * 0.56;
      couple.charA.position.set(seatX - rx * 0.34, 0.27 + bob, seatZ - rz * 0.34);
      couple.charB.position.set(seatX + rx * 0.34, 0.27 + bob, seatZ + rz * 0.34);
      couple.charA.rotation.y = yaw;
      couple.charB.rotation.y = yaw;
      // Blend smoothly between rear 3/4 view (boat_1.jpg) & romantic side profile with hearts (boat_2.jpg)!
      const sideBlend = r.phase === 'sail' && r.t > 5.0 ? 0.5 + 0.5 * Math.sin((r.t - 5.0) * 0.45) : 0;
      const camBack = THREE.MathUtils.lerp(5.2, 0.6, sideBlend);
      const camSide = THREE.MathUtils.lerp(1.4, 5.4, sideBlend);
      const camY = THREE.MathUtils.lerp(2.75, 1.95, sideBlend);
      couple.cameraOverride = {
        pos: new THREE.Vector3(bx - fxDir * camBack + rx * camSide, camY, bz - fzDir * camBack + rz * camSide),
        look: new THREE.Vector3(bx + fxDir * THREE.MathUtils.lerp(2.4, 0.1, sideBlend), 0.95, bz + fzDir * THREE.MathUtils.lerp(2.4, 0.1, sideBlend)),
        lerp: 2.6,
      };
    }
  } else {
    // Gentle parked idle bobbing for balloon & moored boat
    if (!reducedMotion) {
      stations.animated.balloon.position.y = 0.12 + Math.sin(elapsed * 1.05) * 0.07;
      stations.animated.boat.position.y = -0.04 + Math.sin(elapsed * 1.6) * 0.04;
      stations.animated.boat.rotation.z = Math.sin(elapsed * 1.3) * 0.032;
    }
  }

  stations.animated.stars.forEach((s, i) => { if (s.visible) { s.rotation.y += dt * 1.6; s.position.y = 0.95 + Math.sin(elapsed * 2.5 + i) * 0.16; } });
  stations.animated.discoBall.rotation.y += dt * 0.9;
  stations.animated.danceTiles.forEach((m, i) => { m.emissiveIntensity = 0.3 + 0.4 * Math.abs(Math.sin(elapsed * 3.0 + i * 0.7)); });
  stations.animated.flameGroup.scale.y = 0.88 + Math.sin(elapsed * 14) * 0.16;
  stations.animated.flameLight.intensity = 2.4 + Math.sin(elapsed * 11) * 0.5;
  stations.animated.popBalloons.forEach((b, i) => { b.position.y = Math.sin(elapsed * 2 + i) * 0.08; });
  stations.animated.letterEnvelope.position.y = 0.96 + Math.sin(elapsed * 2.2) * 0.05;
  stations.animated.beamA.material.uniforms.uOpacity.value = 0.28 + Math.sin(elapsed * 2.2) * 0.08;
  stations.animated.beamB.material.uniforms.uOpacity.value = 0.28 + Math.cos(elapsed * 2.2) * 0.08;

  ambientFwTimer -= dt;
  if (ambientFwTimer <= 0 && !dawnActive) {
    ambientFwTimer = 5.2 + Math.random() * 4.8;
    fx.launchFirework((Math.random() - 0.5) * 44, 18 + Math.random() * 10, -24 - Math.random() * 18, 'peony', null, true);
  }

  // Dreamy peach-lavender sunrise transition (matching step_535!)
  if (dawnActive && dawnProgress < 1) {
    dawnProgress = Math.min(1, dawnProgress + dt * 0.14);
    env.skyMat.uniforms.uTop.value.lerp(new THREE.Color('#c8c2d6'), dt * 0.35);
    env.skyMat.uniforms.uMid.value.lerp(new THREE.Color('#e8d2cd'), dt * 0.35);
    env.skyMat.uniforms.uHorizon.value.lerp(new THREE.Color('#f7e8d8'), dt * 0.35);
    env.waterMat.uniforms.uDeep.value.lerp(new THREE.Color('#8ea8cb'), dt * 0.32);
    env.waterMat.uniforms.uShallow.value.lerp(new THREE.Color('#d2c0cc'), dt * 0.32);
    env.waterMat.uniforms.uLightDir.value.lerp(new THREE.Vector3(1.0, 0.25, 0.0).normalize(), dt * 0.32);
    env.sun.position.y = -16 + dawnProgress * 30;
    env.ambientLight.intensity = 1.15 + dawnProgress * 0.6;
    scene.fog.color.lerp(new THREE.Color('#e8dad6'), dt * 0.25);
  }

  fx.update(dt, elapsed);

  if (!started) {
    // Wide split hero framing matching frame_01: clear sky title above mosaic ball, full arch + couple above compact dock!
    const sway = reducedMotion ? 0 : Math.sin(elapsed * 0.14) * 1.6;
    if (camera.aspect < 0.9) {
      camera.position.set(sway * 0.4, 15.0, 59.0);
      camera.lookAt(0, 3.6, 0);
    } else {
      camera.position.set(sway, 14.2, 52.0);
      camera.lookAt(0, 6.4, 0);
    }
  } else if (introActive) {
    const shot = INTRO_SHOTS[introIdx];
    introElapsed += dt * 1000;
    const p = Math.min(1, introElapsed / shot.ms);
    const ease = p * p * (3 - 2 * p);
    camera.position.lerpVectors(new THREE.Vector3(...shot.pos), new THREE.Vector3(...shot.to), ease);
    camera.lookAt(...shot.look);
    if (introElapsed >= shot.ms) {
      introIdx++; introElapsed = 0;
      if (introIdx >= INTRO_SHOTS.length) endIntro();
      else { introTitle.textContent = INTRO_SHOTS[introIdx].title; introTitle.classList.toggle('show', Boolean(INTRO_SHOTS[introIdx].title)); }
    }
  } else {
    document.body.classList.toggle('scene-locked', couple.lockedScene);
    couple.update(dt, elapsed, fx);
    couple.updateCamera(camera, dt, allOccluders);
    drawMiniMap();

    const b = currentBeat();
    if (b.target) {
      const tx = b.target[0], tz = b.target[2];
      stations.animated.beaconRing.position.set(tx, tx > 21 ? 0.48 : 0.1, tz);
      stations.animated.beaconArrow.position.set(tx, 2.75 + Math.sin(elapsed * 3.5) * 0.18, tz);
      stations.animated.beaconArrow.rotation.y += dt * 1.4;
      const dist = Math.round(Math.hypot(tx - couple.leader.position.x, tz - couple.leader.position.z));
      if (dist > 3 && !b.allDone) { distVal.textContent = `${dist} m`; distPill.classList.remove('hidden'); }
      else distPill.classList.add('hidden');
    }

    let best = null, bestD = Infinity;
    for (const h of stations.hotspots) {
      if (h.enabled && !h.enabled(stateApi)) continue;
      const d = Math.hypot(couple.leader.position.x - h.pos[0], couple.leader.position.z - h.pos[2]);
      if (d <= h.radius && d < bestD) { best = h; bestD = d; }
    }
    nearestHotspot = best;
    if (best && !overlays.isOpen() && !couple.lockedScene) {
      actionIcon.innerHTML = ACTION_SVGS[best.icon] || ACTION_SVGS.spark;
      actionLabel.textContent = typeof best.label === 'function' ? best.label(stateApi) : best.label;
      actionPrompt.classList.remove('hidden');
    } else actionPrompt.classList.add('hidden');

    if (!couple.moving && !overlays.isOpen() && dialogueQueue.length === 0) {
      idleTimer += dt;
      if (idleTimer > 9) { idleTimer = -14; thoughtEl.textContent = `${cfg.recipientName}: “${b.thought}”`; thoughtEl.classList.remove('hidden'); setTimeout(() => thoughtEl.classList.add('hidden'), 4200); }
    } else idleTimer = 0;
  }

  composer.render();
}
// Use setAnimationLoop + pause when tab is hidden (ui-ux-pro-max Three.js #34!)
renderer.setAnimationLoop(animate);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) renderer.setAnimationLoop(null);
  else {
    clock.getDelta(); // avoid large delta jump after resume
    renderer.setAnimationLoop(animate);
  }
});
