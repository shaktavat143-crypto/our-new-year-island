import * as THREE from 'three';
import { sfx } from './audio.js';

export class EffectsManager {
  constructor(scene) {
    this.scene = scene;
    this.bursts = [];
    this.lanterns = [];
    this.promiseLanterns = [];
    this.sparkParticles = [];
    this.floatingHearts = [];
    this.skyWriteGroup = null;
    this.skyWriteLife = 0;

    // Shared glow sprite texture
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,244,210,0.85)');
    grad.addColorStop(1, 'rgba(255,220,150,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    this.glowTex = new THREE.CanvasTexture(c);

    this.heartSparkleGroup = null;
    this.twoLightParticles = null;
    this.twoLightMeta = [];
    this.initAmbientLanterns();
    this.initFireflies();
    this.initHeartTexture();
  }

  initHeartTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(64, 52, 8, 64, 68, 56);
    grad.addColorStop(0, 'rgba(255, 224, 236, 0.96)');
    grad.addColorStop(0.55, 'rgba(246, 172, 198, 0.86)');
    grad.addColorStop(1, 'rgba(232, 134, 170, 0.65)');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(64, 104);
    g.bezierCurveTo(18, 74, 14, 30, 44, 26);
    g.bezierCurveTo(56, 24, 62, 34, 64, 42);
    g.bezierCurveTo(66, 34, 72, 24, 84, 26);
    g.bezierCurveTo(114, 30, 110, 74, 64, 104);
    g.closePath();
    g.fill();
    this.heartTex = new THREE.CanvasTexture(c);
    this.heartTex.colorSpace = THREE.SRGBColorSpace;
  }

  initTwoLightParticles(centerX, centerZ) {
    if (this.twoLightParticles) this.scene.remove(this.twoLightParticles);
    const count = 88;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    this.twoLightMeta = [];
    const cBlue = new THREE.Color(0x8bcaff);
    const cPink = new THREE.Color(0xffa6d2);
    for (let i = 0; i < count; i++) {
      const isPink = i % 2 === 1;
      const cx = centerX + (isPink ? 0.95 : -0.95);
      const a = Math.random() * Math.PI * 2;
      const r = 0.25 + Math.random() * 0.72;
      const y = Math.random() * 3.1;
      pos[i * 3] = cx + Math.cos(a) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = centerZ + Math.sin(a) * r;
      const c = isPink ? cPink : cBlue;
      cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
      this.twoLightMeta.push({ cx, cz: centerZ, a, r, y, spd: 0.55 + Math.random() * 0.75 });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    this.twoLightParticles = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ map: this.glowTex, size: 0.28, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    this.scene.add(this.twoLightParticles);
  }

  // Sparkling pink heart trail hovering behind the 18-Polaroid midnight photo heart (frame_20!)
  spawnHeartSparkleRing(x, y, z) {
    if (this.heartSparkleGroup) this.scene.remove(this.heartSparkleGroup);
    const count = 180;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const c1 = new THREE.Color(0xff94be);
    const c2 = new THREE.Color(0xffe6f2);
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2;
      const spread = (Math.random() - 0.5) * 0.4;
      const hx = 16 * Math.pow(Math.sin(t), 3) * 0.33 + spread;
      const hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.30 + spread;
      pos[i * 3] = x + hx;
      pos[i * 3 + 1] = y + hy;
      pos[i * 3 + 2] = z - 0.45 + (Math.random() - 0.5) * 0.35;
      const mix = i % 3 === 0 ? c2 : c1;
      cols[i * 3] = mix.r; cols[i * 3 + 1] = mix.g; cols[i * 3 + 2] = mix.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    this.heartSparkleGroup = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ map: this.glowTex, size: 0.44, vertexColors: true, transparent: true, opacity: 0.92, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    this.scene.add(this.heartSparkleGroup);
  }

  initAmbientLanterns() {
    const geo = new THREE.CylinderGeometry(0.36, 0.28, 0.72, 10, 1, false);
    for (let i = 0; i < 24; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xffd28a : i % 3 === 1 ? 0xffbe70 : 0xffe4ad,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const angle = Math.random() * Math.PI * 2;
      const dist = 10 + Math.random() * 44;
      mesh.position.set(
        Math.cos(angle) * dist,
        4 + Math.random() * 26,
        Math.sin(angle) * dist
      );
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowTex,
          color: 0xffc66c,
          transparent: true,
          opacity: 0.65,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      halo.scale.set(2.5, 2.5, 1);
      mesh.add(halo);
      this.scene.add(mesh);
      this.lanterns.push({
        mesh,
        speed: 0.28 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        baseX: mesh.position.x,
        baseZ: mesh.position.z,
      });
    }
  }

  initFireflies() {
    const count = 90;
    const pos = new Float32Array(count * 3);
    this.fireflyMeta = [];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 3 + Math.random() * 20;
      const x = Math.cos(a) * r;
      const y = 0.7 + Math.random() * 3.8;
      const z = Math.sin(a) * r;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      this.fireflyMeta.push({ x, y, z, phase: Math.random() * Math.PI * 2, speed: 0.6 + Math.random() * 1.1 });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      map: this.glowTex,
      color: 0xffe8a3,
      size: 0.55,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.fireflies = new THREE.Points(geo, mat);
    this.scene.add(this.fireflies);
  }

  launchFirework(x, y, z, kind = 'peony', colorHex = null, quiet = false) {
    const palette = [0xffd166, 0xff6b8b, 0x72efdd, 0xb8a1ff, 0xff9f68, 0xfff3c7];
    const baseColor = new THREE.Color(colorHex ?? palette[Math.floor(Math.random() * palette.length)]);
    const count = kind === 'heart' ? 76 : kind === 'willow' ? 85 : 70;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const velocities = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const c = baseColor.clone();
      if (kind !== 'willow') c.offsetHSL((Math.random() - 0.5) * 0.08, 0, (Math.random() - 0.5) * 0.12);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      let vx, vy, vz;
      if (kind === 'heart') {
        const t = (i / count) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        const s = 0.42 + Math.random() * 0.05;
        vx = hx * s;
        vy = hy * s;
        vz = (Math.random() - 0.5) * 1.4;
      } else if (kind === 'ring') {
        const t = (i / count) * Math.PI * 2;
        const spd = 7.5 + Math.random() * 0.8;
        vx = Math.cos(t) * spd;
        vy = (Math.random() - 0.5) * 1.5;
        vz = Math.sin(t) * spd;
      } else {
        const u = Math.random() * 2 - 1;
        const theta = Math.random() * Math.PI * 2;
        const rad = Math.sqrt(1 - u * u);
        const spd = (kind === 'willow' ? 5.5 : 7.5) * (0.45 + Math.random() * 0.65);
        vx = Math.cos(theta) * rad * spd;
        vy = u * spd;
        vz = Math.sin(theta) * rad * spd;
      }
      velocities.push({ vx, vy, vz });
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      map: this.glowTex,
      size: kind === 'willow' ? 0.95 : 1.15,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    this.scene.add(points);
    this.bursts.push({
      points,
      geo,
      mat,
      velocities,
      age: 0,
      life: kind === 'willow' ? 2.8 : 2.1,
      gravity: kind === 'willow' ? 3.8 : 2.6,
    });
    if (!quiet) sfx.firework();
  }

  spawnSparkBurst(x, y, z, colorHex = 0xffe296, count = 22) {
    const pos = new Float32Array(count * 3);
    const vel = [];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      vel.push({
        vx: (Math.random() - 0.5) * 3.8,
        vy: 1.4 + Math.random() * 3.2,
        vz: (Math.random() - 0.5) * 3.8,
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      map: this.glowTex,
      color: colorHex,
      size: 0.55,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const pts = new THREE.Points(geo, mat);
    this.scene.add(pts);
    this.sparkParticles.push({ pts, geo, mat, vel, age: 0, life: 1.1 });
  }

  spawnSparklerTrail(x, y, z) {
    this.spawnSparkBurst(x, y, z, Math.random() > 0.35 ? 0xfff8dc : 0xffe094, 4);
    if (Math.random() < 0.08) sfx.sparkleTick();
  }

  // Soft translucent painted pastel pink heart (exact match to frame_05!)
  spawnHeart(x, y, z) {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: this.heartTex, transparent: true, opacity: 0.85, depthWrite: false })
    );
    sp.position.set(x, y, z);
    const s = 0.52 + Math.random() * 0.32;
    sp.scale.set(s, s, 1);
    this.scene.add(sp);
    this.floatingHearts.push({ sp, age: 0, life: 2.3, vy: 1.05 + Math.random() * 0.35 });
  }

  releasePromiseLantern(x, z, text = '') {
    const group = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.34, 0.92, 12),
      new THREE.MeshBasicMaterial({ color: 0xffd584 })
    );
    group.add(body);
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTex,
        color: 0xffb357,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    halo.scale.set(3.6, 3.6, 1);
    group.add(halo);
    if (text) {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 128;
      const g = c.getContext('2d');
      g.font = 'bold 42px Nunito, sans-serif';
      g.fillStyle = '#fff8e2';
      g.textAlign = 'center';
      g.shadowColor = '#ffaa3b';
      g.shadowBlur = 14;
      g.fillText(text.slice(0, 30), 256, 76);
      const label = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })
      );
      label.position.set(0, 1.05, 0);
      label.scale.set(4.6, 1.15, 1);
      group.add(label);
    }
    group.position.set(x, 1.5, z);
    this.scene.add(group);
    this.promiseLanterns.push({ group, age: 0 });
  }

  // Sparkling white dot-matrix constellation sky-writing (exact match to frame_20!)
  writeInSky(message, { y = 21.4, z = -10.5, scale = 0.026, dotSize = 0.24 } = {}) {
    if (this.skyWriteGroup) {
      this.scene.remove(this.skyWriteGroup);
      this.skyWriteGroup = null;
    }
    const gWrap = new THREE.Group();
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const label = String(message || '').slice(0, 32);
    let fontSize = 104;
    ctx.font = `700 ${fontSize}px Georgia, serif`;
    const measured = ctx.measureText(label).width;
    if (measured > 940) {
      fontSize = Math.max(46, Math.floor((fontSize * 940) / measured));
      ctx.font = `700 ${fontSize}px Georgia, serif`;
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(label, 512, 128);

    // Sample pixels into sparkling floating white/pink dots!
    const img = ctx.getImageData(0, 0, c.width, c.height).data;
    const positions = [];
    const colors = [];
    const heartMode = label.includes('♡') || label.includes('♥');
    const step = fontSize < 78 ? 4 : 5;
    for (let py = 0; py < c.height; py += step) {
      for (let px = 0; px < c.width; px += step) {
        if (img[(py * c.width + px) * 4 + 3] > 140) {
          const wx = (px - 512) * scale;
          const wy = y + (128 - py) * scale;
          const wz = z + (Math.random() - 0.5) * 0.25;
          positions.push(wx, wy, wz);
          const isMidHeart = heartMode && Math.abs(px - 512) < fontSize * 0.65;
          colors.push(1.0, isMidHeart ? 0.58 : 0.96, isMidHeart ? 0.78 : 0.98);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    const pts = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ map: this.glowTex, size: dotSize, vertexColors: true, transparent: true, opacity: 0.98, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    gWrap.add(pts);
    this.scene.add(gWrap);
    this.skyWriteGroup = gWrap;
    this.skyWriteLife = 18;
  }

  update(dt, elapsed) {
    // Ambient floating lanterns
    for (const l of this.lanterns) {
      l.mesh.position.y += l.speed * dt;
      l.mesh.position.x = l.baseX + Math.sin(elapsed * 0.4 + l.phase) * 0.8;
      l.mesh.position.z = l.baseZ + Math.cos(elapsed * 0.35 + l.phase) * 0.8;
      if (l.mesh.position.y > 32) l.mesh.position.y = 3;
    }

    // Promise lanterns
    for (let i = this.promiseLanterns.length - 1; i >= 0; i--) {
      const p = this.promiseLanterns[i];
      p.age += dt;
      p.group.position.y += dt * 1.45;
      p.group.position.x += Math.sin(elapsed + i) * dt * 0.35;
      if (p.age > 34) {
        this.scene.remove(p.group);
        this.promiseLanterns.splice(i, 1);
      }
    }

    // Fireflies
    const ffAttr = this.fireflies.geometry.getAttribute('position');
    for (let i = 0; i < this.fireflyMeta.length; i++) {
      const m = this.fireflyMeta[i];
      ffAttr.setXYZ(
        i,
        m.x + Math.sin(elapsed * m.speed + m.phase) * 0.45,
        m.y + Math.sin(elapsed * m.speed * 1.3 + m.phase) * 0.35,
        m.z + Math.cos(elapsed * m.speed + m.phase) * 0.45
      );
    }
    ffAttr.needsUpdate = true;

    // Fireworks bursts
    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const b = this.bursts[i];
      b.age += dt;
      const t = b.age / b.life;
      const attr = b.geo.getAttribute('position');
      for (let j = 0; j < b.velocities.length; j++) {
        const v = b.velocities[j];
        v.vx *= Math.pow(0.28, dt);
        v.vz *= Math.pow(0.28, dt);
        v.vy = v.vy * Math.pow(0.35, dt) - b.gravity * dt;
        attr.setXYZ(j, attr.getX(j) + v.vx * dt, attr.getY(j) + v.vy * dt, attr.getZ(j) + v.vz * dt);
      }
      attr.needsUpdate = true;
      b.mat.opacity = Math.max(0, 1 - t * t);
      if (b.age >= b.life) {
        this.scene.remove(b.points);
        b.geo.dispose();
        b.mat.dispose();
        this.bursts.splice(i, 1);
      }
    }

    // Sparks
    for (let i = this.sparkParticles.length - 1; i >= 0; i--) {
      const s = this.sparkParticles[i];
      s.age += dt;
      const attr = s.geo.getAttribute('position');
      for (let j = 0; j < s.vel.length; j++) {
        const v = s.vel[j];
        v.vy -= 5.2 * dt;
        attr.setXYZ(j, attr.getX(j) + v.vx * dt, attr.getY(j) + v.vy * dt, attr.getZ(j) + v.vz * dt);
      }
      attr.needsUpdate = true;
      s.mat.opacity = Math.max(0, 1 - s.age / s.life);
      if (s.age >= s.life) {
        this.scene.remove(s.pts);
        s.geo.dispose();
        s.mat.dispose();
        this.sparkParticles.splice(i, 1);
      }
    }

    // Hearts
    for (let i = this.floatingHearts.length - 1; i >= 0; i--) {
      const h = this.floatingHearts[i];
      h.age += dt;
      h.sp.position.y += h.vy * dt;
      h.sp.position.x += Math.sin(h.age * 4) * 0.008;
      h.sp.material.opacity = Math.max(0, 1 - h.age / h.life);
      if (h.age >= h.life) {
        this.scene.remove(h.sp);
        this.floatingHearts.splice(i, 1);
      }
    }

    // Two Lights drifting sparkles
    if (this.twoLightParticles) {
      const ta = this.twoLightParticles.geometry.getAttribute('position');
      for (let i = 0; i < this.twoLightMeta.length; i++) {
        const m = this.twoLightMeta[i];
        m.y += m.spd * dt;
        if (m.y > 3.1) m.y = 0.1;
        ta.setXYZ(i, m.cx + Math.cos(m.a + elapsed * 0.6) * m.r, m.y, m.cz + Math.sin(m.a + elapsed * 0.6) * m.r);
      }
      ta.needsUpdate = true;
    }

    // Midnight sparkling heart ring shimmer
    if (this.heartSparkleGroup) {
      this.heartSparkleGroup.material.opacity = 0.72 + Math.sin(elapsed * 3.0) * 0.2;
    }

    // Sky writing fade
    if (this.skyWriteGroup) {
      this.skyWriteLife -= dt;
      const obj = this.skyWriteGroup.children[0];
      if (this.skyWriteLife < 2.2) {
        obj.material.opacity = Math.max(0, this.skyWriteLife / 2.2);
      }
      if (this.skyWriteLife <= 0) {
        this.scene.remove(this.skyWriteGroup);
        this.skyWriteGroup = null;
      }
    }
  }
}
