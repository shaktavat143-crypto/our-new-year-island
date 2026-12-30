import * as THREE from 'three';
import { coastRadius, POS, PHOTO_SPOTS, STAR_SPOTS } from './islandLayout.js';
import { resolvePhotoUrl } from '../data/config.js';
import { createGlowTexture, createWoodTexture } from './textures.js';
import { makeReadableSign } from './buildIsland.js';

function makeStripedPlaneTex(colA, colB, vertical = true, count = 12) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  for (let i = 0; i < count; i++) {
    g.fillStyle = i % 2 === 0 ? colA : colB;
    if (vertical) g.fillRect((i * 256) / count, 0, 256 / count, 256);
    else g.fillRect(0, (i * 256) / count, 256, 256 / count);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Bespoke photo frame wrapper matching EVERY zone in the real game!
function buildBespokeFrame(idx, photoMat, woodMat, addHalo) {
  const group = new THREE.Group();
  const backingMat = new THREE.MeshStandardMaterial({ color: 0xf0ece3, roughness: 0.85 });
  const darkPostMat = new THREE.MeshStandardMaterial({ color: 0x383244, roughness: 0.72 });
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfff4d6 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe0b95e, roughness: 0.35, metalness: 0.5 });

  // Style mapping by PHOTO_SPOTS index
  const styles = ['lane', 'lane', 'lane', 'balloon', 'booth', 'lantern', 'pier', 'bonfire', 'fireworks', 'dance'];
  const style = styles[idx] || 'lane';

  const makeCard = (w = 1.44, h = 1.62, imgW = 1.24, imgH = 1.24, yOff = 1.52, tiltZ = 0) => {
    const card = new THREE.Group();
    card.position.set(0, yOff, 0);
    card.rotation.z = tiltZ;
    card.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.045), backingMat));
    const imgF = new THREE.Mesh(new THREE.PlaneGeometry(imgW, imgH), photoMat);
    imgF.position.set(0, 0.09, 0.026);
    const imgB = imgF.clone();
    imgB.rotation.y = Math.PI;
    imgB.position.z = -0.026;
    card.add(imgF, imgB);
    return card;
  };

  if (style === 'lane') {
    // Fairy Garland (frame_02/03): wooden posts + top string bulbs + cute pastel cloth flags
    const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.072, 2.45, 8), woodMat);
    postL.position.set(-0.92, 1.22, 0); postL.castShadow = true;
    const postR = postL.clone(); postR.position.x = 0.92;
    group.add(postL, postR, makeCard(1.44, 1.62, 1.24, 1.24, 1.5, idx % 2 === 0 ? -0.03 : 0.03));
    const wirePts = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      wirePts.push(new THREE.Vector3(-0.92 + t * 1.84, 2.38 - Math.sin(t * Math.PI) * 0.18, 0.03));
    }
    group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wirePts), 10, 0.015, 4, false), darkPostMat));
    const fCols = [0xf2d98c, 0xe89eb0, 0x8eb8d6, 0x7cb8a2];
    for (let i = 1; i <= 5; i++) {
      const px = -0.92 + (i / 6) * 1.84;
      const py = 2.38 - Math.sin((i / 6) * Math.PI) * 0.18;
      group.add(new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), bulbMat).translateX(px).translateY(py).translateZ(0.04));
      if (i % 2 === 1) {
        const flag = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.02), new THREE.MeshBasicMaterial({ color: fCols[i % fCols.length] }));
        flag.position.set(px, py - 0.16, 0.02);
        group.add(flag);
      }
    }
    // Subtle ground highlight ring (matches frame_02!)
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.88, 0.98, 32), new THREE.MeshBasicMaterial({ color: 0xf2e4a8, side: THREE.DoubleSide, transparent: true, opacity: 0.72 }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(0, 0.075, 0.45);
    group.add(ring);
  } else if (style === 'fireworks') {
    // Fireworks Arch (frame_06/07): golden arch radiating starburst rays + glowing pastel bulb tips!
    const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 2.25, 8), darkPostMat);
    postL.position.set(-0.98, 1.12, 0);
    const postR = postL.clone(); postR.position.x = 0.98;
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.06, 8, 24, Math.PI), goldMat);
    arch.position.set(0, 2.02, 0);
    group.add(postL, postR, arch, makeCard(1.42, 1.56, 1.24, 1.22, 1.56));
    const tipCols = [0xffc4d4, 0xfff0b8, 0xb8ecff, 0xffe0a8, 0xe8b8ff];
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI - (i / 8) * Math.PI;
      const sx = Math.cos(a) * 0.98, sy = 2.02 + Math.sin(a) * 0.98;
      const ex = Math.cos(a) * 1.48, ey = 2.02 + Math.sin(a) * 1.48;
      const rayCurve = new THREE.LineCurve3(new THREE.Vector3(sx, sy, 0), new THREE.Vector3(ex, ey, 0));
      group.add(new THREE.Mesh(new THREE.TubeGeometry(rayCurve, 1, 0.025, 6, false), goldMat));
      const bCol = tipCols[i % tipCols.length];
      group.add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), new THREE.MeshBasicMaterial({ color: bCol })).translateX(ex).translateY(ey));
      addHalo(group, ex, ey, 0.04, 0.95, bCol, 0.58);
    }
  } else if (style === 'dance') {
    // Dance Floor Neon (frame_08/17): glowing double rainbow neon arch (pink outer, cyan inner)!
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.35, 0.14), darkPostMat);
    postL.position.set(-0.92, 1.17, 0);
    const postR = postL.clone(); postR.position.x = 0.92;
    const outerNeon = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.068, 10, 28, Math.PI), new THREE.MeshBasicMaterial({ color: 0xff8ec8 }));
    outerNeon.position.set(0, 2.02, 0.02);
    const innerNeon = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.058, 10, 28, Math.PI), new THREE.MeshBasicMaterial({ color: 0x8beeff }));
    innerNeon.position.set(0, 2.02, 0.02);
    const topDot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffb8dc }));
    topDot.position.set(0, 3.0, 0.04);
    addHalo(group, 0, 2.75, 0.08, 2.4, 0xff9ec8, 0.34);
    group.add(postL, postR, outerNeon, innerNeon, topDot, makeCard(1.36, 1.54, 1.18, 1.18, 1.48));
  } else if (style === 'pier') {
    // Pier Film Frame (frame_13): top & bottom black sprocket film-strip borders!
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.58, 0.12), darkPostMat);
    postL.position.set(-0.96, 1.29, 0);
    const postR = postL.clone(); postR.position.x = 0.96;
    const stripMat = new THREE.MeshBasicMaterial({ color: 0x1d1c26 });
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.32, 0.14), stripMat);
    topBar.position.set(0, 2.42, 0);
    const botBar = topBar.clone(); botBar.position.y = 0.62;
    group.add(postL, postR, topBar, botBar, makeCard(1.76, 1.64, 1.52, 1.38, 1.52));
    const holeMat = new THREE.MeshBasicMaterial({ color: 0xf4eee4 });
    for (let i = -3; i <= 3; i++) {
      group.add(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.16), holeMat).translateX(i * 0.26).translateY(2.42));
      group.add(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.16), holeMat).translateX(i * 0.26).translateY(0.62));
    }
  } else if (style === 'lantern') {
    // Lantern Shrine (frame_21): peaked yellow-cream canopy + 4 hanging amber square lanterns!
    for (const [px, pz] of [[-0.95, -0.22], [0.95, -0.22]]) {
      group.add(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 2.45, 8), woodMat).translateX(px).translateY(1.22).translateZ(pz));
    }
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.52, 0.65, 4), new THREE.MeshStandardMaterial({ color: 0xe6d28c, roughness: 0.7 }));
    roof.position.set(0, 2.75, 0); roof.rotation.y = Math.PI / 4; roof.scale.set(1.15, 1, 0.62);
    group.add(roof, makeCard(1.36, 1.52, 1.18, 1.16, 1.48));
    const lMat = new THREE.MeshBasicMaterial({ color: 0xffe49e });
    for (const lx of [-0.96, 0.96]) {
      group.add(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24), lMat).translateX(lx).translateY(2.05).translateZ(0.14));
      addHalo(group, lx, 2.05, 0.2, 1.1, 0xffd07a, 0.5);
    }
  } else if (style === 'booth') {
    // Photo Booth Marquee (frame_10): striped red/white awning lightbox with chase bulbs!
    const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.4, 8), darkPostMat);
    postL.position.set(-0.92, 1.2, 0);
    const postR = postL.clone(); postR.position.x = 0.92;
    const awning = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.28, 0.55), new THREE.MeshStandardMaterial({ map: makeStripedPlaneTex('#b83e4e', '#f4eee4', true, 10) }));
    awning.position.set(0, 2.46, 0.14); awning.rotation.x = 0.22;
    group.add(postL, postR, awning, makeCard(1.44, 1.58, 1.24, 1.22, 1.5));
    for (let i = -3; i <= 3; i++) {
      group.add(new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), bulbMat).translateX(i * 0.28).translateY(2.3).translateZ(0.35));
    }
  } else if (style === 'bonfire') {
    // Bonfire Easel (frame_18): slanted wooden A-frame easel!
    const easel = new THREE.Group();
    easel.rotation.x = -0.14;
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.45, 0.1), woodMat);
    legL.position.set(-0.62, 1.18, 0); legL.rotation.z = -0.12;
    const legR = legL.clone(); legR.position.x = 0.62; legR.rotation.z = 0.12;
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.1, 0.24), woodMat);
    shelf.position.set(0, 0.72, 0.08);
    easel.add(legL, legR, shelf, makeCard(1.42, 1.62, 1.22, 1.24, 1.58));
    const backLeg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.1, 0.09), woodMat);
    backLeg.position.set(0, 1.0, -0.55); backLeg.rotation.x = 0.42;
    group.add(easel, backLeg);
  } else {
    // Balloon Banner (index 3)
    const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.072, 2.7, 8), woodMat);
    postL.position.set(-0.9, 1.35, 0);
    const postR = postL.clone(); postR.position.x = 0.9;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.1, 0.1), woodMat);
    bar.position.set(0, 2.55, 0);
    const cols = [0xf2d98c, 0xc97088, 0x6280b2, 0x529b92];
    for (let i = 0; i < 4; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), new THREE.MeshStandardMaterial({ color: cols[i], roughness: 0.48 }));
      b.position.set(i < 2 ? -0.98 : 0.98, 2.38 + (i % 2) * 0.34, 0.1);
      group.add(b);
    }
    group.add(postL, postR, bar, makeCard(1.44, 1.58, 1.24, 1.22, 1.52));
  }

  return group;
}

export function buildStations(scene, cfg) {
  const glowTex = createGlowTexture();
  const woodTex = createWoodTexture('#805c3d', '#503723', 6);
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.84 });
  const poleWhiteMat = new THREE.MeshStandardMaterial({ color: 0xede8df, roughness: 0.64 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x2f3344, roughness: 0.65 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xdab45c, roughness: 0.35, metalness: 0.5 });

  const hotspots = [];
  const occluders = [];
  const animated = {
    stars: [],
    balloon: null,
    boat: null,
    discoBall: null,
    danceTiles: [],
    flameGroup: null,
    flameLight: null,
    circleA: null,
    circleB: null,
    beamA: null,
    beamB: null,
    letterEnvelope: null,
    boothTripod: null,
    photoFrames: [],
    popBalloons: [],
    beaconArrow: null,
    beaconRing: null,
  };

  const addHotspot = (def) => hotspots.push(def);

  const addHalo = (parent, x, y, z, size = 1.0, color = 0xffe3a8, opacity = 0.42) => {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    sp.position.set(x, y, z);
    sp.scale.set(size, size, 1);
    parent.add(sp);
  };

  // Subtle glowing objective diamond & floor ring
  const beaconArrow = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    new THREE.MeshBasicMaterial({ color: 0xffe8a8 })
  );
  beaconArrow.position.set(POS.gate[0], 2.75, POS.gate[2]);
  scene.add(beaconArrow);
  animated.beaconArrow = beaconArrow;

  const beaconRing = new THREE.Mesh(
    new THREE.RingGeometry(0.92, 1.12, 32),
    new THREE.MeshBasicMaterial({ color: 0xf4df9e, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
  );
  beaconRing.rotation.x = -Math.PI / 2;
  beaconRing.position.set(POS.gate[0], 0.085, POS.gate[2]);
  scene.add(beaconRing);
  animated.beaconRing = beaconRing;

  addHotspot({ id: 'gate', pos: POS.gate, radius: 2.9, icon: 'ribbon', label: 'Enter the island', enabled: (s) => !s.completed.has('gate') });
  addHotspot({
    id: 'clock',
    pos: POS.clock,
    radius: 4.3,
    icon: 'spark',
    label: (s) => {
      if (!s.completed.has('clock')) return s.starsCount() >= 5 ? 'Put the stars back' : `Clock (${s.starsCount()}/5 stars)`;
      if (s.currentBeatId() === 'midnight') return 'Meet midnight';
      return 'Launch heart firework';
    },
  });

  // 10 Bespoke Photo Frames matching EVERY zone style from the real video!
  const zoneLabels = [
    'Fairy Garland', 'Fairy Garland', 'Fairy Garland',
    'Balloon Banner', 'Photo Booth', 'Lantern Shrine',
    'Pier Film Frame', 'Bonfire Easel', 'Fireworks Arch', 'Dance Floor Neon',
  ];
  PHOTO_SPOTS.forEach((spot, idx) => {
    const photoMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65 });
    const frameGroup = buildBespokeFrame(idx, photoMat, woodMat, addHalo);
    frameGroup.position.set(spot.pos[0], spot.pos[0] > 21 ? 0.42 : 0, spot.pos[2]);
    frameGroup.rotation.y = spot.yaw;
    scene.add(frameGroup);
    animated.photoFrames.push({ mat: photoMat, idx });

    addHotspot({ id: `photo-${idx}`, pos: spot.pos, radius: 2.3, icon: 'view', label: `View · ${zoneLabels[idx]}` });
  });

  const refreshPhotos = (newCfg) => {
    const loader = new THREE.TextureLoader();
    animated.photoFrames.forEach(({ mat, idx }) => {
      loader.load(resolvePhotoUrl(newCfg.photos[idx] || {}, idx), (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        mat.map = tex;
        mat.needsUpdate = true;
      });
    });
  };
  refreshPhotos(cfg);

  // 5 Fallen Golden Stars (5-pointed glowing 3D stars matching frame_08/17!)
  const starMat = new THREE.MeshStandardMaterial({ color: 0xfff8dc, emissive: 0xffe48c, emissiveIntensity: 0.95, roughness: 0.25 });
  STAR_SPOTS.forEach((p, idx) => {
    const shape = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 0.42 : 0.19;
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    shape.closePath();
    const sGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2 });
    sGeo.center();
    const wrap = new THREE.Group();
    wrap.position.set(p[0], 0.95, p[2]);
    wrap.add(new THREE.Mesh(sGeo, starMat));
    addHalo(wrap, 0, 0, 0, 2.2, 0xffe9a4, 0.48);
    scene.add(wrap);
    animated.stars.push(wrap);
    addHotspot({ id: `star-${idx}`, pos: p, radius: 2.2, icon: 'star', label: 'Pick up the star', enabled: (s) => !s.completed.has(`star-${idx}`) });
  });

  // ===== Hot-Air Balloon + Stone Launch Pad + Rim Lights (frame_09/14/19!) =====
  const pad = new THREE.Group();
  pad.position.set(POS.balloon[0], 0, POS.balloon[2]);
  const padDisc = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.7, 0.12, 32), new THREE.MeshStandardMaterial({ color: 0xddd6c9, roughness: 0.88 }));
  padDisc.position.y = 0.06; padDisc.receiveShadow = true;
  const padRing = new THREE.Mesh(new THREE.RingGeometry(2.05, 2.28, 32), new THREE.MeshStandardMaterial({ color: 0x4b7d85, roughness: 0.7 }));
  padRing.rotation.x = -Math.PI / 2; padRing.position.y = 0.13;
  pad.add(padDisc, padRing);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const pl = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff4d4 }));
    pl.position.set(Math.cos(a) * 2.42, 0.2, Math.sin(a) * 2.42);
    pad.add(pl);
  }
  scene.add(pad);

  const balloon = new THREE.Group();
  balloon.position.set(POS.balloon[0], 0.12, POS.balloon[2]);
  // Round hollow wicker basket + inner tan wooden seat bench (exact match to balloon_1.jpg & balloon_2.jpg!)
  const basketWall = new THREE.Mesh(
    new THREE.CylinderGeometry(1.12, 0.96, 1.0, 22, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x826042, roughness: 0.9, side: THREE.DoubleSide })
  );
  basketWall.position.y = 0.5; basketWall.castShadow = true;
  const basketFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 0.95, 0.08, 22),
    new THREE.MeshStandardMaterial({ color: 0x62442c, roughness: 0.92 })
  );
  basketFloor.position.y = 0.08;
  const basketBand = new THREE.Mesh(
    new THREE.TorusGeometry(1.04, 0.055, 8, 24),
    new THREE.MeshStandardMaterial({ color: 0xc2a888, roughness: 0.85 })
  );
  basketBand.rotation.x = Math.PI / 2; basketBand.position.y = 0.48;
  const basketBench = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 0.14, 0.48),
    new THREE.MeshStandardMaterial({ color: 0xd8c8a8, roughness: 0.82 })
  );
  basketBench.position.set(0, 0.44, -0.14);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.095, 10, 24), new THREE.MeshStandardMaterial({ color: 0x62442c, roughness: 0.9 }));
  rim.rotation.x = Math.PI / 2; rim.position.y = 1.0;
  balloon.add(basketWall, basketFloor, basketBand, basketBench, rim);
  const ropeAngles = [0.38, Math.PI - 0.38, Math.PI + 0.38, -0.38];
  for (const a of ropeAngles) {
    const curve = new THREE.LineCurve3(
      new THREE.Vector3(Math.cos(a) * 1.06, 1.0, Math.sin(a) * 1.06),
      new THREE.Vector3(Math.cos(a) * 1.42, 3.85, Math.sin(a) * 1.42)
    );
    balloon.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 1, 0.024, 6, false), poleWhiteMat));
  }
  // Checkered pastel teardrop envelope (frame_09/14/19!)
  const bProfile = [
    new THREE.Vector2(0.0, 0.0), new THREE.Vector2(0.75, 0.08), new THREE.Vector2(1.45, 0.95), new THREE.Vector2(2.35, 2.35),
    new THREE.Vector2(2.68, 3.65), new THREE.Vector2(2.45, 4.95), new THREE.Vector2(1.68, 5.88), new THREE.Vector2(0.65, 6.4), new THREE.Vector2(0.0, 6.5),
  ];
  const bCan = document.createElement('canvas'); bCan.width = 256; bCan.height = 128;
  const bg = bCan.getContext('2d');
  const bCols = ['#d9666e', '#f2e89c', '#5ca695', '#f5f0e6', '#6e72a8'];
  for (let y = 0; y < 4; y++) for (let x = 0; x < 10; x++) {
    bg.fillStyle = bCols[(x + y * 2) % bCols.length];
    bg.fillRect((x * 256) / 10, y * 32, 256 / 10 + 1, 32);
  }
  const envMesh = new THREE.Mesh(new THREE.LatheGeometry(bProfile, 32), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(bCan), roughness: 0.56 }));
  envMesh.position.y = 3.05; envMesh.castShadow = true;
  balloon.add(envMesh);
  const burnerLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.34, 8), new THREE.MeshBasicMaterial({ color: 0xfff4d6 }));
  burnerLantern.position.y = 2.45;
  balloon.add(burnerLantern);
  addHalo(balloon, 0, 2.45, 0, 1.8, 0xffe4aa, 0.42);
  scene.add(balloon);
  animated.balloon = balloon;
  addHotspot({ id: 'balloon', pos: POS.balloon, radius: 3.1, icon: 'balloon', label: 'Fly the balloon' });

  // ===== Retro Pastel Checkerboard Dance Floor + Dual-Woofer Speaker (frame_08/17!) =====
  const danceGroup = new THREE.Group();
  danceGroup.position.set(POS.dance[0], 0.06, POS.dance[2]);
  const dColors = [0xc97b62, 0xd4a652, 0x4b89a8, 0x6c5e8c, 0x8ea86c, 0x725880, 0xd6906a];
  for (let gx = -2; gx <= 2; gx++) for (let gz = -2; gz <= 2; gz++) {
    const col = dColors[(gx + 2 + (gz + 2) * 3) % dColors.length];
    const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.14, roughness: 0.42 });
    const tile = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.08, 1.06), mat);
    tile.position.set(gx * 1.1, 0, gz * 1.1); tile.receiveShadow = true;
    danceGroup.add(tile);
    animated.danceTiles.push(mat);
  }
  // Dual-woofer retro speaker box (frame_08/17!)
  const spk = new THREE.Group();
  spk.position.set(-2.45, 0.72, -1.95);
  spk.rotation.y = 0.7;
  spk.add(new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.44, 0.62), darkMat));
  const wMat = new THREE.MeshStandardMaterial({ color: 0x707488, roughness: 0.5 });
  for (const wy of [-0.32, 0.28]) {
    const wf = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 18), wMat);
    wf.rotation.x = Math.PI / 2; wf.position.set(0, wy, 0.32);
    spk.add(wf);
  }
  danceGroup.add(spk);
  const disco = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 2), new THREE.MeshStandardMaterial({ color: 0xeaf0ff, metalness: 0.9, roughness: 0.12, emissive: 0x98b4e8, emissiveIntensity: 0.28 }));
  disco.position.set(0, 3.35, 0);
  danceGroup.add(disco);
  animated.discoBall = disco;
  scene.add(danceGroup);
  addHotspot({ id: 'dance', pos: POS.dance, radius: 3.1, icon: 'dance', label: 'Dance together' });

  // ===== Chai Corner (Deep-Teal Stall + Striped Awning + Kettle + Stools — frame_10!) =====
  const chai = new THREE.Group();
  chai.position.set(POS.tea[0], 0, POS.tea[2]);
  const tealCounterMat = new THREE.MeshStandardMaterial({ color: 0x265c66, roughness: 0.72 });
  chai.add(new THREE.Mesh(new THREE.BoxGeometry(2.85, 1.02, 1.2), tealCounterMat).translateY(0.51));
  chai.add(new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.1, 1.32), woodMat).translateY(1.04));
  for (const px of [-1.34, 1.34]) chai.add(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 2.38, 8), woodMat).translateX(px).translateY(1.2));
  const awning = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.56, 1.85), new THREE.MeshStandardMaterial({ map: makeStripedPlaneTex('#b64250', '#f5f0e8', true, 10) }));
  awning.position.set(0, 2.48, 0.08); awning.rotation.x = 0.22; awning.castShadow = true;
  chai.add(awning);
  for (let i = 0; i < 4; i++) chai.add(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.22, 10), new THREE.MeshStandardMaterial({ color: 0xc29268 })).translateX(0.15 + i * 0.26).translateY(1.2).translateZ(0.24));
  chai.add(new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), new THREE.MeshStandardMaterial({ color: 0x9c8666, metalness: 0.45, roughness: 0.4 })).translateX(-0.62).translateY(1.3).translateZ(0.1));
  for (const sx of [-1.9, 1.9]) {
    chai.add(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.1, 14), new THREE.MeshStandardMaterial({ color: sx < 0 ? 0xb59c56 : 0xa64860 })).translateX(sx).translateY(0.56).translateZ(0.35));
    chai.add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.54, 8), woodMat).translateX(sx).translateY(0.27).translateZ(0.35));
  }
  scene.add(chai);
  addHotspot({ id: 'tea', pos: POS.tea, radius: 2.5, icon: 'tea', label: 'Have some chai' });

  // ===== 2027 Photo Booth (Dusty-Rose Striped Backdrop + Balloons + Tripod + Bench — frame_10/11!) =====
  const booth = new THREE.Group();
  booth.position.set(POS.booth[0], 0, POS.booth[2]);
  const backdrop = new THREE.Mesh(new THREE.BoxGeometry(3.7, 3.45, 0.22), new THREE.MeshStandardMaterial({ map: makeStripedPlaneTex('#d9a8b2', '#be8a98', true, 16), roughness: 0.72 }));
  backdrop.position.set(0, 1.725, -0.58); backdrop.castShadow = true;
  booth.add(backdrop);
  for (const fx of [-1.9, 1.9]) booth.add(new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.54, 0.26), goldMat).translateX(fx).translateY(1.77).translateZ(-0.56));
  const bSignCan = document.createElement('canvas'); bSignCan.width = 512; bSignCan.height = 140;
  const bsg = bSignCan.getContext('2d');
  bsg.font = 'bold 116px Georgia, serif'; bsg.fillStyle = '#fffcf4'; bsg.textAlign = 'center'; bsg.textBaseline = 'middle';
  bsg.fillText(String(cfg.year), 256, 72);
  booth.add(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.82), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bSignCan), transparent: true })).translateY(2.86).translateZ(-0.44));
  // Top chase bulbs
  for (let i = -5; i <= 5; i++) {
    booth.add(new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff5d6 })).translateX(i * 0.34).translateY(3.5).translateZ(-0.45));
  }
  // Vertical pastel balloon clusters flanking left & right (frame_10/11!)
  const bColsBooth = [0xf2ece1, 0xe8d986, 0x529b92, 0xc9526c, 0x625a9b];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const bm = new THREE.MeshStandardMaterial({ color: bColsBooth[(i + (side > 0 ? 2 : 0)) % bColsBooth.length], roughness: 0.48 });
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.28 + (i % 2) * 0.08, 12, 12), bm);
      b.position.set(side * (1.88 + (i % 2) * 0.14), 0.58 + i * 0.44, -0.35 + (i % 2) * 0.12);
      booth.add(b);
    }
  }
  // White & teal bench + wooden tripod camera (grouped so close-up booth shot hides tripod!)
  const boothTripod = new THREE.Group();
  boothTripod.add(
    new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.32), darkMat).translateX(1.38).translateY(1.38).translateZ(1.55),
    new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.28, 1.32, 3), darkMat).translateX(1.38).translateY(0.66).translateZ(1.55)
  );
  booth.add(
    new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 0.62), poleWhiteMat).translateY(0.56).translateZ(0.1),
    new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.56, 0.56), new THREE.MeshStandardMaterial({ color: 0x3b7678 })).translateX(-0.88).translateY(0.28).translateZ(0.1),
    new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.56, 0.56), new THREE.MeshStandardMaterial({ color: 0x3b7678 })).translateX(0.88).translateY(0.28).translateZ(0.1),
    boothTripod
  );
  animated.boothTripod = boothTripod;
  scene.add(booth);
  addHotspot({ id: 'booth', pos: POS.booth, radius: 2.7, icon: 'camera', label: 'Take a photo' });

  // ===== Bonfire + Bench Logs (frame_18!) =====
  const fire = new THREE.Group();
  fire.position.set(POS.bonfire[0], 0, POS.bonfire[2]);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.25, 0), new THREE.MeshStandardMaterial({ color: 0x868c96, flatShading: true }));
    st.position.set(Math.cos(a) * 0.96, 0.14, Math.sin(a) * 0.96); st.scale.y = 0.65;
    fire.add(st);
  }
  const logMat = new THREE.MeshStandardMaterial({ color: 0x5c4230, roughness: 0.92 });
  for (let i = 0; i < 4; i++) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.35, 8), logMat);
    log.position.y = 0.16; log.rotation.z = Math.PI / 2; log.rotation.y = (i / 4) * Math.PI;
    fire.add(log);
  }
  // Bench logs for sitting around the fire!
  for (const ang of [1.2, -1.2]) {
    const benchLog = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 2.3, 10), logMat);
    benchLog.rotation.z = Math.PI / 2; benchLog.rotation.y = ang;
    benchLog.position.set(Math.sin(ang) * 2.35, 0.24, Math.cos(ang) * 2.35);
    benchLog.castShadow = true; benchLog.receiveShadow = true;
    fire.add(benchLog);
  }
  const flameGroup = new THREE.Group(); flameGroup.position.y = 0.22;
  flameGroup.add(
    new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.24, 7), new THREE.MeshBasicMaterial({ color: 0xff8a38 })).translateY(0.48),
    new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.92, 7), new THREE.MeshBasicMaterial({ color: 0xffe880 })).translateY(0.36)
  );
  addHalo(fire, 0, 0.95, 0, 3.0, 0xffaa4d, 0.4);
  const fLight = new THREE.PointLight(0xffad58, 1.8, 12); fLight.position.y = 1.3;
  fire.add(flameGroup, fLight);
  animated.flameGroup = flameGroup; animated.flameLight = fLight;
  scene.add(fire);
  addHotspot({ id: 'bonfire', pos: POS.bonfire, radius: 2.8, icon: 'fire', label: (s) => (s.completed.has('leave') ? 'Sit by the fire' : 'Leave something behind') });

  // Fireworks Rack
  const fw = new THREE.Group();
  fw.position.set(POS.fireworks[0], 0, POS.fireworks[2]);
  fw.add(new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.5, 0.7), woodMat).translateY(0.25));
  for (let i = -2; i <= 2; i++) fw.add(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.65, 8), new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xd9485f : 0xf0c96f })).translateX(i * 0.34).translateY(0.72));
  scene.add(fw);
  addHotspot({ id: 'fireworks', pos: POS.fireworks, radius: 2.6, icon: 'spark', label: 'Light a firework' });

  // Two Lights (soft pink & sky-blue vertical glow curtains — frame_18!)
  const makeLightPillar = (x, z, colorHex) => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.84, 0.98, 36),
      new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.085, z);
    const beamMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      uniforms: { uColor: { value: new THREE.Color(colorHex) }, uOpacity: { value: 0.34 } },
      vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv; void main() { float fade = pow(1.0 - vUv.y, 1.8); gl_FragColor = vec4(uColor, fade * uOpacity); }`,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 3.0, 32, 1, true), beamMat);
    beam.position.set(x, 1.55, z);
    scene.add(ring, beam);
    return { ring, beam };
  };
  const pA = makeLightPillar(POS.circles[0] - 0.95, POS.circles[2], 0x76baff);
  const pB = makeLightPillar(POS.circles[0] + 0.95, POS.circles[2], 0xff9ec4);
  animated.circleA = pA.ring; animated.circleB = pB.ring;
  animated.beamA = pA.beam; animated.beamB = pB.beam;
  addHotspot({ id: 'circles', pos: POS.circles, radius: 2.8, icon: 'spark', label: 'Dance in the light' });

  // ===== Sky Desk + Giant Upright Yellow Pencil (frame_14/21!) =====
  const desk = new THREE.Group();
  desk.position.set(POS.sky[0], 0, POS.sky[2]);
  const deskPad = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.75, 0.06, 28), new THREE.MeshStandardMaterial({ color: 0xddd7cc, roughness: 0.9 }));
  deskPad.position.y = 0.03; deskPad.receiveShadow = true;
  desk.add(deskPad);
  // Slanted drafting table
  for (const [lx, lz] of [[-0.78, -0.45], [0.78, -0.45], [-0.78, 0.45], [0.78, 0.45]]) {
    desk.add(new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.05, 0.11), woodMat).translateX(lx).translateY(0.52).translateZ(lz));
  }
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.1, 1.25), new THREE.MeshStandardMaterial({ color: 0x7c583a, roughness: 0.8 }));
  board.position.set(0, 1.08, 0); board.rotation.x = 0.34; board.castShadow = true;
  // Glowing white heart drawing on table surface
  const hCan = document.createElement('canvas'); hCan.width = 256; hCan.height = 192;
  const hg = hCan.getContext('2d');
  hg.fillStyle = '#2d406b'; hg.fillRect(0, 0, 256, 192);
  hg.strokeStyle = '#ffffff'; hg.lineWidth = 8;
  hg.beginPath(); hg.moveTo(128, 138); hg.bezierCurveTo(72, 102, 72, 48, 128, 72); hg.bezierCurveTo(184, 48, 184, 102, 128, 138); hg.stroke();
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 0.96), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(hCan) }));
  sheet.rotation.x = -Math.PI / 2 + 0.34; sheet.position.set(0, 1.16, 0.02);
  desk.add(board, sheet);
  // Giant upright yellow wooden pencil beside the desk (placed right/back so it stays clear of Photo Booth view!)
  const pencil = new THREE.Group();
  pencil.position.set(1.38, 0, -0.35);
  const pTipMat = new THREE.MeshStandardMaterial({ color: 0xd8c3a5, transparent: true, opacity: 1 });
  const pLeadMat = new THREE.MeshStandardMaterial({ color: 0x2f3344, roughness: 0.65, transparent: true, opacity: 1 });
  const pBodyMat = new THREE.MeshStandardMaterial({ color: 0xd8be52, roughness: 0.5, transparent: true, opacity: 1 });
  const pFerMat = new THREE.MeshStandardMaterial({ color: 0xc8ccd6, metalness: 0.65, roughness: 0.3, transparent: true, opacity: 1 });
  const pEraMat = new THREE.MeshStandardMaterial({ color: 0xde8298, roughness: 0.72, transparent: true, opacity: 1 });
  pencil.add(
    new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.44, 6), pTipMat).translateY(0.22).rotateX(Math.PI),
    new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 6), pLeadMat).translateY(0.07).rotateX(Math.PI),
    new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.05, 6), pBodyMat).translateY(1.46),
    new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.24, 12), pFerMat).translateY(2.58),
    new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.18, 8, 12), pEraMat).translateY(2.82)
  );
  desk.add(pencil);
  occluders.push({
    kind: 'fade',
    x: POS.sky[0] + 1.38,
    z: POS.sky[2] - 0.35,
    radius: 0.9,
    topY: 3.1,
    mats: [
      { mat: pTipMat, base: 1.0 },
      { mat: pLeadMat, base: 1.0 },
      { mat: pBodyMat, base: 1.0 },
      { mat: pFerMat, base: 1.0 },
      { mat: pEraMat, base: 1.0 },
    ],
  });
  scene.add(desk);
  addHotspot({ id: 'sky', pos: POS.sky, radius: 2.3, icon: 'pen', label: 'Write in the sky' });

  // ===== You or Me? Quiz Stage (Circular Cream Base + Blue & Pink Discs + Marquee Sign — frame_08!) =====
  const quiz = new THREE.Group();
  quiz.position.set(POS.quiz[0], 0, POS.quiz[2]);
  quiz.add(new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.8, 0.2, 32), new THREE.MeshStandardMaterial({ color: 0xe6dfd3, roughness: 0.88 })).translateY(0.1));
  quiz.add(new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.86, 0.16, 24), new THREE.MeshStandardMaterial({ color: 0x5c8dc4, roughness: 0.65 })).translateX(-1.05).translateY(0.24));
  quiz.add(new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.86, 0.16, 24), new THREE.MeshStandardMaterial({ color: 0xd67ca2, roughness: 0.65 })).translateX(1.05).translateY(0.24));
  for (const px of [-1.42, 1.42]) {
    quiz.add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.068, 3.4, 8), poleWhiteMat).translateX(px).translateY(1.7).translateZ(-0.55));
  }
  const qCan = document.createElement('canvas'); qCan.width = 512; qCan.height = 140;
  const qg = qCan.getContext('2d');
  qg.fillStyle = '#8b5272'; qg.fillRect(0, 0, 512, 140);
  qg.font = 'bold 72px Georgia, serif'; qg.fillStyle = '#fffcf4'; qg.textAlign = 'center'; qg.textBaseline = 'middle';
  qg.fillText('You or me?', 256, 62);
  const qSign = makeReadableSign(qCan, 2.95, 0.88);
  qSign.group.position.set(0, 3.05, -0.52);
  quiz.add(qSign.group);
  for (let i = -4; i <= 4; i++) {
    quiz.add(new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff5d8 })).translateX(i * 0.34).translateY(2.64).translateZ(-0.48));
  }
  scene.add(quiz);
  addHotspot({ id: 'quiz', pos: POS.quiz, radius: 2.8, icon: 'quiz', label: (s) => `Play: ${s.cfg.senderName} or ${s.cfg.recipientName}?` });

  // ===== Wish Balloons Crate (pastel matte cluster — frame_15/18!) =====
  const popGroup = new THREE.Group();
  popGroup.position.set(POS.pop[0], 0, POS.pop[2]);
  const crate = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.68, 1.35), woodMat);
  crate.position.y = 0.34; crate.castShadow = true;
  popGroup.add(crate);
  const strMat = new THREE.LineBasicMaterial({ color: 0xf4eee4 });
  [0x9a7ec2, 0xe8d986, 0x56a39a, 0xde8298, 0x6280b2].forEach((col, i) => {
    const bx = Math.cos((i / 5) * Math.PI * 2) * 0.72;
    const bz = Math.sin((i / 5) * Math.PI * 2) * 0.72;
    const by = 1.85 + (i % 2) * 0.42;
    const bWrap = new THREE.Group();
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 14), new THREE.MeshStandardMaterial({ color: col, roughness: 0.44 }));
    b.position.set(bx, by, bz); b.scale.y = 1.1; b.castShadow = true;
    const knot = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.1, 6), new THREE.MeshStandardMaterial({ color: col }));
    knot.position.set(bx, by - 0.39, bz);
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(bx * 0.25, 0.64, bz * 0.25),
      new THREE.Vector3(bx, by - 0.38, bz),
    ]);
    bWrap.add(b, knot);
    popGroup.add(bWrap, new THREE.Line(lineGeo, strMat));
    animated.popBalloons.push(bWrap);
  });
  scene.add(popGroup);
  addHotspot({ id: 'pop', pos: POS.pop, radius: 2.5, icon: 'balloon', label: 'Pop the wish balloons' });

  // ===== Lantern Beach Table + Hanging Lantern Gantry (frame_12!) =====
  const shrine = new THREE.Group();
  shrine.position.set(POS.lanterns[0], 0, POS.lanterns[2]);
  shrine.add(new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.12, 0.95), woodMat).translateY(0.84));
  for (const [lx, lz] of [[-1.0, -0.35], [1.0, -0.35], [-1.0, 0.35], [1.0, 0.35]]) {
    shrine.add(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.84, 8), woodMat).translateX(lx).translateY(0.42).translateZ(lz));
  }
  for (const px of [-1.25, 1.25]) shrine.add(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 2.75, 8), woodMat).translateX(px).translateY(1.37).translateZ(-0.45));
  shrine.add(new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.1, 0.1), woodMat).translateY(2.72).translateZ(-0.45));
  for (const lx of [-0.68, 0, 0.68]) {
    shrine.add(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.44, 12), new THREE.MeshBasicMaterial({ color: 0xffe8a8 })).translateX(lx).translateY(1.12));
    shrine.add(new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff4d6 })).translateX(lx).translateY(2.22).translateZ(-0.45));
    addHalo(shrine, lx, 2.22, -0.45, 1.2, 0xffd584, 0.42);
  }
  scene.add(shrine);
  addHotspot({ id: 'wish', pos: POS.lanterns, radius: 2.6, icon: 'lantern', label: 'Make a promise' });

  // Letter Pedestal on Pier
  const ped = new THREE.Group();
  ped.position.set(POS.letter[0], 0.42, POS.letter[2]);
  ped.add(new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.85, 0.75), new THREE.MeshStandardMaterial({ color: 0xeae4da })).translateY(0.42));
  const env = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.46), new THREE.MeshStandardMaterial({ color: 0xfff7ea, roughness: 0.7 }));
  env.position.y = 0.94; env.rotation.x = 0.12;
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 12), new THREE.MeshBasicMaterial({ color: 0xc93a49 }));
  seal.position.set(0, 0.99, 0.02);
  ped.add(env, seal);
  scene.add(ped);
  animated.letterEnvelope = env;
  addHotspot({ id: 'letter', pos: POS.letter, radius: 2.4, icon: 'letter', label: 'Read the letter' });

  addHotspot({ id: 'sunrise', pos: POS.sunriseBench, radius: 2.6, icon: 'sunrise', label: (s) => (s.midnightDone ? 'Watch the sunrise' : 'Sit by the sea') });

  // ===== Hollow Teal Little Boat with Tan Inner Hull, Bench Planks, Rim Bulbs & Festoon String (exact boat_1/2/3.jpg!) =====
  const boatAng = Math.atan2(POS.boat[2], POS.boat[0]);
  const dockEndR = coastRadius(boatAng) + 3.9;
  const bx = Math.cos(boatAng) * dockEndR;
  const bz = Math.sin(boatAng) * dockEndR;
  const boat = new THREE.Group();
  boat.position.set(bx, -0.04, bz);
  boat.rotation.y = -boatAng + Math.PI / 2;

  const hullOuterMat = new THREE.MeshStandardMaterial({ color: 0x45807e, roughness: 0.72, side: THREE.FrontSide, flatShading: true });
  const hullInnerMat = new THREE.MeshStandardMaterial({ color: 0xc8af8a, roughness: 0.86, side: THREE.BackSide });
  const keelMat = new THREE.MeshStandardMaterial({ color: 0x28565a, roughness: 0.78, flatShading: true });
  const plankSeatMat = new THREE.MeshStandardMaterial({ color: 0xd8c6a6, roughness: 0.84 });

  // Build crisp open pointed-bow / pointed-stern boat shell via lofted cross-sections!
  const bLen = 2.05;
  const stationsZ = [-1, -0.65, -0.25, 0.25, 0.65, 1];
  const widths = [0.04, 0.72, 1.04, 1.04, 0.72, 0.04];
  const bPos = [], bIdx = [];
  for (let i = 0; i < stationsZ.length; i++) {
    const z = stationsZ[i] * bLen;
    const w = widths[i];
    const hRim = 0.62 + (Math.abs(stationsZ[i]) > 0.8 ? 0.14 : 0);
    const wBot = w * 0.62;
    // 4 points per ring: left rim, left floor, right floor, right rim
    bPos.push(-w, hRim, z, -wBot, 0.06, z, wBot, 0.06, z, w, hRim, z);
    if (i < stationsZ.length - 1) {
      const a = i * 4, b = (i + 1) * 4;
      // Left side, bottom, right side
      bIdx.push(a, a + 1, b, b, a + 1, b + 1);
      bIdx.push(a + 1, a + 2, b + 1, b + 1, a + 2, b + 2);
      bIdx.push(a + 2, a + 3, b + 2, b + 2, a + 3, b + 3);
    }
  }
  const shellGeo = new THREE.BufferGeometry();
  shellGeo.setAttribute('position', new THREE.Float32BufferAttribute(bPos, 3));
  shellGeo.setIndex(bIdx);
  shellGeo.computeVertexNormals();
  const outerHull = new THREE.Mesh(shellGeo, hullOuterMat); outerHull.castShadow = true; outerHull.receiveShadow = true;
  const innerHull = new THREE.Mesh(shellGeo, hullInnerMat);
  // Subtle lower teal keel band trim
  const keelBand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, bLen * 1.9), keelMat);
  keelBand.position.set(0, 0.05, 0);
  // Floorboards & two wooden cross benches (couple sits on rear bench!)
  const floorDeck = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 2.55), plankSeatMat);
  floorDeck.position.set(0, 0.12, 0);
  const rearSeat = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.1, 0.56), plankSeatMat);
  rearSeat.position.set(0, 0.34, -0.58);
  const frontSeat = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.1, 0.44), plankSeatMat);
  frontSeat.position.set(0, 0.34, 0.65);
  boat.add(outerHull, innerHull, keelBand, floorDeck, rearSeat, frontSeat);

  // Evenly spaced tiny white glowing rim bulbs along BOTH gunwales (exact boat_1/2/3.jpg!)
  const rimBulbMat = new THREE.MeshBasicMaterial({ color: 0xf4f7f5 });
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const z = (t * 2 - 1) * bLen * 0.92;
    const w = Math.sin(t * Math.PI) * 1.02 + 0.05;
    const y = 0.64 + Math.pow(Math.abs(t * 2 - 1), 2.5) * 0.12;
    for (const side of [-1, 1]) {
      boat.add(new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 8), rimBulbMat).translateX(side * w).translateY(y).translateZ(z));
    }
  }

  // Two slender warm wood light poles + draped glowing warm festoon bulbs (exact boat_1/2/3.jpg!)
  for (const px of [-0.94, 0.94]) {
    boat.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.18, 8), woodMat).translateX(px).translateY(1.48).translateZ(-0.22));
    boat.add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfff6d8 })).translateX(px).translateY(2.6).translateZ(-0.22));
    addHalo(boat, px, 2.6, -0.22, 1.15, 0xffe4aa, 0.52);
  }
  const bCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.94, 2.5, -0.22), new THREE.Vector3(0, 2.02, -0.22), new THREE.Vector3(0.94, 2.5, -0.22)]);
  boat.add(new THREE.Mesh(new THREE.TubeGeometry(bCurve, 10, 0.015, 4, false), darkMat));
  for (let i = 1; i <= 5; i++) {
    const bp = bCurve.getPoint(i / 6);
    boat.add(new THREE.Mesh(new THREE.SphereGeometry(0.088, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfff4d4 })).translateX(bp.x).translateY(bp.y).translateZ(bp.z));
    addHalo(boat, bp.x, bp.y, bp.z, 1.05, 0xffe2a2, 0.58);
  }
  scene.add(boat);
  animated.boat = boat;
  addHotspot({ id: 'boat', pos: [Math.cos(boatAng) * (dockEndR - 2.6), 0, Math.sin(boatAng) * (dockEndR - 2.6)], radius: 3.6, icon: 'boat', label: 'Sail the bay' });

  return { hotspots, animated, refreshPhotos, occluders };
}