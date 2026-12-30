import * as THREE from 'three';
import { coastRadius, POS } from './islandLayout.js';
import { resolvePhotoUrl } from '../data/config.js';
import {
  createCobbleTexture,
  createGlowTexture,
  createGrassTexture,
  createSandTexture,
  createWoodTexture,
} from './textures.js';

function makeStarMesh(size = 0.34, mat) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? size : size * 0.44;
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
  geo.center();
  return new THREE.Mesh(geo, mat);
}

export function makeReadableSign(canvas, width, height) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
  const grp = new THREE.Group();
  const front = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  back.rotation.y = Math.PI;
  back.position.z = -0.02;
  grp.add(front, back);
  return { group: grp, tex };
}

// Crisp faceted low-poly drooping palm frond (casts wide star-like palm shadows on sand!)
function makePalmFrondGeometry() {
  const geo = new THREE.PlaneGeometry(1.12, 3.35, 2, 7);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = Math.max(0, pos.getY(i) + 1.675);
    const t = Math.max(0, Math.min(1, y / 3.35));
    const widthScale = Math.sin(Math.pow(t, 0.65) * Math.PI) * 1.15;
    pos.setX(i, x * widthScale);
    pos.setZ(i, -Math.pow(t, 1.78) * 1.38 - Math.abs(x) * 0.22);
    pos.setY(i, y);
  }
  geo.computeVertexNormals();
  return geo;
}

// Striped gable cottage roof canvas texture
function makeStripedTexture(colA, colB, stripes = 10) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d');
  const w = 256 / stripes;
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = i % 2 === 0 ? colA : colB;
    g.fillRect(i * w, 0, w, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Clean 3-blade stylized grass tuft matching frame_02/13/17/18
function makeGrassTuft(mat) {
  const g = new THREE.Group();
  const configs = [
    { x: 0, rz: 0, rx: 0.08, h: 0.56, r: 0.075 },
    { x: -0.09, rz: 0.34, rx: 0.05, h: 0.44, r: 0.065 },
    { x: 0.09, rz: -0.32, rx: -0.05, h: 0.46, r: 0.065 },
    { x: 0.02, rz: 0.14, rx: -0.22, h: 0.38, r: 0.06 },
  ];
  for (const cf of configs) {
    const blade = new THREE.Mesh(new THREE.ConeGeometry(cf.r, cf.h, 3), mat);
    blade.position.set(cf.x, cf.h * 0.44, 0);
    blade.rotation.set(cf.rx, cf.x * 4, cf.rz);
    g.add(blade);
  }
  return g;
}

// Tapered dark globe lamp post with soft white-gold bulb (exact match to frame_02/10/13/14/21!)
function makeLampPost(addHalo, basePostColor, baseBulbColor, x, z) {
  const grp = new THREE.Group();
  grp.position.set(x, 0, z);
  const postMat = new THREE.MeshStandardMaterial({ color: basePostColor, roughness: 0.6, transparent: true, opacity: 1 });
  const bulbMat = new THREE.MeshBasicMaterial({ color: baseBulbColor, transparent: true, opacity: 1 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.18, 10), postMat);
  base.position.y = 0.09;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.092, 2.38, 10), postMat);
  shaft.position.y = 1.28;
  shaft.castShadow = true;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.075, 0.14, 10), postMat);
  neck.position.y = 2.45;
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 14), bulbMat);
  globe.position.y = 2.7;
  grp.add(base, shaft, neck, globe);
  const halo = addHalo(grp, 0, 2.7, 0, 1.9, 0xffe8ba, 0.42);
  grp.userData.occluder = {
    kind: 'fade',
    x,
    z,
    radius: 0.85,
    topY: 3.1,
    mats: [
      { mat: postMat, base: 1.0 },
      { mat: bulbMat, base: 1.0 },
      { mat: halo.material, base: 0.42 },
    ],
  };
  return grp;
}

export function buildIslandEnvironment(scene, cfg) {
  const glowTex = createGlowTexture();
  const refs = {
    water: null,
    waterMat: null,
    skyMat: null,
    stars: null,
    moon: null,
    sun: null,
    ambientLight: null,
    moonLight: null,
    clockHandHour: null,
    clockHandMin: null,
    clockBall: null,
    clockBallLight: null,
    clockStarMats: [],
    photoHeartGroup: null,
    photoHeartBaseY: 7.8,
    yearSignMesh: null,
    yearSignTex: null,
    palmCrowns: [],
    shimmerHalos: [],
    occluders: [],
    glowTex,
    rebuildMosaic: null,
    spawnPhotoHeart: null,
    setYearSign: null,
    lightClockStars: null,
  };

  const addHalo = (parent, x, y, z, size = 1.0, color = 0xffe3a8, opacity = 0.4) => {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    sp.position.set(x, y, z);
    sp.scale.set(size, size, 1);
    parent.add(sp);
    refs.shimmerHalos.push({ sprite: sp, base: opacity, phase: Math.random() * Math.PI * 2 });
    return sp;
  };

  // Soft warm glow pool beneath key fixtures
  const addGroundGlow = (x, z, radius = 3.8, color = 0xffd28a, opacity = 0.12) => {
    const disc = new THREE.Mesh(
      new THREE.PlaneGeometry(radius * 2, radius * 2),
      new THREE.MeshBasicMaterial({
        map: glowTex,
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.set(x, 0.08, z);
    scene.add(disc);
  };

  // ===== Soft Twilight Blue Sky Dome (matching frame_01/09/13/16!) =====
  const skyGeo = new THREE.SphereGeometry(180, 36, 22);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color('#131b4a') },
      uMid: { value: new THREE.Color('#222e66') },
      uHorizon: { value: new THREE.Color('#39467a') },
    },
    vertexShader: `varying vec3 vPos; void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon; varying vec3 vPos;
      void main() {
        float h = normalize(vPos).y;
        vec3 col = mix(uHorizon, uMid, smoothstep(-0.06, 0.24, h));
        col = mix(col, uTop, smoothstep(0.22, 0.78, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  scene.add(new THREE.Mesh(skyGeo, skyMat));
  refs.skyMat = skyMat;

  // Crisp delicate stars
  const starCount = 1350;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 0.84 + 0.08);
    const r = 148;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  refs.stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xfff8ec, size: 0.56, transparent: true, opacity: 0.88 }));
  scene.add(refs.stars);

  // Soft Glowing Crescent Moon
  const moonGroup = new THREE.Group();
  moonGroup.position.set(24, 22, -68);
  const mHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTex, color: 0xfff2d2, transparent: true, opacity: 0.36, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  mHalo.scale.set(20, 20, 1);
  moonGroup.add(mHalo);

  const mCanvas = document.createElement('canvas'); mCanvas.width = 256; mCanvas.height = 256;
  const mc = mCanvas.getContext('2d');
  mc.fillStyle = '#fff9eb';
  mc.beginPath(); mc.arc(128, 128, 72, 0, Math.PI * 2); mc.fill();
  mc.globalCompositeOperation = 'destination-out';
  mc.beginPath(); mc.arc(162, 106, 62, 0, Math.PI * 2); mc.fill();
  const moonDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(mCanvas), transparent: true, depthWrite: false }));
  moonDisc.scale.set(8.6, 8.6, 1);
  moonGroup.add(moonDisc);
  scene.add(moonGroup);
  refs.moon = moonGroup;

  // Rising Sun (dawn finale — bright glowing white-gold orb in frame_22!)
  const sunGroup = new THREE.Group();
  const sun = new THREE.Mesh(new THREE.SphereGeometry(9.6, 28, 28), new THREE.MeshBasicMaterial({ color: 0xfffdf6 }));
  sunGroup.add(sun);
  addHalo(sunGroup, 0, 0, 0, 36, 0xfff0d4, 0.52);
  sunGroup.position.set(112, -16, 0);
  scene.add(sunGroup);
  refs.sun = sunGroup;

  // Soft rolling twilight horizon hills (matching frame_01/09/16 — smooth rounded ridges!)
  const hillMat = new THREE.MeshBasicMaterial({ color: '#1b2654', transparent: true, opacity: 0.72 });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const dist = 122 + (i % 3) * 14;
    const hill = new THREE.Mesh(new THREE.SphereGeometry(30 + (i % 3) * 11, 20, 14), hillMat);
    hill.position.set(Math.cos(a) * dist, -12 + (i % 2) * 2.5, Math.sin(a) * dist);
    hill.scale.set(2.1, 0.48 + (i % 3) * 0.1, 0.75);
    hill.lookAt(0, hill.position.y, 0);
    scene.add(hill);
  }
  const cityPos = new Float32Array(180 * 3);
  for (let i = 0; i < 180; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 104 + Math.random() * 14;
    cityPos[i * 3] = Math.cos(a) * r;
    cityPos[i * 3 + 1] = 0.4 + Math.random() * 1.4;
    cityPos[i * 3 + 2] = Math.sin(a) * r;
  }
  const cityGeo = new THREE.BufferGeometry();
  cityGeo.setAttribute('position', new THREE.BufferAttribute(cityPos, 3));
  scene.add(new THREE.Points(cityGeo, new THREE.PointsMaterial({ color: 0xffebb8, size: 0.48, transparent: true, opacity: 0.65 })));

  // ===== BRIGHT, SOFT, DREAMY MOONLIT LIGHTING (exact match to real video!) =====
  const hemi = new THREE.HemisphereLight(0xb8c8f5, 0x6f8264, 1.42);
  scene.add(hemi);
  refs.ambientLight = hemi;

  // Clean crisp overhead moonlight creating the gorgeous star-shaped palm shadows on sand!
  const moonLight = new THREE.DirectionalLight(0xfff1dc, 1.18);
  moonLight.position.set(18, 36, 18);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.camera.near = 6;
  moonLight.shadow.camera.far = 115;
  const sc = 38;
  moonLight.shadow.camera.left = -sc;
  moonLight.shadow.camera.right = sc;
  moonLight.shadow.camera.top = sc;
  moonLight.shadow.camera.bottom = -sc;
  moonLight.shadow.bias = -0.0005;
  moonLight.shadow.radius = 2.2;
  scene.add(moonLight);
  refs.moonLight = moonLight;

  // Gentle warm practical pools without overexposing
  const addWarmPool = (x, y, z, intensity, dist, groundRad = 0) => {
    const pt = new THREE.PointLight(0xffd28e, intensity, dist, 1.6);
    pt.position.set(x, y, z);
    scene.add(pt);
    if (groundRad > 0) addGroundGlow(x, z, groundRad, 0xffd592, 0.11);
  };
  addWarmPool(0, 5.2, 4.5, 2.0, 22, 6.2);
  addWarmPool(0, 3.8, 12.2, 1.6, 14, 3.8);
  addWarmPool(0, 3.8, 17.5, 1.6, 14, 3.8);
  addWarmPool(POS.balloon[0], 3.5, POS.balloon[2], 1.3, 12, 3.2);
  addWarmPool(POS.tea[0], 2.5, POS.tea[2] + 0.8, 1.5, 12, 3.0);
  addWarmPool(POS.booth[0], 2.6, POS.booth[2] + 0.8, 1.5, 12, 3.0);
  addWarmPool(POS.lanterns[0], 2.2, POS.lanterns[2], 1.8, 12, 3.5);

  // ===== Bright Turquoise-to-Navy Ocean Shader with Crisp White Shoreline Foam =====
  const oceanGeo = new THREE.PlaneGeometry(340, 340, 64, 64);
  oceanGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color('#1a3366') },
      uShallow: { value: new THREE.Color('#428ea8') },
      uFoam: { value: new THREE.Color('#e8f4fa') },
      uLightDir: { value: new THREE.Vector3(0.38, 0.34, -0.86).normalize() },
      uSunColor: { value: new THREE.Color('#fff2d4') },
    },
    vertexShader: `
      uniform float uTime; varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        wp.y += sin(wp.x * 0.16 + uTime * 0.85) * 0.08 + cos(wp.z * 0.15 + uTime * 0.72) * 0.07;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uFoam;
      uniform vec3 uLightDir; uniform vec3 uSunColor; varying vec3 vWorldPos;
      void main() {
        float dist = length(vWorldPos.xz);
        float coastR = 24.4 + sin(atan(vWorldPos.z, vWorldPos.x) * 3.0 + 0.4) * 0.9 + cos(atan(vWorldPos.z, vWorldPos.x) * 5.0 - 0.7) * 0.55;
        float shore = 1.0 - smoothstep(coastR - 0.5, coastR + 6.5, dist);
        vec3 col = mix(uDeep, uShallow, shore * 0.92);

        float w1 = sin(vWorldPos.x * 0.42 + uTime * 0.9 + sin(vWorldPos.z * 0.28) * 1.3);
        float w2 = cos(vWorldPos.z * 0.48 - uTime * 0.75 + cos(vWorldPos.x * 0.32) * 1.1);
        float w3 = sin((vWorldPos.x + vWorldPos.z) * 0.65 + uTime * 1.1) * 0.5;
        vec3 N = normalize(vec3((w1 + w3) * 0.038, 1.0, (w2 - w3) * 0.038));

        float foamWave = abs(dist - (coastR + 0.35 + sin(uTime * 1.3 + atan(vWorldPos.z, vWorldPos.x) * 4.0) * 0.22));
        float foam = smoothstep(0.68, 0.08, foamWave);
        col = mix(col, uFoam, foam * 0.72);

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 H = normalize(uLightDir + V);
        float spec = pow(max(dot(N, H), 0.0), 48.0);
        col += uSunColor * spec * 0.18;

        float fade = smoothstep(48.0, 155.0, dist);
        col = mix(col, vec3(0.18, 0.24, 0.46), fade * 0.55);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const water = new THREE.Mesh(oceanGeo, waterMat);
  water.position.y = -0.35;
  scene.add(water);
  refs.water = water;
  refs.waterMat = waterMat;

  // ===== Island Terrain (Pale Cream Sand & Soft Pastel Sage Grass!) =====
  const makeOrganicDisc = (radiusScale, y, mat) => {
    const shape = new THREE.Shape();
    const segs = 80;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const r = coastRadius(a) * radiusScale;
      if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.9, bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.4, bevelSegments: 4 });
    geo.rotateX(Math.PI / 2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = y;
    mesh.receiveShadow = true;
    return mesh;
  };
  const sandMat = new THREE.MeshStandardMaterial({ map: createSandTexture(), color: 0xe6dfd0, roughness: 0.94 });
  const grassMat = new THREE.MeshStandardMaterial({ map: createGrassTexture(), color: 0x89ab78, roughness: 0.95 });
  scene.add(makeOrganicDisc(1.02, -0.27, sandMat));
  scene.add(makeOrganicDisc(0.77, -0.21, grassMat));

  // ===== Central Plaza + Segmented Teal-Blue Concentric Tile Ring (exact match to frame_18/19/21!) =====
  const plaza = new THREE.Mesh(
    new THREE.CylinderGeometry(7.35, 7.55, 0.08, 64),
    new THREE.MeshStandardMaterial({ color: 0xe5dfd4, roughness: 0.88 })
  );
  plaza.position.y = 0.025;
  plaza.receiveShadow = true;
  scene.add(plaza);

  const ringTileMat = new THREE.MeshStandardMaterial({ color: 0x5c8b9e, roughness: 0.72 });
  const ringCount = 40;
  for (let i = 0; i < ringCount; i++) {
    const a = (i / ringCount) * Math.PI * 2;
    const tile = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.025, 0.56), ringTileMat);
    tile.position.set(Math.cos(a) * 5.85, 0.072, Math.sin(a) * 5.85);
    tile.rotation.y = -a + Math.PI / 2;
    tile.receiveShadow = true;
    scene.add(tile);
  }
  const innerGoldRing = new THREE.Mesh(
    new THREE.RingGeometry(4.15, 4.32, 64),
    new THREE.MeshBasicMaterial({ color: 0xe7d6a0, side: THREE.DoubleSide })
  );
  innerGoldRing.rotation.x = -Math.PI / 2;
  innerGoldRing.position.y = 0.072;
  scene.add(innerGoldRing);

  // ===== Clean Cream Rounded Cobblestone Paths =====
  const cobTex = createCobbleTexture(1.3, 4.5);
  const pathMat = new THREE.MeshStandardMaterial({ map: cobTex, color: 0xe6dfd3, roughness: 0.9, side: THREE.DoubleSide });
  const addCurvedPath = (pts, width = 2.0) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0.055, z)));
    const segs = 30;
    const positions = [], uvs = [], indices = [];
    const len = curve.getLength();
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const p = curve.getPoint(t);
      const tan = curve.getTangent(t);
      const norm = new THREE.Vector3(-tan.z, 0, tan.x).normalize();
      const hw = width / 2;
      positions.push(p.x - norm.x * hw, p.y, p.z - norm.z * hw);
      positions.push(p.x + norm.x * hw, p.y, p.z + norm.z * hw);
      uvs.push(0, t * (len / 4.2));
      uvs.push(1, t * (len / 4.2));
      if (i < segs) { const b = i * 2; indices.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, pathMat);
    mesh.receiveShadow = true;
    scene.add(mesh);
  };
  addCurvedPath([[0, 6.2], [0, 14.5], [0, 21.8]], 3.6);
  addCurvedPath([[0, -6.2], [-4, -10.5], [POS.tea[0], POS.tea[2] + 0.8]], 1.85);
  addCurvedPath([[0, -6.2], [3.5, -10.5], [POS.booth[0], POS.booth[2] + 1.0]], 1.85);
  addCurvedPath([[-6.2, 0], [-10.5, -3.5], [POS.balloon[0], POS.balloon[2]]], 1.85);
  addCurvedPath([[-6.2, 2], [-10.5, 3.8], [POS.dance[0], POS.dance[2]]], 1.9);
  addCurvedPath([[6.2, 0], [13.5, 0], [POS.pierStart[0], POS.pierStart[2]]], 2.2);
  addCurvedPath([[5.8, 3.2], [9.5, 7.2], [POS.bonfire[0], POS.bonfire[2]]], 1.75);
  addCurvedPath([[-4.8, 5.2], [-10.2, 8.8], [POS.fireworks[0], POS.fireworks[2]]], 1.65);
  addCurvedPath([[5.8, -2.5], [10.5, -4.5], [POS.quiz[0], POS.quiz[2]]], 1.65);
  addCurvedPath([[12.8, 9.2], [16.2, 11.2], [POS.boat[0] - 2.6, POS.boat[2] - 1.6]], 1.55);

  // Soft entrance stepping stones
  const stepMat = new THREE.MeshStandardMaterial({ map: cobTex, color: 0xe2dbcf, roughness: 0.92 });
  [
    [-1.15, 22.15, 0.72, 0.48], [0.05, 22.25, 0.85, 0.52], [1.22, 22.1, 0.68, 0.46],
    [-0.65, 22.8, 0.62, 0.42], [0.65, 22.9, 0.7, 0.45],
  ].forEach(([sx, sz, rx, rz]) => {
    const stone = new THREE.Mesh(new THREE.CylinderGeometry(rx, rx * 1.06, 0.06, 12), stepMat);
    stone.position.set(sx, 0.045, sz);
    stone.scale.set(1, 1, rz / rx);
    stone.receiveShadow = true;
    scene.add(stone);
  });

  // ===== Draped Warm Fairy-Light Festoons & Pastel Bunting on White Poles + Teal Hex Bases! =====
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfff4d8 });
  const wireMat = new THREE.MeshBasicMaterial({ color: 0x5c6275 });
  const addStringLine = (a, b, sag = 0.68, bulbs = 7, bunting = false, haloSize = 0.72) => {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const p = new THREE.Vector3().lerpVectors(a, b, t);
      p.y -= Math.sin(t * Math.PI) * sag;
      pts.push(p);
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.015, 4, false), wireMat));
    for (let i = 1; i < bulbs; i++) {
      const p = curve.getPoint(i / bulbs);
      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), bulbMat);
      glow.position.copy(p);
      scene.add(glow);
      if (haloSize > 0) addHalo(scene, p.x, p.y, p.z, haloSize, 0xffe09c, 0.42);
      if (bunting) {
        const flagCols = [0xc94f62, 0x456e9c, 0xe8cd78, 0x3b8f82, 0xe6dfd0];
        const flag = new THREE.Mesh(
          new THREE.ConeGeometry(0.14, 0.28, 3),
          new THREE.MeshBasicMaterial({ color: flagCols[i % flagCols.length], side: THREE.DoubleSide })
        );
        flag.position.set(p.x, p.y - 0.28, p.z);
        flag.rotation.x = Math.PI;
        scene.add(flag);
      }
    }
  };

  const poleCreamMat = new THREE.MeshStandardMaterial({ color: 0xede8df, roughness: 0.64 });
  const hexBaseMat = new THREE.MeshStandardMaterial({ color: 0x3a6f78, roughness: 0.6 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xdab45c, roughness: 0.34, metalness: 0.56 });
  const addFestoonPole = (x, z, h = 4.25) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.082, h, 10), poleCreamMat);
    pole.position.set(x, h / 2, z); pole.castShadow = true;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.22, 6), hexBaseMat);
    base.position.set(x, 0.11, z);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.125, 10, 10), goldMat);
    cap.position.set(x, h + 0.04, z);
    scene.add(pole, base, cap);
  };

  const laneZ = [16.5, 13.0, 9.5, 6.0];
  laneZ.forEach((z) => {
    addFestoonPole(-3.35, z, 4.2);
    addFestoonPole(3.35, z, 4.2);
    addStringLine(new THREE.Vector3(-3.35, 3.98, z), new THREE.Vector3(3.35, 3.98, z), 0.72, 8, true, 0.72);
  });
  for (let i = 0; i < laneZ.length - 1; i++) {
    addStringLine(new THREE.Vector3(-3.35, 3.98, laneZ[i]), new THREE.Vector3(-3.35, 3.98, laneZ[i + 1]), 0.4, 5, false, 0.62);
    addStringLine(new THREE.Vector3(3.35, 3.98, laneZ[i]), new THREE.Vector3(3.35, 3.98, laneZ[i + 1]), 0.4, 5, false, 0.62);
  }
  const plazaPoles = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.52;
    const px = Math.cos(a) * 6.95, pz = Math.sin(a) * 6.95;
    addFestoonPole(px, pz, 4.1);
    plazaPoles.push(new THREE.Vector3(px, 3.92, pz));
    addStringLine(new THREE.Vector3(px, 3.92, pz), new THREE.Vector3(Math.cos(a) * 2.1, 3.65, Math.sin(a) * 2.1), 0.62, 6, i % 2 === 0, 0.66);
  }
  for (let i = 0; i < plazaPoles.length; i++) {
    addStringLine(plazaPoles[i], plazaPoles[(i + 1) % plazaPoles.length], 0.56, 7, true, 0.6);
  }

  // Dark tapered globe lamp posts matching frame_02/10/13/14/21!
  const lampBulbMat = new THREE.MeshBasicMaterial({ color: 0xfff8e6 });
  [
    [-4.3, 18.8], [4.3, 18.8],
    [-4.4, 11.4], [4.4, 11.4],
    [-8.6, 5.2], [8.8, 4.8],
    [-8.2, -5.8], [5.8, -11.6],
    [-3.4, -12.8], [16.5, -2.5], [16.5, 2.5],
    [10.2, 6.2], [9.6, 12.2],
  ].forEach(([lx, lz]) => {
    const lp = makeLampPost(addHalo, 0x353c4f, 0xfff8e6, lx, lz);
    scene.add(lp);
    refs.occluders.push(lp.userData.occluder);
  });

  // ===== Sculpted Central Clock Tower (exact match to frame_01/14/19/20!) =====
  const tower = new THREE.Group();
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf0eae0, roughness: 0.78 });
  const tealRoofMat = new THREE.MeshStandardMaterial({ color: 0x246266, roughness: 0.62 });

  const step1 = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.95, 0.24, 4), creamMat);
  step1.position.y = 0.12; step1.rotation.y = Math.PI / 4; step1.receiveShadow = true;
  const step2 = new THREE.Mesh(new THREE.CylinderGeometry(2.38, 2.58, 0.24, 4), creamMat);
  step2.position.y = 0.36; step2.rotation.y = Math.PI / 4; step2.receiveShadow = true;
  const tealPlinth = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.42, 3.26), tealRoofMat);
  tealPlinth.position.y = 0.68;
  const goldBand = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.1, 3.32), goldMat);
  goldBand.position.y = 0.92;
  tower.add(step1, step2, tealPlinth, goldBand);

  const tBase = new THREE.Mesh(new THREE.CylinderGeometry(1.88, 2.28, 3.0, 4), creamMat);
  tBase.position.y = 2.42; tBase.rotation.y = Math.PI / 4; tBase.castShadow = true; tBase.receiveShadow = true;
  tower.add(tBase);

  // Warm arched brown wood door + gold doorknob (frame_19)
  const door = new THREE.Mesh(new THREE.CapsuleGeometry(0.56, 0.95, 6, 14), new THREE.MeshStandardMaterial({ color: 0x6b4128, roughness: 0.78 }));
  door.position.set(0, 1.56, 1.48); door.scale.z = 0.24;
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), goldMat);
  knob.position.set(0.36, 1.52, 1.62);
  tower.add(door, knob);

  // Warm glowing side windows on the tower shaft (frame_14/19)
  const sideWinMat = new THREE.MeshBasicMaterial({ color: 0xfff0c8 });
  for (const [wx, wz, ry] of [[1.48, 0, Math.PI / 2], [-1.48, 0, -Math.PI / 2], [0, -1.48, Math.PI]]) {
    const sw = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.85), sideWinMat);
    sw.position.set(wx, 2.55, wz); sw.rotation.y = ry;
    tower.add(sw);
  }

  const subTrim = new THREE.Mesh(new THREE.BoxGeometry(3.52, 0.22, 3.52), tealRoofMat); subTrim.position.y = 3.88;
  const trim1 = new THREE.Mesh(new THREE.BoxGeometry(3.82, 0.22, 3.82), goldMat); trim1.position.y = 4.08;
  const tTop = new THREE.Mesh(new THREE.BoxGeometry(3.38, 3.1, 3.38), creamMat); tTop.position.y = 5.72; tTop.castShadow = true;
  const trim2 = new THREE.Mesh(new THREE.BoxGeometry(3.78, 0.22, 3.78), goldMat); trim2.position.y = 7.34;
  tower.add(subTrim, trim1, tTop, trim2);

  const faceCanvas = document.createElement('canvas'); faceCanvas.width = 512; faceCanvas.height = 512;
  const fg = faceCanvas.getContext('2d');
  fg.fillStyle = '#f8f2e4';
  fg.beginPath(); fg.arc(256, 256, 240, 0, Math.PI * 2); fg.fill();
  fg.lineWidth = 20; fg.strokeStyle = '#c9a148'; fg.stroke();
  fg.fillStyle = '#2d3142'; fg.font = 'bold 46px Georgia, serif'; fg.textAlign = 'center'; fg.textBaseline = 'middle';
  for (let n = 1; n <= 12; n++) { const a = (n / 12) * Math.PI * 2 - Math.PI / 2; fg.fillText(String(n), 256 + Math.cos(a) * 168, 256 + Math.sin(a) * 168); }
  const faceTex = new THREE.CanvasTexture(faceCanvas); faceTex.colorSpace = THREE.SRGBColorSpace;
  const faceMat = new THREE.MeshStandardMaterial({ map: faceTex, emissive: 0xffeec6, emissiveMap: faceTex, emissiveIntensity: 0.22, roughness: 0.55 });
  [[0, 0, 0, 5.74, 1.72], [0, Math.PI, 0, 5.74, -1.72], [0, Math.PI / 2, 1.72, 5.74, 0], [0, -Math.PI / 2, -1.72, 5.74, 0]].forEach(([rx, ry, px, py, pz]) => {
    const f = new THREE.Mesh(new THREE.CircleGeometry(1.18, 48), faceMat); f.position.set(px, py, pz); f.rotation.set(rx, ry, 0); tower.add(f);
  });

  const hPivot = new THREE.Group(); hPivot.position.set(0, 5.74, 1.78);
  hPivot.add(new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.56, 0.05), new THREE.MeshBasicMaterial({ color: 0x241d18 })).translateY(0.24));
  const mPivot = new THREE.Group(); mPivot.position.set(0, 5.74, 1.81);
  mPivot.add(new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.84, 0.05), new THREE.MeshBasicMaterial({ color: 0xc93a49 })).translateY(0.37));
  const centerPin = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12), goldMat);
  centerPin.rotation.x = Math.PI / 2; centerPin.position.set(0, 5.74, 1.82);
  tower.add(hPivot, mPivot, centerPin);
  refs.clockHandHour = hPivot; refs.clockHandMin = mPivot;

  for (let i = 0; i < 5; i++) {
    const t = (i - 2) / 2;
    const sm = new THREE.MeshStandardMaterial({ color: 0x9aa2b2, emissive: 0xffe8a6, emissiveIntensity: 0.14, roughness: 0.35 });
    const st = makeStarMesh(0.34, sm); st.position.set(t * 1.56, 7.12 - Math.abs(t) * 0.48, 1.8);
    tower.add(st); refs.clockStarMats.push(sm);
  }
  refs.lightClockStars = (count) => { refs.clockStarMats.forEach((m, i) => { if (i < count) { m.color.set(0xfffdf2); m.emissive.set(0xffe69c); m.emissiveIntensity = 1.4; } }); };

  const cupola = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.7, 2.3), creamMat); cupola.position.y = 7.78;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.68, 2.15, 4), tealRoofMat); roof.position.y = 9.15; roof.rotation.y = Math.PI / 4; roof.castShadow = true;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 7.2, 10), goldMat); pole.position.y = 13.4;
  const apex = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfff9e6 })); apex.position.y = 17.0;
  addHalo(tower, 0, 17.0, 0, 2.2, 0xffecba, 0.65);
  tower.add(cupola, roof, pole, apex);

  // Glowing Photo-Mosaic Ball on tall spire (exact frame_01 hero!)
  const mosaicCanvas = document.createElement('canvas'); mosaicCanvas.width = 512; mosaicCanvas.height = 256;
  const mg = mosaicCanvas.getContext('2d');
  const mosaicTex = new THREE.CanvasTexture(mosaicCanvas); mosaicTex.colorSpace = THREE.SRGBColorSpace;
  const ball = new THREE.Mesh(new THREE.SphereGeometry(2.2, 32, 24), new THREE.MeshStandardMaterial({ map: mosaicTex, emissiveMap: mosaicTex, emissive: 0xffffff, emissiveIntensity: 0.36, roughness: 0.38 }));
  ball.position.y = 14.8;
  ball.add(new THREE.Mesh(new THREE.SphereGeometry(2.22, 14, 10), new THREE.MeshBasicMaterial({ color: 0xfff0c8, wireframe: true, transparent: true, opacity: 0.3 })));
  addHalo(ball, 0, 0, 0, 6.2, 0xffe4aa, 0.28);
  const ballLight = new THREE.PointLight(0xffe6aa, 1.5, 24); ball.add(ballLight);
  tower.add(ball);
  refs.clockBall = ball; refs.clockBallLight = ballLight;

  refs.rebuildMosaic = (newCfg) => {
    mg.fillStyle = '#36446b'; mg.fillRect(0, 0, 512, 256);
    const cols = 8, rows = 4, tw = 512 / cols, th = 256 / rows;
    for (let i = 0; i < cols * rows; i++) {
      const pIdx = i % newCfg.photos.length;
      const img = new Image(); img.crossOrigin = 'anonymous';
      img.onload = () => { mg.drawImage(img, (i % cols) * tw + 2, Math.floor(i / cols) * th + 2, tw - 4, th - 4); mosaicTex.needsUpdate = true; };
      img.src = resolvePhotoUrl(newCfg.photos[pIdx], pIdx);
    }
  };
  refs.rebuildMosaic(cfg);

  // Midnight Floating 18-Polaroid Photo Heart (exact match to frame_20!)
  refs.spawnPhotoHeart = (newCfg) => {
    if (refs.photoHeartGroup) tower.remove(refs.photoHeartGroup);
    const gWrap = new THREE.Group(); gWrap.position.set(0, refs.photoHeartBaseY, 2.85);
    const loader = new THREE.TextureLoader();
    for (let i = 0; i < 18; i++) {
      const t = (i / 18) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3) * 0.29;
      const hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.25;
      const card = new THREE.Group();
      const bg = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 1.26), new THREE.MeshBasicMaterial({ color: 0xf7f2e8, side: THREE.DoubleSide }));
      const pMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
      const pIdx = i % newCfg.photos.length;
      loader.load(resolvePhotoUrl(newCfg.photos[pIdx], pIdx), (tex) => { tex.colorSpace = THREE.SRGBColorSpace; pMat.map = tex; pMat.needsUpdate = true; });
      card.add(bg, new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.98), pMat).translateY(0.08).translateZ(0.02));
      card.position.set(hx, hy, (i % 2) * 0.14);
      card.rotation.z = (Math.random() - 0.5) * 0.18;
      gWrap.add(card);
    }
    tower.add(gWrap); refs.photoHeartGroup = gWrap;
  };

  const yCanvas = document.createElement('canvas'); yCanvas.width = 512; yCanvas.height = 128;
  refs.yearSignTex = new THREE.CanvasTexture(yCanvas);
  const ySign = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.05), new THREE.MeshBasicMaterial({ map: refs.yearSignTex, transparent: true }));
  ySign.position.set(0, 7.6, 2.2); ySign.visible = false;
  tower.add(ySign); refs.yearSignMesh = ySign;
  refs.setYearSign = (yr) => {
    const yg = yCanvas.getContext('2d'); yg.clearRect(0, 0, 512, 128);
    yg.font = 'bold 88px Georgia, serif'; yg.textAlign = 'center'; yg.textBaseline = 'middle';
    yg.fillStyle = '#fff0c4'; yg.fillText(String(yr), 256, 68);
    refs.yearSignTex.needsUpdate = true;
  };
  refs.setYearSign(cfg.year);
  scene.add(tower);
  refs.occluders.push({ kind: 'solid', x: 0, z: 0, radius: 2.35, topY: 10.5 });

  // ===== Entrance Gate with FULL CURVED PASTEL BALLOON ARCH + 2026 inside! (exact frame_01!) =====
  const gate = new THREE.Group(); gate.position.set(POS.gate[0], 0, POS.gate[2]);
  const sCan = document.createElement('canvas'); sCan.width = 64; sCan.height = 256;
  const sg = sCan.getContext('2d');
  for (let i = 0; i < 8; i++) { sg.fillStyle = i % 2 === 0 ? '#2f6a74' : '#efe9de'; sg.fillRect(0, i * 32, 64, 32); }
  const stripeTex = new THREE.CanvasTexture(sCan);
  const archMatsLeft = [];
  const archMatsRight = [];
  for (const sx of [-3.15, 3.15]) {
    const bMat = new THREE.MeshStandardMaterial({ color: 0xf0eae0, roughness: 0.78, transparent: true, opacity: 1 });
    const pMat = new THREE.MeshStandardMaterial({ map: stripeTex, roughness: 0.62, transparent: true, opacity: 1 });
    gate.add(new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 0.42, 18), bMat).translateX(sx).translateY(0.21));
    gate.add(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 3.2, 14), pMat).translateX(sx).translateY(1.6));
    const list = sx < 0 ? archMatsLeft : archMatsRight;
    list.push({ mat: bMat, base: 1.0 }, { mat: pMat, base: 1.0 });
  }

  // Full rainbow pastel balloon arch curving completely over the entrance path!
  const archCols = [0xe8d98d, 0xce6a7c, 0x627ab5, 0x45928d, 0xf2ece1, 0x9b5a7c, 0xd8a85c];
  const archCount = 26;
  for (let i = 0; i <= archCount; i++) {
    const t = i / archCount;
    const ang = Math.PI - t * Math.PI;
    const ax = Math.cos(ang) * 3.15;
    const ay = 1.65 + Math.sin(ang) * 3.25;
    for (let j = 0; j < 2; j++) {
      const bm = new THREE.MeshStandardMaterial({ color: archCols[(i + j * 3) % archCols.length], roughness: 0.52, transparent: true, opacity: 1 });
      const rad = 0.34 + ((i + j) % 3) * 0.085;
      const b = new THREE.Mesh(new THREE.SphereGeometry(rad, 14, 12), bm);
      b.position.set(
        ax + (Math.sin(i * 2.1 + j * 3.1) * 0.26),
        ay + (Math.cos(i * 1.7 + j * 2.5) * 0.22),
        (j === 0 ? -0.22 : 0.22) + Math.sin(i * 1.3) * 0.14
      );
      b.castShadow = true;
      gate.add(b);
      if (ax <= 0) archMatsLeft.push({ mat: bm, base: 1.0 });
      else archMatsRight.push({ mat: bm, base: 1.0 });
    }
  }
  // Extra fuller balloon clusters at the pillar bases (exact frame_01!)
  for (const sx of [-3.15, 3.15]) {
    const targetList = sx < 0 ? archMatsLeft : archMatsRight;
    for (let i = 0; i < 6; i++) {
      const bm = new THREE.MeshStandardMaterial({ color: archCols[i % archCols.length], roughness: 0.5, transparent: true, opacity: 1 });
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.32 + (i % 2) * 0.08, 12, 12), bm);
      b.position.set(sx + Math.cos(i * 1.1) * 0.45, 0.72 + (i % 3) * 0.36, Math.sin(i * 1.1) * 0.45);
      b.castShadow = true;
      gate.add(b);
      targetList.push({ mat: bm, base: 1.0 });
    }
  }
  refs.occluders.push(
    { kind: 'fade', x: POS.gate[0] - 3.15, z: POS.gate[2], radius: 1.9, topY: 5.2, mats: archMatsLeft },
    { kind: 'fade', x: POS.gate[0] + 3.15, z: POS.gate[2], radius: 1.9, topY: 5.2, mats: archMatsRight }
  );

  // Glowing white serif 2026 framed neatly INSIDE the arch!
  const gCanvas = document.createElement('canvas'); gCanvas.width = 512; gCanvas.height = 140;
  const gg = gCanvas.getContext('2d');
  gg.font = 'bold 108px Georgia, serif'; gg.fillStyle = '#fffcf2'; gg.textAlign = 'center'; gg.textBaseline = 'middle';
  gg.shadowColor = '#f5d282'; gg.shadowBlur = 14;
  gg.fillText(String(cfg.year - 1), 256, 72);
  const gSign = makeReadableSign(gCanvas, 3.7, 1.0);
  gSign.group.position.set(0, 3.35, 0);
  gate.add(gSign.group);
  scene.add(gate);

  // ===== Sunrise Pier (wide wooden planks + lantern posts + sagging ropes + bench — frame_13/22!) =====
  const pierGroup = new THREE.Group();
  const pierWoodTex = createWoodTexture('#b6926c', '#745438', 16); pierWoodTex.repeat.set(4, 1);
  const deckMat = new THREE.MeshStandardMaterial({ map: pierWoodTex, roughness: 0.86 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(15.5, 0.28, 3.8), deckMat);
  deck.position.set(27.2, 0.3, 0); deck.receiveShadow = true; pierGroup.add(deck);
  // Rounded end deck fan (matching frame_22!)
  const endDeck = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.65, 0.28, 24), deckMat);
  endDeck.position.set(34.5, 0.3, 0); endDeck.receiveShadow = true; pierGroup.add(endDeck);

  const postCoords = [20.5, 24.0, 27.5, 31.0, 34.0];
  postCoords.forEach((x, idx) => {
    for (const z of [-1.72, 1.72]) {
      const pMat = new THREE.MeshStandardMaterial({ color: 0x62452f, roughness: 0.88, transparent: true, opacity: 1 });
      const cMat = new THREE.MeshStandardMaterial({ color: 0xeee9df, roughness: 0.65, transparent: true, opacity: 1 });
      const lMat = new THREE.MeshBasicMaterial({ color: 0xfff8e6, transparent: true, opacity: 1 });
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.135, 1.65, 10), pMat);
      post.position.set(x, 1.0, z); post.castShadow = true;
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.12, 10), cMat);
      collar.position.set(x, 1.82, z);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), lMat);
      lamp.position.set(x, 2.02, z);
      const pHalo = addHalo(pierGroup, x, 2.02, z, 1.35, 0xffe4aa, 0.42);
      pierGroup.add(post, collar, lamp);
      refs.occluders.push({
        kind: 'fade',
        x,
        z,
        radius: 0.85,
        topY: 2.4,
        mats: [
          { mat: pMat, base: 1.0 },
          { mat: cMat, base: 1.0 },
          { mat: lMat, base: 1.0 },
          { mat: pHalo.material, base: 0.42 },
        ],
      });
      if (idx < postCoords.length - 1) {
        const ropePts = [];
        for (let r = 0; r <= 8; r++) {
          const rt = r / 8;
          ropePts.push(new THREE.Vector3(THREE.MathUtils.lerp(x, postCoords[idx + 1], rt), 1.48 - Math.sin(rt * Math.PI) * 0.26, z));
        }
        pierGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ropePts), 10, 0.032, 6, false), poleCreamMat));
      }
    }
  });
  const bench = new THREE.Group();
  const bWhite = new THREE.MeshStandardMaterial({ color: 0xf4f0e8, roughness: 0.68 });
  const bTeal = new THREE.MeshStandardMaterial({ color: 0x3b7678, roughness: 0.72 });
  bench.add(
    new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.12, 2.25), bWhite).translateY(0.54),
    new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 2.25), bWhite).translateX(-0.34).translateY(0.86),
    new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 2.25), bWhite).translateX(-0.34).translateY(1.1)
  );
  for (const lz of [-0.96, 0.96]) {
    bench.add(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.56, 0.12), bTeal).translateY(0.28).translateZ(lz));
    bench.add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 0.12), bTeal).translateX(-0.34).translateY(0.6).translateZ(lz));
  }
  bench.position.set(POS.sunriseBench[0], 0.42, 0); pierGroup.add(bench);
  scene.add(pierGroup);

  // ===== Short Boat Dock Plank leading out to the Little Boat (exact match to frame_06/16!) =====
  const pierPostMat = new THREE.MeshStandardMaterial({ color: 0x62452f, roughness: 0.88 });
  const boatAng = Math.atan2(POS.boat[2], POS.boat[0]);
  const dockGroup = new THREE.Group();
  const dockStartR = coastRadius(boatAng) - 5.2;
  dockGroup.position.set(Math.cos(boatAng) * dockStartR, 0.16, Math.sin(boatAng) * dockStartR);
  dockGroup.rotation.y = -boatAng + Math.PI / 2;
  const dockWood = new THREE.MeshStandardMaterial({ map: createWoodTexture('#9b734e', '#593d26', 14), roughness: 0.88 });
  const dockPlank = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.18, 8.6), dockWood);
  dockPlank.position.set(0, 0, 4.3); dockPlank.receiveShadow = true; dockPlank.castShadow = true;
  dockGroup.add(dockPlank);
  for (const bx of [-0.88, 0.88]) {
    for (const bz of [2.4, 7.6]) {
      const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 1.05, 8), pierPostMat);
      bollard.position.set(bx, 0.44, bz); bollard.castShadow = true;
      dockGroup.add(bollard);
    }
  }
  scene.add(dockGroup);

  // ===== Stylized SEGMENTED Palm Trees (exact match to frame_01/06/16!) =====
  const frondGeo = makePalmFrondGeometry();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7b563c, roughness: 0.9, flatShading: true });
  const trunkDarkMat = new THREE.MeshStandardMaterial({ color: 0x674630, roughness: 0.92, flatShading: true });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x5c9b52, roughness: 0.78, side: THREE.DoubleSide, flatShading: true });
  const nutMat = new THREE.MeshStandardMaterial({ color: 0x5a3922, roughness: 0.86 });
  [0.24, 0.62, 0.98, 1.34, 1.72, 2.08, 2.46, 2.84, 3.22, 3.64, 4.08, 4.46, 4.9, 5.36, 5.76].forEach((a, i) => {
    const r = coastRadius(a) - 2.3 - (i % 2) * 1.4;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (Math.hypot(x - POS.pierStart[0], z) < 4.0 || Math.hypot(x, z - POS.gate[2]) < 4.6) return;
    if (Math.hypot(x - POS.boat[0], z - POS.boat[2]) < 2.2) return;
    const palm = new THREE.Group(); palm.position.set(x, 0, z);
    const segs = 6 + (i % 2);
    const segH = 0.84;
    const leanX = Math.cos(a) * 0.12, leanZ = Math.sin(a) * 0.12;
    const tiltAxis = new THREE.Vector3(-leanZ, 0, leanX).normalize();
    let cur = palm;
    for (let s = 0; s < segs; s++) {
      const joint = new THREE.Group();
      joint.position.y = s === 0 ? 0 : segH - 0.04;
      joint.rotateOnWorldAxis(tiltAxis, 0.055 + s * 0.008);
      const rBot = 0.33 - s * 0.03;
      const rTop = 0.255 - s * 0.026;
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, segH, 9), s % 2 === 0 ? trunkMat : trunkDarkMat);
      seg.position.y = segH * 0.5;
      seg.castShadow = true;
      joint.add(seg);
      cur.add(joint);
      cur = joint;
    }
    const crown = new THREE.Group(); crown.position.y = segH;
    for (let f = 0; f < 8; f++) {
      const fWrap = new THREE.Group(); fWrap.rotation.y = (f / 8) * Math.PI * 2 + (i * 0.2);
      const frond = new THREE.Mesh(frondGeo, leafMat); frond.rotation.x = Math.PI * 0.54 + (f % 2) * 0.1; frond.castShadow = true;
      fWrap.add(frond); crown.add(fWrap);
    }
    for (let c = 0; c < 3; c++) crown.add(new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), nutMat).translateX(Math.cos(c * 2.1) * 0.22).translateY(-0.18).translateZ(Math.sin(c * 2.1) * 0.22));
    cur.add(crown); refs.palmCrowns.push(crown); scene.add(palm);
  });

  // ===== Charming Pastel Beach Cottages with Striped Gable Roofs & Window Flowerboxes! (frame_10/13/17/21!) =====
  const cottageDefs = [
    { x: -11.4, z: -13.0, yaw: 0.55, wall: 0x9fc2bd, stripeA: '#a63842', stripeB: '#f2ece1' },
    { x: 1.6, z: -17.6, yaw: 0.0, wall: 0xc8b2b6, stripeA: '#406a8a', stripeB: '#f2ece1' },
    { x: 13.8, z: -12.6, yaw: -0.68, wall: 0xb0a6c4, stripeA: '#3b6a7a', stripeB: '#f2ece1' },
    { x: 18.2, z: 5.8, yaw: -1.85, wall: 0xc8b8b2, stripeA: '#a63842', stripeB: '#f2ece1' },
    { x: -19.0, z: 4.0, yaw: 1.45, wall: 0xa2c0bd, stripeA: '#2f6a6c', stripeB: '#f2ece1' },
  ];
  const flowerCols = [0xf29cb4, 0xf2db8c, 0xfff6ea];
  cottageDefs.forEach((cd) => {
    const c = new THREE.Group();
    const deckMatC = new THREE.MeshStandardMaterial({ color: 0x70543d, roughness: 0.9, transparent: true, opacity: 1 });
    const deckWood = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.24, 3.0), deckMatC);
    deckWood.position.y = 0.12; deckWood.receiveShadow = true;
    const wallsMat = new THREE.MeshStandardMaterial({ color: cd.wall, roughness: 0.85, transparent: true, opacity: 1 });
    const walls = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.1, 2.4), wallsMat);
    walls.position.y = 1.25; walls.castShadow = true; walls.receiveShadow = true;
    const rTex = makeStripedTexture(cd.stripeA, cd.stripeB, 10);
    const roofMat = new THREE.MeshStandardMaterial({ map: rTex, roughness: 0.72, transparent: true, opacity: 1 });
    const roofL = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.14, 1.85), roofMat);
    roofL.position.set(0, 2.66, 0.65); roofL.rotation.x = 0.56; roofL.castShadow = true;
    const roofR = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.14, 1.85), roofMat);
    roofR.position.set(0, 2.66, -0.65); roofR.rotation.x = -0.56; roofR.castShadow = true;
    // White gable ridge beam
    const ridgeMat = new THREE.MeshStandardMaterial({ color: 0xf0eae0, roughness: 0.78, transparent: true, opacity: 1 });
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(3.44, 0.14, 0.18), ridgeMat);
    ridge.position.y = 3.16;
    // Soft grey door with gold knob
    const doorMatC = new THREE.MeshStandardMaterial({ color: 0xd4d0ca, roughness: 0.8, transparent: true, opacity: 1 });
    const knobMatC = new THREE.MeshStandardMaterial({ color: 0xdab45c, roughness: 0.34, metalness: 0.56, transparent: true, opacity: 1 });
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.24, 0.08), doorMatC);
    door.position.set(-0.55, 0.84, 1.22);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), knobMatC);
    knob.position.set(-0.3, 0.84, 1.29);
    // Warm glowing square mullioned window + flowerbox!
    const winMatC = new THREE.MeshBasicMaterial({ color: 0xfff0c4, transparent: true, opacity: 1 });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.62), winMatC);
    win.position.set(0.62, 1.38, 1.22);
    const frameMat = new THREE.MeshBasicMaterial({ color: 0xefe9de, transparent: true, opacity: 1 });
    const boxMatC = new THREE.MeshStandardMaterial({ color: 0x62452f, roughness: 0.88, transparent: true, opacity: 1 });
    c.add(
      win,
      new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.06, 0.05), frameMat).translateX(0.62).translateY(1.38).translateZ(1.24),
      new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.7, 0.05), frameMat).translateX(0.62).translateY(1.38).translateZ(1.24),
      new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.14, 0.22), boxMatC).translateX(0.62).translateY(1.0).translateZ(1.3)
    );
    const cMats = [
      { mat: deckMatC, base: 1.0 },
      { mat: wallsMat, base: 1.0 },
      { mat: roofMat, base: 1.0 },
      { mat: ridgeMat, base: 1.0 },
      { mat: doorMatC, base: 1.0 },
      { mat: knobMatC, base: 1.0 },
      { mat: winMatC, base: 1.0 },
      { mat: frameMat, base: 1.0 },
      { mat: boxMatC, base: 1.0 },
    ];
    for (let f = -1; f <= 1; f++) {
      const flMat = new THREE.MeshBasicMaterial({ color: flowerCols[f + 1], transparent: true, opacity: 1 });
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), flMat);
      fl.position.set(0.62 + f * 0.22, 1.12, 1.3);
      c.add(fl);
      cMats.push({ mat: flMat, base: 1.0 });
    }
    const pBulbMat = new THREE.MeshBasicMaterial({ color: 0xfff8e6, transparent: true, opacity: 1 });
    const porchLamp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), pBulbMat);
    porchLamp.position.set(-1.12, 1.65, 1.34);
    const pHalo = addHalo(c, -1.12, 1.65, 1.38, 1.2, 0xffe4aa, 0.48);
    cMats.push({ mat: pBulbMat, base: 1.0 }, { mat: pHalo.material, base: 0.48 });
    c.add(deckWood, walls, roofL, roofR, ridge, door, knob, porchLamp);
    c.position.set(cd.x, 0, cd.z); c.rotation.y = cd.yaw; scene.add(c);
    refs.occluders.push({
      kind: 'fade',
      x: cd.x,
      z: cd.z,
      radius: 2.35,
      topY: 3.6,
      mats: cMats,
    });
  });

  // ===== Faceted Low-Poly Wildflower Bushes, 3-Blade Grass Tufts & Shoreline Boulders! =====
  const bushMat = new THREE.MeshStandardMaterial({ color: 0x5c8452, roughness: 0.9, flatShading: true });
  const tuftMat = new THREE.MeshStandardMaterial({ color: 0x557e4c, roughness: 0.88, flatShading: true });
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x76808e, roughness: 0.92, flatShading: true });
  const blossomCols = [0xe89eb4, 0xf2e09c, 0xf7f2e8];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 + 0.16;
    const r = coastRadius(a) - 0.6;
    const rx = Math.cos(a) * r, rz = Math.sin(a) * r;
    if (Math.hypot(rx, rz - POS.start[2]) > 7.2 && Math.hypot(rx - POS.pierStart[0], rz) > 4.2) {
      const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75 + (i % 3) * 0.25, 0), rockMat);
      boulder.position.set(rx, 0.12, rz);
      boulder.scale.set(1.25, 0.62, 0.95);
      boulder.rotation.set(0.1 * i, i * 1.1, 0);
      boulder.castShadow = true; boulder.receiveShadow = true;
      scene.add(boulder);
    }

    const br = 8.4 + (i % 4) * 2.5;
    const bx = Math.cos(a + 0.28) * br, bz = Math.sin(a + 0.28) * br;
    const clearZones = [
      [0, 14, 5.2], [0, 21, 6.8], [POS.booth[0], POS.booth[2], 4.5], [POS.sky[0], POS.sky[2], 4.2],
      [POS.tea[0], POS.tea[2], 4.2], [POS.quiz[0], POS.quiz[2], 4.4], [POS.dance[0], POS.dance[2], 4.8],
      [POS.balloon[0], POS.balloon[2], 4.5], [POS.bonfire[0], POS.bonfire[2], 4.2],
      [POS.fireworks[0], POS.fireworks[2], 3.8], [POS.lanterns[0], POS.lanterns[2], 4.0],
      [POS.pop[0], POS.pop[2], 3.6], [POS.pierStart[0], POS.pierStart[2], 4.5],
    ];
    const isClear = clearZones.every(([cx, cz, rad]) => Math.hypot(bx - cx, bz - cz) > rad);
    if (isClear) {
      const bWrap = new THREE.Group();
      const p1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), bushMat); p1.position.set(0, 0.34, 0); p1.scale.y = 0.78; p1.castShadow = true;
      const p2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), bushMat); p2.position.set(0.42, 0.26, 0.18); p2.scale.y = 0.76;
      bWrap.add(p1, p2);
      for (let f = 0; f < 4; f++) {
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.068, 7, 7), new THREE.MeshBasicMaterial({ color: blossomCols[(i + f) % blossomCols.length] }));
        fl.position.set((f - 1.5) * 0.24, 0.56 + (f % 2) * 0.1, ((f % 2) - 0.5) * 0.34);
        bWrap.add(fl);
      }
      bWrap.position.set(bx, 0, bz);
      scene.add(bWrap);

      const tuft = makeGrassTuft(tuftMat);
      tuft.position.set(bx + 1.15 * Math.cos(i), 0, bz + 1.15 * Math.sin(i));
      tuft.rotation.y = i * 1.4;
      scene.add(tuft);
    }
  }
  // Extra neat grass tufts near plaza edge & Memory Lane (exact frame_02/14/18!)
  [[-4.2, 13.8], [4.2, 12.2], [-4.8, 9.2], [4.8, 8.8], [-5.2, 5.2], [5.8, 4.4], [-9.2, 7.6], [8.5, -2.5]].forEach(([tx, tz], i) => {
    const t = makeGrassTuft(tuftMat);
    t.position.set(tx, 0, tz);
    t.rotation.y = i * 1.3;
    scene.add(t);
  });

  return refs;
}