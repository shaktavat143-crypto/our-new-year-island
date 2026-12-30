import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { coastRadius, OBSTACLES, POS } from './islandLayout.js';
import { createKnitTexture } from './textures.js';
import { sfx } from './audio.js';

export const CHAR_SCALE = 0.66;

function makeNameSprite(text) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 64);
  g.font = '800 32px Nunito, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineWidth = 7;
  g.strokeStyle = 'rgba(18, 22, 48, 0.88)';
  g.strokeText(text, 128, 34);
  g.fillStyle = '#f2f4f8';
  g.fillText(text, 128, 34);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: true })
  );
  sp.scale.set(1.22, 0.305, 1);
  sp.position.y = 1.6;
  return { sp, canvas: c, tex };
}

// Helper for smooth curved sculpted hair strand using TubeGeometry
function makeHairLock(points, radiusStart, radiusEnd, mat) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const geo = new THREE.TubeGeometry(curve, 14, radiusStart, 10, false);
  const pos = geo.attributes.position;
  // Taper tip gracefully!
  for (let i = 0; i < pos.count; i++) {
    const ring = Math.floor(i / 11);
    const t = ring / 14;
    const center = curve.getPoint(Math.min(1, t));
    const scale = THREE.MathUtils.lerp(1.0, radiusEnd / radiusStart, t * t);
    pos.setXYZ(
      i,
      center.x + (pos.getX(i) - center.x) * scale,
      center.y + (pos.getY(i) - center.y) * scale,
      center.z + (pos.getZ(i) - center.z) * scale
    );
  }
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  return mesh;
}

// Handcrafted 3D-sculpted matte vinyl-toy chibi character (ZERO flat warped face textures!)
export function createCoupleCharacter(look, isFemale = false, labelName = '') {
  const root = new THREE.Group();

  // Soft grounded contact shadow (scaled to match smaller adorable couple!)
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.46, 24),
    new THREE.MeshBasicMaterial({ color: 0x070a1e, transparent: true, opacity: 0.32, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.025;
  shadow.scale.setScalar(CHAR_SCALE);
  root.add(shadow);

  const body = new THREE.Group();
  body.scale.setScalar(CHAR_SCALE);
  root.add(body);

  const skinHex = isFemale ? '#f1ccb3' : '#e6b899';
  const skinMat = new THREE.MeshStandardMaterial({
    color: skinHex,
    roughness: 0.62,
    metalness: 0.02,
    emissive: new THREE.Color(skinHex),
    emissiveIntensity: 0.14,
  });
  const coatHex = look?.shirt || (isFemale ? '#d8bfa8' : '#2a6f6a');
  const coatMat = new THREE.MeshStandardMaterial({ color: coatHex, roughness: 0.84, metalness: 0.02 });
  const coatDarkMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(coatHex).multiplyScalar(0.76), roughness: 0.88 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: isFemale ? '#4f2737' : '#273b5e', roughness: 0.88 });
  const bootMat = new THREE.MeshStandardMaterial({ color: isFemale ? '#843647' : '#5b3524', roughness: 0.72 });
  const soleMat = new THREE.MeshStandardMaterial({ color: '#332018', roughness: 0.92 });
  const laceMat = new THREE.MeshStandardMaterial({ color: '#efe2ce', roughness: 0.85 });
  const hairColor = isFemale ? '#3d251b' : '#2a1f1a';
  const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.66, metalness: 0.04 });
  const scarfColor = isFemale ? '#d67892' : '#e8dac4';
  const scarfTex = createKnitTexture(scarfColor);
  const scarfMat = new THREE.MeshStandardMaterial({ map: scarfTex, roughness: 0.94 });

  // ===== Sculpted Legs + Cuffed Pants + Chunky Laced Boots =====
  const makeLeg = (xOff) => {
    const leg = new THREE.Group();
    leg.position.set(xOff, 0.56, 0);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.24, 10, 14), pantsMat);
    thigh.position.y = -0.18;
    thigh.castShadow = true;
    leg.add(thigh);

    // Rolled pants cuff ring
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.024, 8, 16), pantsMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.29;
    leg.add(cuff);

    // Boot shaft + rounded toe + chunky sole + tiny laces
    const bootUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.102, 0.112, 0.19, 14), bootMat);
    bootUpper.position.y = -0.37;
    const bootToe = new THREE.Mesh(new THREE.CapsuleGeometry(0.102, 0.125, 10, 14), bootMat);
    bootToe.rotation.x = Math.PI / 2;
    bootToe.position.set(0, -0.45, 0.075);
    const sole = new THREE.Mesh(new THREE.CapsuleGeometry(0.108, 0.145, 8, 14), soleMat);
    sole.rotation.x = Math.PI / 2;
    sole.scale.set(1.03, 0.44, 1.0);
    sole.position.set(0, -0.525, 0.075);
    const lace = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.018, 0.02), laceMat);
    lace.position.set(0, -0.36, 0.11);
    const lace2 = lace.clone();
    lace2.position.y = -0.4;
    bootUpper.castShadow = bootToe.castShadow = true;
    leg.add(bootUpper, bootToe, sole, lace, lace2);
    return leg;
  };
  const legL = makeLeg(-0.145);
  const legR = makeLeg(0.145);
  body.add(legL, legR);

  // ===== Sculpted Coat / Parka Torso (LatheGeometry silhouette + real details!) =====
  const profile = isFemale
    ? [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.41, 0.01),
      new THREE.Vector2(0.4, 0.12),
      new THREE.Vector2(0.35, 0.34),
      new THREE.Vector2(0.3, 0.56),
      new THREE.Vector2(0.26, 0.72),
      new THREE.Vector2(0.21, 0.79),
      new THREE.Vector2(0.0, 0.79),
    ]
    : [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.34, 0.01),
      new THREE.Vector2(0.36, 0.16),
      new THREE.Vector2(0.365, 0.44),
      new THREE.Vector2(0.33, 0.65),
      new THREE.Vector2(0.27, 0.76),
      new THREE.Vector2(0.21, 0.79),
      new THREE.Vector2(0.0, 0.79),
    ];
  const torso = new THREE.Mesh(new THREE.LatheGeometry(profile, 28), coatMat);
  torso.position.y = 0.44;
  torso.scale.set(1.0, 1.0, 0.84);
  torso.castShadow = true;
  torso.receiveShadow = true;
  body.add(torso);

  if (isFemale) {
    // Flared wool coat lapels, belt, buckle & dark-wood buttons
    const belt = new THREE.Mesh(
      new THREE.TorusGeometry(0.312, 0.036, 10, 28),
      coatDarkMat
    );
    belt.rotation.x = Math.PI / 2;
    belt.scale.set(1.02, 0.85, 1.0);
    belt.position.y = 0.82;
    const buckle = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.08, 0.04),
      new THREE.MeshStandardMaterial({ color: 0xc9a054, metalness: 0.6, roughness: 0.35 })
    );
    buckle.position.set(0, 0.82, 0.275);
    body.add(belt, buckle);

    const btnMat = new THREE.MeshStandardMaterial({ color: '#4c3024', roughness: 0.55 });
    for (const bx of [-0.085, 0.085]) {
      for (const by of [0.64, 0.92, 1.04]) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), btnMat);
        b.position.set(bx, by, 0.275);
        body.add(b);
      }
    }
    // Coat placket seam
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.64, 0.03), coatDarkMat);
    seam.position.set(0, 0.76, 0.285);
    body.add(seam);
  } else {
    // Forest-teal parka zipper placket, two side pockets, ribbed hem, & puffy hood resting on back!
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.04, 10, 28), coatDarkMat);
    hem.rotation.x = Math.PI / 2;
    hem.scale.set(1.0, 0.84, 1.0);
    hem.position.y = 0.48;
    const zip = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.64, 0.03), coatDarkMat);
    zip.position.set(0, 0.82, 0.295);
    const hoodBack = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.25, 10, 16), coatDarkMat);
    hoodBack.rotation.z = Math.PI / 2;
    hoodBack.position.set(0, 1.14, -0.2);
    hoodBack.scale.set(0.82, 1.0, 0.7);
    const pocketL = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.14, 0.07), coatDarkMat);
    pocketL.position.set(-0.18, 0.66, 0.26);
    pocketL.rotation.y = -0.35;
    const pocketR = pocketL.clone();
    pocketR.position.x = 0.18;
    pocketR.rotation.y = 0.35;
    body.add(hem, zip, hoodBack, pocketL, pocketR);
  }

  // ===== Plush Wrapped Knit Scarf with Fringed Tails =====
  const scarfCollar = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.092, 14, 28), scarfMat);
  scarfCollar.rotation.x = Math.PI / 2;
  scarfCollar.scale.set(1.06, 0.92, 1.0);
  scarfCollar.position.y = 1.2;
  scarfCollar.castShadow = true;
  body.add(scarfCollar);

  const scarfTail = (x, y, z, h, rz) => {
    const grp = new THREE.Group();
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.13, h, 0.06), scarfMat);
    grp.add(strip);
    // Tiny fringe tassels
    for (let i = -1; i <= 1; i++) {
      const f = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.01, 0.07, 6), scarfMat);
      f.position.set(i * 0.038, -h / 2 - 0.025, 0);
      grp.add(f);
    }
    grp.position.set(x, y, z);
    grp.rotation.set(-0.18, 0, rz);
    return grp;
  };
  const scarfTailA = scarfTail(isFemale ? -0.1 : 0.1, 1.0, 0.325, 0.32, isFemale ? 0.12 : -0.1);
  const scarfTailB = scarfTail(isFemale ? 0.05 : -0.04, 1.04, 0.305, 0.24, isFemale ? -0.1 : 0.08);
  body.add(scarfTailA, scarfTailB);

  // ===== Soft Arms with Ribbed Cuffs & Rounded Hands =====
  const makeArm = (xOff) => {
    const arm = new THREE.Group();
    arm.position.set(xOff, 1.08, 0);
    const limb = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.29, 10, 14), coatMat);
    limb.position.y = -0.2;
    limb.castShadow = true;
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.094, 0.024, 8, 16), coatDarkMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.35;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.086, 14, 12), skinMat);
    hand.position.y = -0.43;
    arm.add(limb, cuff, hand);
    return arm;
  };
  const armL = makeArm(-0.34);
  const armR = makeArm(0.34);
  body.add(armL, armR);

  // Sparkler held in right hand
  const sparkler = new THREE.Group();
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.48, 6), new THREE.MeshStandardMaterial({ color: 0xdddddd }));
  stick.position.set(0, 0.2, 0.12);
  stick.rotation.x = 0.72;
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff3b8 }));
  tip.position.set(0, 0.38, 0.28);
  sparkler.add(stick, tip);
  sparkler.position.set(0, -0.42, 0.06);
  sparkler.visible = false;
  armR.add(sparkler);

  // ===== TRUE 3D-SCULPTED EXPRESSIVE CHIBI HEAD (ZERO UV warping!) =====
  const head = new THREE.Group();
  head.position.set(0, 1.62, 0);
  head.scale.setScalar(1.07);

  // Slightly plump rounded vinyl-toy head shape
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.415, 32, 26), skinMat);
  skull.scale.set(1.04, 0.94, 0.98);
  skull.castShadow = true;
  head.add(skull);

  // Soft sculpted nose bump
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.044, 12, 10), skinMat);
  nose.position.set(0, -0.055, 0.4);
  nose.scale.set(1.0, 0.82, 0.85);
  head.add(nose);

  // Soft sculpted ears
  for (const ex of [-0.41, 0.41]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), skinMat);
    ear.position.set(ex, -0.045, -0.02);
    ear.scale.set(0.62, 0.96, 0.72);
    head.add(ear);
  }

  // 3D Glossy Eyes (open group + closed smiling arcs group!)
  const openEyes = new THREE.Group();
  const closedEyes = new THREE.Group();
  closedEyes.visible = false;
  const irisMat = new THREE.MeshStandardMaterial({ color: '#1b1412', roughness: 0.12, metalness: 0.1 });
  const glintMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const browMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.75 });
  const blushMat = new THREE.MeshBasicMaterial({ color: isFemale ? '#f28ca6' : '#ea8e92', transparent: true, opacity: 0.46 });

  for (const sx of [-1, 1]) {
    // Open eye orb
    const ex = sx * 0.145;
    const eye = new THREE.Mesh(new THREE.SphereGeometry(isFemale ? 0.068 : 0.062, 16, 14), irisMat);
    eye.position.set(ex, 0.0, 0.355);
    eye.scale.set(0.92, isFemale ? 1.15 : 1.05, 0.6);
    const glint1 = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), glintMat);
    glint1.position.set(ex - 0.018, 0.024, 0.392);
    const glint2 = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), glintMat);
    glint2.position.set(ex + 0.018, -0.02, 0.392);
    openEyes.add(eye, glint1, glint2);

    // Closed peaceful smiling eye arc (for Two Lights / sunrise / bonfire!)
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.014, 8, 16, Math.PI), browMat);
    arc.position.set(ex, -0.01, 0.365);
    arc.rotation.z = Math.PI;
    closedEyes.add(arc);

    // Eyebrow arc
    const brow = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.013, 6, 14, Math.PI * 0.75), browMat);
    brow.position.set(ex, 0.088, 0.355);
    brow.rotation.z = Math.PI * 0.125;
    head.add(brow);

    // Rosy cheek blush
    const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.062, 16), blushMat);
    cheek.position.set(sx * 0.225, -0.088, 0.34);
    cheek.rotation.y = sx * 0.52;
    head.add(cheek);
  }
  head.add(openEyes, closedEyes);

  // Delicate warm smile arc
  const mouth = new THREE.Mesh(
    new THREE.TorusGeometry(0.048, 0.011, 6, 14, Math.PI * 0.78),
    new THREE.MeshStandardMaterial({ color: '#7a4538', roughness: 0.7 })
  );
  mouth.position.set(0, -0.13, 0.375);
  mouth.rotation.z = Math.PI + Math.PI * 0.11;
  head.add(mouth);

  // ===== Sculpted Hair (Curved TubeGeometry locks — ZERO blocky sphere clusters!) =====
  // Smooth fitted back skull cap
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.435, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hairCap.position.set(0, 0.055, -0.055);
  hairCap.rotation.x = -0.28;
  hairCap.castShadow = true;
  head.add(hairCap);

  if (isFemale) {
    // Flowing wavy chocolate-brown hair locks cascading softly past shoulders!
    const waves = [
      // Back center & layered wavy ribbons
      [[0.0, 0.12, -0.34], [0.0, -0.18, -0.39], [0.02, -0.46, -0.34], [0.0, -0.7, -0.4]],
      [[-0.18, 0.1, -0.31], [-0.22, -0.18, -0.37], [-0.18, -0.46, -0.31], [-0.24, -0.68, -0.37]],
      [[0.18, 0.1, -0.31], [0.22, -0.18, -0.37], [0.18, -0.46, -0.31], [0.24, -0.68, -0.37]],
      [[-0.33, 0.08, -0.16], [-0.39, -0.18, -0.18], [-0.34, -0.44, -0.12], [-0.38, -0.62, -0.16]],
      [[0.33, 0.08, -0.16], [0.39, -0.18, -0.18], [0.34, -0.44, -0.12], [0.38, -0.62, -0.16]],
      // Soft cheek-framing side locks (framing cheeks, clear of eyes!)
      [[-0.36, 0.12, 0.1], [-0.38, -0.08, 0.16], [-0.32, -0.3, 0.18]],
      [[0.36, 0.12, 0.1], [0.38, -0.08, 0.16], [0.32, -0.3, 0.18]],
    ];
    waves.forEach((pts) => head.add(makeHairLock(pts, 0.12, 0.065, hairMat)));

    // Ribbed Plush Dusty-Rose Knit Pom-Pom Beanie!
    const beanieMat = new THREE.MeshStandardMaterial({ map: createKnitTexture('#cf6a8a'), roughness: 0.92 });
    const beanieDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.468, 28, 20, 0, Math.PI * 2, 0, Math.PI * 0.56),
      beanieMat
    );
    beanieDome.position.set(0, 0.135, -0.05);
    beanieDome.rotation.x = -0.2;
    beanieDome.castShadow = true;

    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.432, 0.105, 14, 32), beanieMat);
    cuff.rotation.x = Math.PI / 2 - 0.2;
    cuff.position.set(0, 0.13, -0.015);
    cuff.castShadow = true;

    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.165, 18, 16), beanieMat);
    pom.position.set(0, 0.62, -0.18);
    pom.castShadow = true;
    head.add(beanieDome, cuff, pom);
  } else {
    // Stylish sculpted swept wavy locks (cleanly above eyebrows — anime vinyl-toy feel!)
    const locks = [
      [[-0.08, 0.42, 0.0], [-0.14, 0.3, 0.28], [-0.22, 0.18, 0.34]],
      [[0.04, 0.44, 0.02], [0.06, 0.32, 0.3], [0.16, 0.19, 0.35]],
      [[0.18, 0.4, -0.02], [0.28, 0.28, 0.24], [0.34, 0.14, 0.26]],
      [[-0.22, 0.38, -0.04], [-0.32, 0.26, 0.2], [-0.36, 0.12, 0.22]],
      [[-0.04, 0.44, -0.08], [0.0, 0.32, -0.34], [0.0, 0.02, -0.38]],
      [[-0.2, 0.38, -0.14], [-0.24, 0.22, -0.34], [-0.2, 0.0, -0.34]],
      [[0.2, 0.38, -0.14], [0.24, 0.22, -0.34], [0.2, 0.0, -0.34]],
      [[-0.3, 0.32, -0.12], [-0.38, 0.12, -0.16], [-0.34, -0.1, -0.18]],
      [[0.3, 0.32, -0.12], [0.38, 0.12, -0.16], [0.34, -0.1, -0.18]],
    ];
    locks.forEach((pts) => head.add(makeHairLock(pts, 0.115, 0.05, hairMat)));
  }

  body.add(head);

  const label = makeNameSprite(labelName);
  label.sp.position.y = (isFemale ? 2.74 : 2.42) * CHAR_SCALE;
  root.add(label.sp);

  root.userData = {
    body, shadow, legL, legR, armL, armR, head, openEyes, closedEyes,
    scarfTailA, scarfTailB,
    sparkler, sparkTip: tip, shirtMat: coatMat, hairMat, skinMat, pantsMat, label,
    blinkTimer: 2.2 + Math.random() * 2.6,
    blinking: false,
    handBlend: 0,
  };
  return root;
}

export class CoupleController {
  constructor(scene, cfg) {
    this.scene = scene;
    this.role = 'A';
    this.charA = createCoupleCharacter(cfg.lookA, false, cfg.senderName);
    this.charB = createCoupleCharacter(cfg.lookB, true, cfg.recipientName);
    this.charA.position.set(POS.start[0] - 0.38, 0, POS.start[2]);
    this.charB.position.set(POS.start[0] + 0.38, 0, POS.start[2]);
    this.charA.rotation.y = Math.PI;
    this.charB.rotation.y = Math.PI;
    scene.add(this.charA, this.charB);

    this.keys = new Set();
    this.joystick = { x: 0, y: 0 };
    this.clickTarget = null;
    this.camYaw = 0;
    this.camPitch = 0.22;
    this.camDist = 5.9;
    this.lockedScene = false;
    this.dancing = false;
    this.eyesClosed = false;
    this.carrying = false;
    this.seated = false;
    this.leanAmount = 0;
    this.sparklersOn = false;
    this.stepTimer = 0;
    this.sparkTimer = 0;
    this.carryHeartTimer = 0;
    this.moving = false;
    this.partnerFollow = true;
    this.cameraOverride = null;

    this.mixers = { A: null, B: null };
    this.actions = { A: {}, B: {} };
    this.currentAnim = { A: null, B: null };
    this.usingGlb = { A: false, B: false };
    this.tryLoadGlb('A', './models/char-a.glb');
    this.tryLoadGlb('B', './models/char-b.glb');
  }

  tryLoadGlb(slot, url) {
    const loader = new GLTFLoader();
    loader.load(url, (gltf) => {
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      box.getSize(size);
      model.scale.setScalar(size.y > 0.001 ? (slot === 'A' ? 1.38 : 1.30) / size.y : CHAR_SCALE);
      box.setFromObject(model);
      const center = new THREE.Vector3();
      box.getCenter(center);
      model.position.x -= center.x;
      model.position.z -= center.z;
      model.position.y -= box.min.y;
      model.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      const charRoot = slot === 'A' ? this.charA : this.charB;
      charRoot.userData.body.visible = false;
      charRoot.add(model);
      this.usingGlb[slot] = true;
      if (gltf.animations?.length) {
        const mixer = new THREE.AnimationMixer(model);
        this.mixers[slot] = mixer;
        gltf.animations.forEach((clip) => {
          const n = clip.name.toLowerCase();
          if (n.includes('idle') || n.includes('stand')) this.actions[slot].idle = mixer.clipAction(clip);
          else if (n.includes('walk') || n.includes('run')) this.actions[slot].walk = mixer.clipAction(clip);
          else if (n.includes('dance')) this.actions[slot].dance = mixer.clipAction(clip);
        });
        if (!this.actions[slot].idle) this.actions[slot].idle = mixer.clipAction(gltf.animations[0]);
        if (!this.actions[slot].walk && gltf.animations.length > 1) this.actions[slot].walk = mixer.clipAction(gltf.animations[1]);
        this.playGlbAnim(slot, 'idle');
      }
    }, undefined, () => {});
  }

  playGlbAnim(slot, state) {
    if (!this.mixers[slot]) return;
    const next = this.actions[slot][state] || this.actions[slot].idle;
    if (!next || this.currentAnim[slot] === next) return;
    if (this.currentAnim[slot]) this.currentAnim[slot].fadeOut(0.22);
    next.reset().fadeIn(0.22).play();
    this.currentAnim[slot] = next;
  }

  get leader() { return this.role === 'A' ? this.charA : this.charB; }
  get partner() { return this.role === 'A' ? this.charB : this.charA; }
  setRole(role) { this.role = role; }

  setEyesClosed(closed) {
    this.eyesClosed = closed;
    [this.charA, this.charB].forEach((c) => {
      c.userData.openEyes.visible = !closed;
      c.userData.closedEyes.visible = closed;
    });
  }

  setLabelsVisible(visible) {
    this.charA.userData.label.sp.visible = visible;
    this.charB.userData.label.sp.visible = visible;
  }

  // Seated pose for Hot-Air Balloon, Little Boat, 2027 Photo Booth bench & Sunrise Pier bench!
  setSeated(seated, leanToward = false) {
    this.seated = seated;
    this.leanAmount = leanToward ? 0.14 : 0;
    [
      [this.charA, -1],
      [this.charB, 1],
    ].forEach(([ch, side]) => {
      const { body, shadow, legL, legR, armL, armR } = ch.userData;
      if (shadow) shadow.visible = !seated;
      if (seated) {
        body.position.y = -0.22;
        legL.rotation.x = -Math.PI * 0.48;
        legR.rotation.x = -Math.PI * 0.48;
        legL.rotation.z = 0;
        legR.rotation.z = 0;
        armL.rotation.x = -0.35;
        armR.rotation.x = -0.35;
        armL.rotation.z = 0;
        armR.rotation.z = 0;
        body.rotation.z = leanToward ? side * 0.13 : 0;
        body.rotation.x = 0;
      } else {
        body.position.y = 0;
        legL.rotation.x = 0;
        legR.rotation.x = 0;
        legL.rotation.z = 0;
        legR.rotation.z = 0;
        armL.rotation.x = 0;
        armR.rotation.x = 0;
        armL.rotation.z = 0;
        armR.rotation.z = 0;
        body.rotation.z = 0;
        body.rotation.x = 0;
      }
    });
  }

  applyIdentity(cfg) {
    const updateLabel = (char, txt) => {
      const { canvas, tex } = char.userData.label;
      const g = canvas.getContext('2d');
      g.clearRect(0, 0, 256, 64);
      g.font = '800 32px Nunito, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 7;
      g.strokeStyle = 'rgba(18, 22, 48, 0.88)';
      g.strokeText(txt, 128, 34);
      g.fillStyle = '#eceff5';
      g.fillText(txt, 128, 34);
      tex.needsUpdate = true;
    };
    updateLabel(this.charA, cfg.senderName);
    updateLabel(this.charB, cfg.recipientName);
    if (cfg.lookA?.shirt) this.charA.userData.shirtMat.color.set(cfg.lookA.shirt);
    if (cfg.lookB?.shirt) this.charB.userData.shirtMat.color.set(cfg.lookB.shirt);
  }

  clampToIsland(x, z) {
    if (x > 19.5 && x < 35.8 && Math.abs(z) < 1.65) return { x, z };
    const ang = Math.atan2(z, x);
    const maxR = coastRadius(ang) - 1.3;
    const dist = Math.hypot(x, z);
    if (dist > maxR) { const s = maxR / dist; x *= s; z *= s; }
    for (const [ox, oz, rad] of OBSTACLES) {
      const dx = x - ox, dz = z - oz, d = Math.hypot(dx, dz), minD = rad + 0.36;
      if (d < minD && d > 0.001) { const push = (minD - d) / d; x += dx * push; z += dz * push; }
    }
    return { x, z };
  }

  update(dt, elapsed, fx) {
    let moveX = 0, moveZ = 0;
    if (!this.lockedScene) {
      let ix = 0, iz = 0;
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) iz -= 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) iz += 1;
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) ix -= 1;
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) ix += 1;
      if (Math.abs(this.joystick.x) > 0.05 || Math.abs(this.joystick.y) > 0.05) { ix += this.joystick.x; iz += this.joystick.y; }
      if (Math.hypot(ix, iz) > 0.05) {
        this.clickTarget = null;
        const len = Math.hypot(ix, iz); ix /= Math.max(1, len); iz /= Math.max(1, len);
        const s = Math.sin(this.camYaw), c = Math.cos(this.camYaw);
        moveX = ix * c + iz * s; moveZ = -ix * s + iz * c;
      } else if (this.clickTarget) {
        const dx = this.clickTarget.x - this.leader.position.x, dz = this.clickTarget.z - this.leader.position.z, d = Math.hypot(dx, dz);
        if (d > 0.35) { moveX = dx / d; moveZ = dz / d; } else this.clickTarget = null;
      }
    }

    const speed = this.carrying ? 4.4 : 5.4;
    const isMoving = Math.hypot(moveX, moveZ) > 0.02;
    this.moving = isMoving;

    if (isMoving) {
      const next = this.clampToIsland(this.leader.position.x + moveX * speed * dt, this.leader.position.z + moveZ * speed * dt);
      this.leader.position.x = next.x; this.leader.position.z = next.z;
      this.leader.rotation.y = lerpAngle(this.leader.rotation.y, Math.atan2(moveX, moveZ), dt * 11);
      this.stepTimer -= dt;
      if (this.stepTimer <= 0) { sfx.step(); this.stepTimer = 0.32; }
    }

    const lp = this.leader.position;
    if (!this.lockedScene) lp.y = lp.x > 21.3 ? 0.42 : 0;

    if (this.carrying && !this.lockedScene) {
      // Piggyback Carry pose scaled cleanly to CHAR_SCALE (exact match to frame_05!)
      const offX = -Math.sin(this.leader.rotation.y) * 0.24;
      const offZ = -Math.cos(this.leader.rotation.y) * 0.24;
      this.partner.position.set(lp.x + offX, lp.y + 0.48, lp.z + offZ);
      this.partner.rotation.y = this.leader.rotation.y;
      const pd = this.partner.userData;
      pd.legL.rotation.x = -1.05; pd.legR.rotation.x = -1.05;
      pd.legL.rotation.z = -0.28; pd.legR.rotation.z = 0.28;
      pd.armL.rotation.x = -1.1; pd.armR.rotation.x = -1.1;
      pd.body.position.y = Math.abs(Math.sin(elapsed * 10.2)) * (isMoving ? 0.045 : 0.015);
      pd.head.rotation.z = Math.sin(elapsed * 2.4) * 0.045;
      this.carryHeartTimer -= dt;
      if (this.carryHeartTimer <= 0) {
        this.carryHeartTimer = 1.15;
        fx.spawnHeart(lp.x + (Math.random() - 0.5) * 0.7, lp.y + 1.68, lp.z + (Math.random() - 0.5) * 0.45);
      }
    } else if (this.partnerFollow && !this.lockedScene && !this.seated) {
      const sideYaw = this.leader.rotation.y + (this.role === 'A' ? -Math.PI / 2 : Math.PI / 2);
      const goalX = lp.x + Math.sin(sideYaw) * 0.74;
      const goalZ = lp.z + Math.cos(sideYaw) * 0.74;
      const dx = goalX - this.partner.position.x, dz = goalZ - this.partner.position.z, dist = Math.hypot(dx, dz);
      let pMoving = false;
      if (dist > 0.1) {
        const pull = Math.min(speed * 1.06, dist * 5.0);
        const nx = this.clampToIsland(this.partner.position.x + (dx / dist) * pull * dt, this.partner.position.z + (dz / dist) * pull * dt);
        this.partner.position.x = nx.x; this.partner.position.z = nx.z;
        this.partner.rotation.y = lerpAngle(this.partner.rotation.y, Math.atan2(dx, dz), dt * 9);
        pMoving = dist > 0.26;
      } else {
        this.partner.rotation.y = lerpAngle(this.partner.rotation.y, this.leader.rotation.y, dt * 4);
      }
      this.partner.position.y = this.partner.position.x > 21.3 ? 0.42 : 0;
      this.animateChar(this.partner, pMoving, elapsed + 0.35, this.dancing, false);
    }

    if (this.seated) {
      // Subtle lifelike seated breathing & gentle head sway inside Balloon, Boat, Booth & Sunrise!
      [
        [this.charA, -1, 0],
        [this.charB, 1, 1.3],
      ].forEach(([ch, side, ph]) => {
        const d = ch.userData;
        d.body.position.y = -0.22 + Math.sin(elapsed * 2.1 + ph) * 0.018;
        d.head.rotation.y = Math.sin(elapsed * 0.9 + ph) * 0.09;
        d.head.rotation.z = Math.sin(elapsed * 1.4 + ph) * 0.035;
        d.legL.rotation.x = -Math.PI * 0.48 + Math.sin(elapsed * 1.9 + ph) * 0.06;
        d.legR.rotation.x = -Math.PI * 0.48 - Math.sin(elapsed * 1.9 + ph) * 0.06;
        if (d.scarfTailA) d.scarfTailA.rotation.x = -0.18 + Math.sin(elapsed * 2.8 + ph) * 0.06;
        if (d.scarfTailB) d.scarfTailB.rotation.x = -0.18 + Math.sin(elapsed * 3.1 + ph + 0.7) * 0.07;
        d.body.rotation.z = this.leanAmount ? side * 0.13 : 0;
      });
    } else {
      this.animateChar(this.leader, isMoving, elapsed, this.dancing, this.carrying);
    }

    // Smooth natural eye blinking (when not explicitly holding eyes closed!)
    [this.charA, this.charB].forEach((ch) => {
      const d = ch.userData;
      if (this.eyesClosed) {
        d.openEyes.visible = false;
        d.closedEyes.visible = true;
        return;
      }
      d.blinkTimer -= dt;
      if (!d.blinking && d.blinkTimer <= 0) {
        d.blinking = true;
        d.blinkTimer = 0.13;
        d.openEyes.visible = false;
        d.closedEyes.visible = true;
      } else if (d.blinking && d.blinkTimer <= 0) {
        d.blinking = false;
        d.blinkTimer = 2.8 + Math.random() * 2.8;
        d.openEyes.visible = true;
        d.closedEyes.visible = false;
      }
    });

    // Smooth holding-hands transition when walking/standing side-by-side
    const shouldHoldHands = !this.lockedScene && !this.seated && !this.dancing && !this.carrying && !this.sparklersOn
      && this.leader.position.distanceTo(this.partner.position) < 0.98;
    const handGoal = shouldHoldHands ? 1 : 0;
    this.charA.userData.handBlend = THREE.MathUtils.lerp(this.charA.userData.handBlend, handGoal, Math.min(1, dt * 8));
    this.charB.userData.handBlend = THREE.MathUtils.lerp(this.charB.userData.handBlend, handGoal, Math.min(1, dt * 8));
    if (!this.seated) {
      this.charA.userData.armR.rotation.z = 0.28 * this.charA.userData.handBlend;
      this.charB.userData.armL.rotation.z = -0.28 * this.charB.userData.handBlend;
    }

    const leaderSlot = this.role, partnerSlot = this.role === 'A' ? 'B' : 'A';
    if (this.mixers[leaderSlot]) { this.playGlbAnim(leaderSlot, this.dancing ? 'dance' : isMoving ? 'walk' : 'idle'); this.mixers[leaderSlot].update(dt); }
    if (this.mixers[partnerSlot]) {
      const pMoved = this.partner.position.distanceTo(this.leader.position) > 0.9;
      this.playGlbAnim(partnerSlot, this.dancing ? 'dance' : pMoved ? 'walk' : 'idle');
      this.mixers[partnerSlot].update(dt);
    }

    this.charA.userData.sparkler.visible = this.sparklersOn;
    this.charB.userData.sparkler.visible = this.sparklersOn;
    if (this.sparklersOn) {
      this.sparkTimer -= dt;
      if (this.sparkTimer <= 0) {
        this.sparkTimer = 0.08;
        const tmp = new THREE.Vector3();
        this.charA.userData.sparkTip.getWorldPosition(tmp); fx.spawnSparklerTrail(tmp.x, tmp.y, tmp.z);
        this.charB.userData.sparkTip.getWorldPosition(tmp); fx.spawnSparklerTrail(tmp.x, tmp.y, tmp.z);
      }
    }
  }

  animateChar(char, moving, t, dancing, carrying) {
    const { body, legL, legR, armL, armR, head, scarfTailA, scarfTailB } = char.userData;
    if (dancing) {
      body.position.y = Math.abs(Math.sin(t * 7.2)) * 0.11;
      body.rotation.x = 0;
      body.rotation.z = Math.sin(t * 3.6) * 0.1;
      armL.rotation.x = -0.52 + Math.sin(t * 7.2) * 0.38;
      armR.rotation.x = -0.52 - Math.sin(t * 7.2) * 0.38;
      legL.rotation.x = Math.sin(t * 7.2) * 0.18;
      legR.rotation.x = -Math.sin(t * 7.2) * 0.18;
      head.rotation.z = Math.sin(t * 3.6) * 0.09;
      head.rotation.y = Math.sin(t * 1.8) * 0.08;
      if (scarfTailA) scarfTailA.rotation.x = -0.25 + Math.sin(t * 7.2) * 0.18;
      if (scarfTailB) scarfTailB.rotation.x = -0.22 + Math.cos(t * 7.2) * 0.16;
      return;
    }
    body.rotation.z = 0;
    legL.rotation.z = 0; legR.rotation.z = 0;
    if (moving) {
      const swing = Math.sin(t * 10.6) * 0.54;
      body.position.y = Math.abs(Math.sin(t * 10.6)) * 0.072;
      body.rotation.x = 0.06;
      head.rotation.z = Math.sin(t * 5.3) * 0.04;
      head.rotation.y = Math.sin(t * 2.65) * 0.05;
      legL.rotation.x = swing; legR.rotation.x = -swing;
      armL.rotation.x = carrying ? -1.1 : -swing * 0.72;
      armR.rotation.x = this.sparklersOn ? -1.9 + Math.sin(t * 8) * 0.3 : (carrying ? -1.1 : swing * 0.72);
      if (scarfTailA) scarfTailA.rotation.x = -0.34 + Math.sin(t * 10.6) * 0.14;
      if (scarfTailB) scarfTailB.rotation.x = -0.30 + Math.cos(t * 10.6) * 0.12;
    } else {
      body.position.y = Math.sin(t * 2.2) * 0.025;
      body.rotation.x = 0;
      head.rotation.z = Math.sin(t * 1.1) * 0.025;
      head.rotation.y = Math.sin(t * 0.65) * 0.07;
      legL.rotation.x *= 0.82; legR.rotation.x *= 0.82;
      armL.rotation.x = carrying ? -1.1 : Math.sin(t * 1.8) * 0.045;
      armR.rotation.x = this.sparklersOn ? -2.0 + Math.sin(t * 5.2) * 0.35 : (carrying ? -1.1 : -Math.sin(t * 1.8) * 0.045);
      if (scarfTailA) scarfTailA.rotation.x = -0.18 + Math.sin(t * 2.3) * 0.05;
      if (scarfTailB) scarfTailB.rotation.x = -0.18 + Math.sin(t * 2.6 + 0.8) * 0.06;
    }
  }

  updateCamera(camera, dt, occluders = []) {
    if (this.cameraOverride) {
      if (this.cameraOverride.snap) {
        camera.position.copy(this.cameraOverride.pos);
        this.cameraOverride.snap = false;
      } else {
        const lerpSpeed = this.cameraOverride.lerp ?? 3.8;
        camera.position.lerp(this.cameraOverride.pos, Math.min(1, dt * lerpSpeed));
      }
      camera.lookAt(this.cameraOverride.look);
      const targetFov = this.cameraOverride.fov ?? 46;
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 4));
        camera.updateProjectionMatrix();
      }
      // Restore any previously faded occluders smoothly during cutscenes
      for (const occ of occluders) {
        if (occ.kind === 'fade' && occ.mats) {
          for (const entry of occ.mats) {
            const next = THREE.MathUtils.lerp(entry.mat.opacity, entry.base, Math.min(1, dt * 8));
            entry.mat.opacity = next;
            entry.mat.depthWrite = next > 0.95;
          }
        }
      }
      return;
    }
    if (Math.abs(camera.fov - 46) > 0.05) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, 46, Math.min(1, dt * 4));
      camera.updateProjectionMatrix();
    }
    const target = this.leader.position.clone().add(new THREE.Vector3(0, 1.02, 0));
    let desiredDist = this.camDist;
    const dirX = Math.sin(this.camYaw) * Math.cos(this.camPitch);
    const dirY = Math.sin(this.camPitch);
    const dirZ = Math.cos(this.camYaw) * Math.cos(this.camPitch);

    // Check segment from player (target) to desired camera position against solid & fade occluders
    const dx = dirX * desiredDist;
    const dz = dirZ * desiredDist;
    const segLenSq = dx * dx + dz * dz || 0.0001;

    for (const occ of occluders) {
      const tRaw = ((occ.x - target.x) * dx + (occ.z - target.z) * dz) / segLenSq;
      const t = Math.max(0, Math.min(1, tRaw));
      const cx = target.x + dx * t;
      const cz = target.z + dz * t;
      const cy = target.y + dirY * desiredDist * t;
      const distXZ = Math.hypot(cx - occ.x, cz - occ.z);
      const camToOccXZ = Math.hypot(target.x + dx - occ.x, target.z + dz - occ.z);
      const blocking = (t > 0.06 && distXZ < occ.radius && cy < occ.topY + 0.6) || (camToOccXZ < occ.radius + 0.4 && target.y + dirY * desiredDist < occ.topY + 0.9);

      if (occ.kind === 'solid' && blocking) {
        const hitDist = Math.max(2.4, desiredDist * t - occ.radius * 0.55);
        desiredDist = Math.min(desiredDist, hitDist);
      } else if (occ.kind === 'fade' && occ.mats) {
        const targetOpacityFactor = blocking ? 0.16 : 1.0;
        const speed = blocking ? 12 : 7;
        for (const entry of occ.mats) {
          const goal = entry.base * targetOpacityFactor;
          const next = THREE.MathUtils.lerp(entry.mat.opacity, goal, Math.min(1, dt * speed));
          entry.mat.opacity = next;
          entry.mat.depthWrite = next > 0.95;
        }
      }
    }

    const desired = new THREE.Vector3(
      target.x + dirX * desiredDist,
      target.y + dirY * desiredDist,
      target.z + dirZ * desiredDist
    );
    camera.position.lerp(desired, Math.min(1, dt * 6));
    camera.lookAt(target);
  }
}

function lerpAngle(a, b, t) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * Math.min(1, t);
}
