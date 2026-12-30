import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

// Soft radial glow halo sprite (for warm cinematic lantern/bulb bloom!)
export function createGlowTexture() {
  const [c, g] = makeCanvas(128, 128);
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0.0, 'rgba(255, 252, 235, 1)');
  grad.addColorStop(0.18, 'rgba(255, 230, 170, 0.82)');
  grad.addColorStop(0.45, 'rgba(255, 196, 110, 0.28)');
  grad.addColorStop(1.0, 'rgba(255, 170, 80, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// Soft painterly sage-olive grass texture matching the bright dreamy twilight look
export function createGrassTexture() {
  const [c, g] = makeCanvas(512, 512);
  g.fillStyle = '#84a572';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 320; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 14 + Math.random() * 38;
    g.fillStyle = i % 3 === 0
      ? 'rgba(154, 186, 126, 0.22)'
      : i % 3 === 1
        ? 'rgba(104, 138, 90, 0.16)'
        : 'rgba(176, 198, 138, 0.14)';
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Soft pale cream sandy beach texture matching the video
export function createSandTexture() {
  const [c, g] = makeCanvas(512, 512);
  g.fillStyle = '#ddd4be';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) {
    g.fillStyle = i % 2 === 0 ? 'rgba(255,250,236,0.22)' : 'rgba(182,168,142,0.14)';
    g.beginPath();
    g.ellipse(Math.random() * 512, Math.random() * 512, 10 + Math.random() * 26, 3 + Math.random() * 6, 0.15, 0, Math.PI * 2);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Clean light sandstone rounded cobblestones with wide pale mortar (exact match to frame_02/03/10/13!)
export function createCobbleTexture(repeatX = 1.4, repeatY = 4.6) {
  const [c, g] = makeCanvas(512, 512);
  g.fillStyle = '#ada799';
  g.fillRect(0, 0, 512, 512);
  const tones = ['#e4ddd0', '#dcd4c5', '#ece5d9', '#d4ccbd', '#e2dacb'];
  const rows = 9;
  const rh = 512 / rows;
  for (let r = 0; r < rows; r++) {
    let x = (r % 2) * -36;
    while (x < 512) {
      const w = 60 + ((r * 19 + Math.floor(Math.abs(x))) % 28);
      const pad = 5;
      g.fillStyle = 'rgba(92, 86, 76, 0.22)';
      g.beginPath();
      g.roundRect(x + pad, r * rh + pad + 2, w - pad * 2, rh - pad * 2, 14);
      g.fill();

      g.fillStyle = tones[Math.abs(Math.floor(x + r * 3)) % tones.length];
      g.beginPath();
      g.roundRect(x + pad, r * rh + pad, w - pad * 2, rh - pad * 2, 14);
      g.fill();

      g.fillStyle = 'rgba(255,255,255,0.22)';
      g.beginPath();
      g.roundRect(x + pad + 5, r * rh + pad + 3, w - pad * 2 - 14, (rh - pad * 2) * 0.34, 8);
      g.fill();

      x += w;
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Warm weathered wood plank texture (for pier, cottages, stall, frames)
export function createWoodTexture(base = '#a57f58', seam = '#694d32', planks = 8) {
  const [c, g] = makeCanvas(512, 512);
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 512);
  const ph = 512 / planks;
  for (let i = 0; i < planks; i++) {
    const shade = (i % 3 - 1) * 8;
    g.fillStyle = `rgba(${shade > 0 ? 255 : 0},${shade > 0 ? 235 : 0},${shade > 0 ? 200 : 0},${Math.abs(shade) / 140})`;
    g.fillRect(0, i * ph, 512, ph);
    // Grain streaks
    for (let s = 0; s < 14; s++) {
      g.fillStyle = s % 2 === 0 ? 'rgba(60,40,20,0.08)' : 'rgba(255,240,210,0.06)';
      g.fillRect(0, i * ph + Math.random() * ph, 512, 2 + Math.random() * 3);
    }
    // Seam line
    g.fillStyle = seam;
    g.fillRect(0, i * ph, 512, 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Woven wicker basket texture for the Hot-Air Balloon (matching frame_09!)
export function createWickerTexture() {
  const [c, g] = makeCanvas(256, 128);
  g.fillStyle = '#73533a';
  g.fillRect(0, 0, 256, 128);
  for (let y = 0; y < 128; y += 16) {
    g.fillStyle = y % 32 === 0 ? '#62442c' : '#856246';
    g.fillRect(0, y, 256, 13);
    for (let x = ((y / 16) % 2) * 16; x < 256; x += 32) {
      g.fillStyle = 'rgba(255, 224, 184, 0.14)';
      g.fillRect(x, y + 2, 18, 8);
      g.fillStyle = 'rgba(34, 20, 10, 0.25)';
      g.fillRect(x + 18, y, 3, 14);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Cozy ribbed knit texture bump/color map for scarves & pink pom-pom beanie!
export function createKnitTexture(colorHex = '#cd6888') {
  const [c, g] = makeCanvas(256, 256);
  g.fillStyle = colorHex;
  g.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 12) {
    g.fillStyle = 'rgba(255,255,255,0.14)';
    g.fillRect(x, 0, 5, 256);
    g.fillStyle = 'rgba(0,0,0,0.13)';
    g.fillRect(x + 6, 0, 4, 256);
    for (let y = 0; y < 256; y += 14) {
      g.strokeStyle = 'rgba(255,255,255,0.18)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x + 1, y);
      g.lineTo(x + 5, y + 7);
      g.lineTo(x + 9, y);
      g.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Painted adorable vinyl-toy chibi face texture (eyes, highlights, blush, warm smile!)
export function createChibiFaceTexture(skinHex = '#e6b89c', isFemale = false) {
  const [c, g] = makeCanvas(512, 512);
  g.fillStyle = skinHex;
  g.fillRect(0, 0, 512, 512);

  // Warm soft blush cheeks (centered closely around front face!)
  const blush = (cx, cy) => {
    const gr = g.createRadialGradient(cx, cy, 3, cx, cy, 24);
    gr.addColorStop(0, isFemale ? 'rgba(238, 120, 142, 0.65)' : 'rgba(225, 118, 118, 0.48)');
    gr.addColorStop(1, 'rgba(235, 118, 138, 0)');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(cx, cy, 24, 0, Math.PI * 2);
    g.fill();
  };
  blush(212, 282);
  blush(300, 282);

  // Soft arched eyebrows
  g.strokeStyle = '#38231c';
  g.lineWidth = 6.5;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(214, 212);
  g.quadraticCurveTo(226, 204, 238, 211);
  g.stroke();
  g.beginPath();
  g.moveTo(274, 211);
  g.quadraticCurveTo(286, 204, 298, 212);
  g.stroke();

  // Large glossy chibi eyes with crisp catchlights (properly centered on SphereGeometry UV!)
  const drawEye = (cx, cy) => {
    g.fillStyle = '#1e1615';
    g.beginPath();
    g.ellipse(cx, cy, 14, isFemale ? 20 : 18, 0, 0, Math.PI * 2);
    g.fill();

    // Warm brown lower iris glow
    const ig = g.createRadialGradient(cx, cy + 6, 2, cx, cy + 5, 13);
    ig.addColorStop(0, 'rgba(145, 86, 56, 0.78)');
    ig.addColorStop(1, 'rgba(30, 22, 21, 0)');
    g.fillStyle = ig;
    g.beginPath();
    g.arc(cx, cy + 5, 13, 0, Math.PI * 2);
    g.fill();

    // Upper lash curve
    g.strokeStyle = '#18100f';
    g.lineWidth = isFemale ? 7 : 5;
    g.beginPath();
    g.arc(cx, cy - 1, 15, Math.PI * 1.12, Math.PI * 1.88);
    g.stroke();

    // Sparkly white catchlights
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(cx - 4.5, cy - 7, 5.5, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.arc(cx + 4.5, cy + 6, 2.8, 0, Math.PI * 2);
    g.fill();
  };
  drawEye(226, 248);
  drawEye(286, 248);

  // Cute tiny button nose shadow
  g.fillStyle = 'rgba(180, 120, 92, 0.35)';
  g.beginPath();
  g.ellipse(256, 274, 6, 4, 0, 0, Math.PI * 2);
  g.fill();

  // Gentle warm smile
  g.strokeStyle = '#754136';
  g.lineWidth = 5.5;
  g.beginPath();
  g.arc(256, 282, 14, 0.22 * Math.PI, 0.78 * Math.PI);
  g.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Closed peaceful smiling eyes texture (for Two Lights / sunrise / hug!)
export function createClosedFaceTexture(skinHex = '#e6b89c', isFemale = false) {
  const [c, g] = makeCanvas(512, 512);
  g.fillStyle = skinHex;
  g.fillRect(0, 0, 512, 512);
  const blush = (cx, cy) => {
    const gr = g.createRadialGradient(cx, cy, 4, cx, cy, 42);
    gr.addColorStop(0, 'rgba(235, 118, 138, 0.65)');
    gr.addColorStop(1, 'rgba(235, 118, 138, 0)');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(cx, cy, 42, 0, Math.PI * 2);
    g.fill();
  };
  blush(172, 286);
  blush(340, 286);

  g.strokeStyle = '#241614';
  g.lineWidth = isFemale ? 9 : 8;
  g.lineCap = 'round';
  g.beginPath();
  g.arc(192, 248, 22, 0.1 * Math.PI, 0.9 * Math.PI);
  g.stroke();
  g.beginPath();
  g.arc(320, 248, 22, 0.1 * Math.PI, 0.9 * Math.PI);
  g.stroke();

  g.strokeStyle = '#754136';
  g.lineWidth = 6.5;
  g.beginPath();
  g.arc(256, 284, 22, 0.2 * Math.PI, 0.8 * Math.PI);
  g.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
