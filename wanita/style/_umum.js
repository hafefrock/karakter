export function buatAlat(THREE) {
    const root = new THREE.Group();


    // =====================================================
    // 3. GRADIENT MAP & TEKSTUR KAIN PROSEDURAL ANIME
    // =====================================================
    function createAnimeToonGradient() {
      const W = 128;
      const data = new Uint8Array(W * 4);
      const smooth = (e0, e1, x) => {
        const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
        return t * t * (3 - 2 * t);
      };
      for (let i = 0; i < W; i++) {
        const x = i / (W - 1);
        let val = 0.83 + smooth(0.44, 0.52, x) * 0.17;
        const byte = Math.round(Math.max(0, Math.min(255, val * 255)));
        data[i * 4 + 0] = byte;
        data[i * 4 + 1] = byte;
        data[i * 4 + 2] = byte;
        data[i * 4 + 3] = 255;
      }
      const tex = new THREE.DataTexture(data, W, 1, THREE.RGBAFormat);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;
      return tex;
    }

    const animeToonGradient = createAnimeToonGradient();

    function createPlaidTexture(baseCol, line1Col, line2Col) {
      const S = 256;
      const c = document.createElement('canvas');
      c.width = S; c.height = S;
      const ctx = c.getContext('2d');
      ctx.fillStyle = baseCol;
      ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = line1Col;
      for (let i = 0; i < S; i += 64) {
        ctx.fillRect(i, 0, 14, S);
        ctx.fillRect(0, i, S, 14);
      }
      ctx.fillStyle = line2Col;
      for (let i = 32; i < S; i += 64) {
        ctx.fillRect(i, 0, 4, S);
        ctx.fillRect(0, i, S, 4);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(4, 2);
      return tex;
    }

    function createDenimTexture() {
      const S = 256;
      const c = document.createElement('canvas');
      c.width = S; c.height = S;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#3b5c8a';
      ctx.fillRect(0, 0, S, S);
      for (let y = 0; y < S; y += 3) {
        ctx.fillStyle = (y % 6 === 0) ? 'rgba(255,255,255,0.06)' : 'rgba(15,28,50,0.08)';
        ctx.fillRect(0, y, S, 1.5);
      }
      for (let x = 0; x < S; x += 4) {
        ctx.fillStyle = 'rgba(255,255,255,0.04)';
        ctx.fillRect(x, 0, 1, S);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(3, 3);
      return tex;
    }

    function createKnitTexture(baseHex = '#f0dfd4') {
      const S = 256;
      const c = document.createElement('canvas');
      c.width = S; c.height = S;
      const ctx = c.getContext('2d');
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, S, S);
      ctx.strokeStyle = 'rgba(140, 110, 95, 0.16)';
      ctx.lineWidth = 2;
      for (let x = 0; x < S; x += 16) {
        for (let y = 0; y < S; y += 16) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + 8, y + 10);
          ctx.lineTo(x + 16, y);
          ctx.stroke();
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(5, 4);
      return tex;
    }

    function createYukataTexture() {
      const S = 512;
      const c = document.createElement('canvas');
      c.width = S; c.height = S;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 0, S);
      g.addColorStop(0, '#2a3763');
      g.addColorStop(1, '#1f284c');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, S, S);

      const flowers = [
        [80, 90, 20], [210, 150, 26], [380, 80, 18], [440, 240, 24],
        [120, 320, 28], [290, 390, 22], [410, 440, 20], [60, 450, 16]
      ];
      flowers.forEach(([fx, fy, r]) => {
        ctx.save();
        ctx.translate(fx, fy);
        for (let p = 0; p < 5; p++) {
          ctx.rotate((Math.PI * 2) / 5);
          ctx.fillStyle = 'rgba(255, 196, 214, 0.86)';
          ctx.beginPath();
          ctx.ellipse(0, r * 0.65, r * 0.36, r * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#ffd97d';
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(2, 2);
      return tex;
    }

    function createStripeTexture(baseHex, stripeHex, count = 16) {
      const S = 256;
      const c = document.createElement('canvas');
      c.width = S; c.height = S;
      const ctx = c.getContext('2d');
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = stripeHex;
      const step = S / count;
      for (let i = 0; i < S; i += step) {
        ctx.fillRect(i, 0, step * 0.32, S);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      return tex;
    }

    const plaidRedTex = createPlaidTexture('#7b2234', 'rgba(24,20,32,0.55)', 'rgba(245,225,210,0.45)');
    const plaidNavyTex = createPlaidTexture('#273659', 'rgba(15,18,30,0.55)', 'rgba(220,232,250,0.45)');
    const denimTex = createDenimTexture();
    const knitTex = createKnitTexture('#f2e2d6');
    const yukataTex = createYukataTexture();
    const sundressStripeTex = createStripeTexture('#fff3ec', 'rgba(236, 138, 152, 0.28)', 18);

    // =====================================================
    // 4. HELPER GEOMETRI & PROFIL TUBUH BASE WANITA (100% IDENTIK)
    // =====================================================
    function smoothstep(e0, e1, x) {
      const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    }

    function weldSeamNormals(geo) {
      const pos = geo.attributes.position;
      const norm = geo.attributes.normal;
      const map = new Map();
      for (let i = 0; i < pos.count; i++) {
        const key = `${Math.round(pos.getX(i) * 10000)},${Math.round(pos.getY(i) * 10000)},${Math.round(pos.getZ(i) * 10000)}`;
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(i);
      }
      const avg = new THREE.Vector3();
      const tmp = new THREE.Vector3();
      map.forEach((idxs) => {
        if (idxs.length > 1) {
          avg.set(0, 0, 0);
          for (const idx of idxs) {
            tmp.set(norm.getX(idx), norm.getY(idx), norm.getZ(idx));
            avg.add(tmp);
          }
          avg.normalize();
          for (const idx of idxs) {
            norm.setXYZ(idx, avg.x, avg.y, avg.z);
          }
        }
      });
    }

    function toonMat(hex, opts = {}) {
      return new THREE.MeshToonMaterial({
        color: hex,
        gradientMap: animeToonGradient,
        ...opts
      });
    }

    function innerLiningMat(hex) {
      const c = new THREE.Color(hex).multiplyScalar(0.45);
      return new THREE.MeshToonMaterial({
        color: c,
        gradientMap: animeToonGradient,
        side: THREE.BackSide
      });
    }

    const ySplitBase = 0.790;
    const yBodyTop = 1.470;
    const torsoProfile = [
      { y: 0.790, cz:  0.002, rx: 0.146, rz: 0.098 },
      { y: 0.835, cz: -0.002, rx: 0.153, rz: 0.104 },
      { y: 0.885, cz: -0.003, rx: 0.150, rz: 0.101 },
      { y: 0.945, cz:  0.004, rx: 0.126, rz: 0.090 },
      { y: 1.015, cz:  0.011, rx: 0.106, rz: 0.080 },
      { y: 1.085, cz:  0.008, rx: 0.115, rz: 0.084 },
      { y: 1.155, cz:  0.002, rx: 0.128, rz: 0.090 },
      { y: 1.225, cz: -0.004, rx: 0.136, rz: 0.092 },
      { y: 1.285, cz: -0.006, rx: 0.138, rz: 0.088 },
      { y: 1.325, cz: -0.004, rx: 0.122, rz: 0.076 },
      { y: 1.360, cz:  0.001, rx: 0.056, rz: 0.052 },
      { y: 1.390, cz:  0.004, rx: 0.042, rz: 0.044 },
      { y: 1.435, cz:  0.006, rx: 0.039, rz: 0.042 },
      { y: 1.470, cz:  0.007, rx: 0.038, rz: 0.041 }
    ].map((p) => ({ ...p, t: (p.y - ySplitBase) / (yBodyTop - ySplitBase) }));

    function sampleTorsoAtY(y) {
      const t = Math.max(0, Math.min(1, (y - ySplitBase) / (yBodyTop - ySplitBase)));
      const n = torsoProfile.length;
      let i = 0;
      for (; i < n - 2; i++) {
        if (t <= torsoProfile[i + 1].t) break;
      }
      const p0 = torsoProfile[Math.max(0, i - 1)];
      const p1 = torsoProfile[i];
      const p2 = torsoProfile[i + 1];
      const p3 = torsoProfile[Math.min(n - 1, i + 2)];
      const span = p2.t - p1.t || 1e-6;
      const u = Math.max(0, Math.min(1, (t - p1.t) / span));
      const u2 = u * u, u3 = u2 * u;
      const catmull = (a, b, c, d) =>
        0.5 * ((2 * b) + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3);
      return {
        y,
        cz: catmull(p0.cz, p1.cz, p2.cz, p3.cz),
        rx: catmull(p0.rx, p1.rx, p2.rx, p3.rx),
        rz: catmull(p0.rz, p1.rz, p2.rz, p3.rz)
      };
    }

    function evalFemaleTorsoSurface(y, angle, easeBust = 0.45, withPelvisArch = true) {
      const prof = sampleTorsoAtY(y);
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      let x = cosA * prof.rx;
      let z = prof.cz + sinA * prof.rz;
      let localY = y;

      if (withPelvisArch && y < 0.885) {
        const hipFade = Math.max(0, 1 - (y - ySplitBase) / (0.885 - ySplitBase));
        const outerFactor = Math.pow(Math.abs(cosA), 1.45);
        localY += hipFade * outerFactor * 0.026;
        if (sinA > 0) localY -= hipFade * sinA * 0.008;

        if (y < 0.872) {
          const pinch = Math.pow(1 - (y - ySplitBase) / (0.872 - ySplitBase), 1.4);
          const centerMask = Math.exp(-Math.pow(cosA / 0.22, 2));
          if (sinA > 0) z -= pinch * centerMask * 0.012;
          else z += pinch * centerMask * 0.010;
        }
      }

      if (sinA > 0.0 && y > 1.110 && y < 1.285) {
        const bt = (y - 1.110) / (1.285 - 1.110);
        const envY = Math.pow(Math.sin(bt * Math.PI), 1.15) * (1.35 - 0.65 * bt);
        const absCos = Math.abs(cosA);
        const leftDist = (absCos - 0.40) / 0.31;
        const rawMound = Math.exp(-leftDist * leftDist * 1.65);
        const bridgedMound = absCos < 0.40 ? Math.max(rawMound, easeBust) : rawMound;
        const frontMask = smoothstep(0.0, 0.38, sinA);

        z += envY * bridgedMound * frontMask * 0.027;
        x += Math.sign(cosA) * envY * rawMound * frontMask * 0.003;
      }

      if (sinA > 0.2 && y > 1.300 && y < 1.355) {
        const clavH = Math.sin(((y - 1.300) / 0.055) * Math.PI);
        const clavSide = Math.sin(Math.min(1, Math.abs(cosA) * 1.15) * Math.PI);
        z += clavH * clavSide * 0.0024;
      }

      if (sinA > 0.25 && y > 0.890 && y < 1.070) {
        const bellyH = Math.sin(((y - 0.890) / 0.180) * Math.PI);
        const bellyX = Math.max(0, 1 - Math.pow(Math.abs(cosA) / 0.55, 2));
        z += bellyH * bellyX * 0.0035;
      }

      if (sinA < -0.10 && y < 1.340) {
        const spineGroove = Math.exp(-Math.pow(cosA / 0.11, 2)) * 0.0048;
        z += spineGroove;

        if (y > 1.130 && y < 1.300) {
          const scapH = Math.sin(((y - 1.130) / 0.170) * Math.PI);
          const scapSide = Math.exp(-Math.pow((Math.abs(cosA) - 0.44) / 0.22, 2));
          z -= scapH * scapSide * 0.0040;
        }

        if (y > 0.790 && y < 0.945) {
          const gt = (y - 0.790) / (0.945 - 0.790);
          const gluteH = Math.pow(Math.sin(gt * Math.PI), 1.15);
          const gluteDist = (Math.abs(cosA) - 0.44) / 0.34;
          const gluteMound = Math.exp(-gluteDist * gluteDist * 1.4);
          const backMask = smoothstep(0.10, 0.45, -sinA);
          z -= gluteH * gluteMound * backMask * 0.015;
        }
      }

      return [x, localY, z, prof];
    }

    function evalTorsoGarmentPoint(y, angle, offset, easeBust = 0.45, withPelvisArch = false) {
      const clampedY = Math.min(1.42, Math.max(0.79, y));
      const [bx, by, bz, prof] = evalFemaleTorsoSurface(clampedY, angle, easeBust, withPelvisArch);
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      const nx0 = cosA / (prof.rx || 0.1);
      const nz0 = sinA / (prof.rz || 0.1);
      const nHorizLen = Math.hypot(nx0, nz0) || 1;
      const nx = nx0 / nHorizLen;
      const nz = nz0 / nHorizLen;

      const dy = 0.004;
      const pUp = sampleTorsoAtY(Math.min(1.42, clampedY + dy));
      const pDn = sampleTorsoAtY(Math.max(0.79, clampedY - dy));
      const drx = (pUp.rx - pDn.rx) / (2 * dy);
      const drz = (pUp.rz - pDn.rz) / (2 * dy);
      const dcz = (pUp.cz - pDn.cz) / (2 * dy);

      const dSlope = drx * cosA * cosA + (drz * sinA + dcz) * sinA;
      const ny = dSlope < 0 ? Math.min(1.2, -dSlope * 0.55) : 0;
      const len3 = Math.hypot(nx, ny, nz) || 1;

      return [
        bx + (nx / len3) * offset,
        by + (ny / len3) * offset,
        bz + (nz / len3) * offset
      ];
    }

    const legProfile = [
      { y: 0.778, cx: 0.078, cz: -0.004, rx: 0.072, rz: 0.078 },
      { y: 0.720, cx: 0.078, cz: -0.002, rx: 0.068, rz: 0.073 },
      { y: 0.625, cx: 0.077, cz:  0.002, rx: 0.061, rz: 0.066 },
      { y: 0.530, cx: 0.075, cz:  0.005, rx: 0.050, rz: 0.055 },
      { y: 0.455, cx: 0.074, cz:  0.006, rx: 0.043, rz: 0.047 },
      { y: 0.375, cx: 0.074, cz: -0.002, rx: 0.045, rz: 0.049 },
      { y: 0.298, cx: 0.074, cz: -0.010, rx: 0.048, rz: 0.054 },
      { y: 0.210, cx: 0.074, cz: -0.007, rx: 0.037, rz: 0.043 },
      { y: 0.135, cx: 0.073, cz: -0.005, rx: 0.030, rz: 0.036 },
      { y: 0.068, cx: 0.073, cz: -0.004, rx: 0.028, rz: 0.034 }
    ];

    function sampleLegAtY(y) {
      if (y >= legProfile[0].y) return legProfile[0];
      if (y <= legProfile[legProfile.length - 1].y) return legProfile[legProfile.length - 1];
      for (let i = 0; i < legProfile.length - 1; i++) {
        const a = legProfile[i], b = legProfile[i + 1];
        if (y <= a.y && y >= b.y) {
          const f = (a.y - y) / (a.y - b.y);
          const sf = f * f * (3 - 2 * f);
          return {
            y,
            cx: a.cx + (b.cx - a.cx) * sf,
            cz: a.cz + (b.cz - a.cz) * sf,
            rx: a.rx + (b.rx - a.rx) * sf,
            rz: a.rz + (b.rz - a.rz) * sf
          };
        }
      }
    }

    function sampleFootHull(t) {
      const baseZ = (-0.043 + t * 0.172) * 0.95;
      let halfW;
      if (t < 0.25) halfW = 0.012 + Math.sin((t / 0.25) * Math.PI * 0.5) * 0.015;
      else if (t < 0.62) halfW = 0.027 + Math.pow((t - 0.25) / 0.37, 1.2) * 0.007;
      else halfW = 0.034 + Math.sin(((t - 0.62) / 0.38) * Math.PI * 0.65) * 0.007;
      halfW = halfW * 0.93 + 0.006;

      let yTop;
      if (t < 0.18) yTop = 0.028 + Math.sin((t / 0.18) * Math.PI * 0.5) * 0.042;
      else if (t < 0.34) yTop = 0.070 + Math.sin(((t - 0.18) / 0.16) * Math.PI * 0.5) * 0.006;
      else yTop = 0.076 - Math.pow((t - 0.34) / 0.66, 0.85) * 0.050;
      return { z: baseZ, halfW, yTop };
    }

    const armSections = [
      { pos: [0.166, 0.857,  0.022], rx: 0.018, rz: 0.024, tiltZ:  0.00 },
      { pos: [0.169, 0.912,  0.015], rx: 0.025, rz: 0.027, tiltZ:  0.00 },
      { pos: [0.172, 1.002,  0.002], rx: 0.032, rz: 0.034, tiltZ:  0.00 },
      { pos: [0.170, 1.082, -0.012], rx: 0.029, rz: 0.032, tiltZ:  0.00 },
      { pos: [0.164, 1.165, -0.010], rx: 0.033, rz: 0.036, tiltZ:  0.00 },
      { pos: [0.155, 1.235, -0.008], rx: 0.035, rz: 0.038, tiltZ: -0.14 },
      { pos: [0.141, 1.286, -0.006], rx: 0.033, rz: 0.038, tiltZ: -0.34 },
      { pos: [0.120, 1.320, -0.006], rx: 0.024, rz: 0.035, tiltZ: -0.56 }
    ];

    function sampleArmAtY(y) {
      const topIdx = armSections.length - 1;
      if (y >= armSections[topIdx].pos[1]) return armSections[topIdx];
      if (y <= armSections[0].pos[1]) return armSections[0];
      for (let i = 0; i < topIdx; i++) {
        const a = armSections[i], b = armSections[i + 1];
        if (y >= a.pos[1] && y <= b.pos[1]) {
          const f = (y - a.pos[1]) / (b.pos[1] - a.pos[1]);
          return {
            pos: [
              a.pos[0] + (b.pos[0] - a.pos[0]) * f,
              y,
              a.pos[2] + (b.pos[2] - a.pos[2]) * f
            ],
            rx: a.rx + (b.rx - a.rx) * f,
            rz: a.rz + (b.rz - a.rz) * f,
            tiltZ: a.tiltZ + (b.tiltZ - a.tiltZ) * f
          };
        }
      }
    }

    // =====================================================
    // 5. BUILDER PAKAIAN ANTI-TEMBUS & TANPA CELAH SELANGKANGAN
    // =====================================================
    function createTorsoGarment(opts = {}) {
      const {
        yBot = 0.96,
        yTop = 1.345,
        offset = 0.011,
        flareBot = 0.0,
        easeBust = 0.50,
        vNeckDepth = 0.0,
        openGap = 0.0,
        strapTop = false,
        backDip = 0.006,
        mat,
        innerMat = null,
        hSegs = 46,
        rSegs = 64
      } = opts;

      const safeOffset = Math.max(0.010, offset);
      const positions = [];
      const uvs = [];
      const indices = [];

      const uMin = openGap > 0 ? 0.5 + openGap : 0.0;
      const uMax = openGap > 0 ? 1.5 - openGap : 1.0;

      for (let ih = 0; ih <= hSegs; ih++) {
        const vf = ih / hSegs;
        const y = yBot + (yTop - yBot) * vf;

        for (let j = 0; j <= rSegs; j++) {
          const uf = j / rSegs;
          const uMapped = uMin + (uMax - uMin) * uf;
          const angle = Math.PI * 1.5 - uMapped * Math.PI * 2;
          const cosA = Math.cos(angle);
          const sinA = Math.sin(angle);

          let localY = y;
          if (vNeckDepth > 0 && vf > 0.65 && sinA > 0) {
            const frontCenter = Math.exp(-Math.pow(cosA / 0.36, 2));
            const topMask = smoothstep(0.65, 1.0, vf);
            localY -= frontCenter * topMask * vNeckDepth;
          }
          if (backDip > 0 && sinA < -0.2 && vf > 0.88) {
            localY -= Math.abs(sinA) * smoothstep(0.88, 1.0, vf) * backDip;
          }
          if (strapTop && vf > 0.78) {
            const sideSlope = Math.pow(Math.abs(cosA), 1.4);
            localY -= sideSlope * smoothstep(0.78, 1.0, vf) * 0.025;
          }

          const flare = flareBot * Math.pow(1 - vf, 1.5);
          const [gx, gy, gz] = evalTorsoGarmentPoint(localY, angle, safeOffset + flare, easeBust, false);
          positions.push(gx, gy, gz);
          uvs.push(uf * 2.0, vf);
        }
      }

      const stride = rSegs + 1;
      for (let ih = 0; ih < hSegs; ih++) {
        for (let j = 0; j < rSegs; j++) {
          const a = ih * stride + j;
          const b = a + 1;
          const c = (ih + 1) * stride + j;
          const d = c + 1;
          indices.push(a, b, c);
          indices.push(b, d, c);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      weldSeamNormals(geo);

      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, mat));
      if (innerMat) g.add(new THREE.Mesh(geo, innerMat));
      return g;
    }

    function createSkirtMesh(opts = {}) {
      const {
        yTop = 1.015,
        yBot = 0.64,
        offsetTop = 0.012,
        rxBot = 0.23,
        rzBot = 0.19,
        pleats = 0,
        pleatDepth = 0.011,
        ruffles = 0,
        ruffleAmp = 0.012,
        curvePow = 0.72,
        wrapSlit = false,
        minClearance = 0.015,
        mat,
        innerMat = null,
        hSegs = 32,
        rSegs = 96
      } = opts;

      const topProf = sampleTorsoAtY(yTop);
      const positions = [];
      const uvs = [];
      const indices = [];

      const rxTop = topProf.rx + offsetTop;
      const rzTop = topProf.rz + offsetTop;
      const czTop = topProf.cz;
      const czBot = -0.004;

      for (let ih = 0; ih <= hSegs; ih++) {
        const vf = ih / hSegs;
        const y = yTop + (yBot - yTop) * vf;
        const flare = Math.pow(vf, curvePow);

        const rx = rxTop + (rxBot - rxTop) * flare;
        const rz = rzTop + (rzBot - rzTop) * flare;
        const cz = czTop + (czBot - czTop) * flare;

        for (let j = 0; j <= rSegs; j++) {
          const uf = j / rSegs;
          const angle = Math.PI * 1.5 - uf * Math.PI * 2;
          const cosA = Math.cos(angle);
          const sinA = Math.sin(angle);

          let wave = 0;
          if (pleats > 0) {
            const pPhase = uf * pleats * Math.PI * 2;
            const saw = Math.sin(pPhase) + Math.sin(pPhase * 2) * 0.22;
            wave += saw * pleatDepth * smoothstep(0.05, 0.85, vf);
          }
          if (ruffles > 0) {
            wave += Math.sin(uf * ruffles * Math.PI * 2) * ruffleAmp * Math.pow(vf, 1.4);
          }

          let localY = y;
          if (ruffles > 0) {
            localY += Math.cos(uf * ruffles * Math.PI * 2) * (ruffleAmp * 0.4) * Math.pow(vf, 2.0);
          }

          let x = cosA * (rx + wave);
          let z = cz + sinA * (rz + wave);
          if (wrapSlit && sinA > 0.7 && vf > 0.75) {
            x += cosA * 0.008 * smoothstep(0.75, 1.0, vf);
          }

          if (y >= 0.785) {
            const [bx, , bz, prof] = evalFemaleTorsoSurface(Math.min(1.4, y), angle, 0.3, false);
            const rBody = Math.hypot(bx, bz - prof.cz);
            const dxS = x;
            const dzS = z - prof.cz;
            const rSkirt = Math.hypot(dxS, dzS) || 0.001;
            const reqR = rBody + minClearance;
            if (rSkirt < reqR) {
              const scale = reqR / rSkirt;
              x = dxS * scale;
              z = prof.cz + dzS * scale;
            }
          } else {
            const leg = sampleLegAtY(y);
            const hullRx = leg.cx + leg.rx + minClearance;
            const hullRz = leg.rz + minClearance;
            const dxS = x / hullRx;
            const dzS = (z - leg.cz) / hullRz;
            const ellDist = Math.hypot(dxS, dzS);
            if (ellDist < 1.0 && ellDist > 0.001) {
              x = (dxS / ellDist) * hullRx;
              z = leg.cz + (dzS / ellDist) * hullRz;
            }
          }

          positions.push(x, localY, z);
          uvs.push(uf * 2.0, 1 - vf);
        }
      }

      const stride = rSegs + 1;
      for (let ih = 0; ih < hSegs; ih++) {
        for (let j = 0; j < rSegs; j++) {
          const a = ih * stride + j;
          const b = a + 1;
          const c = (ih + 1) * stride + j;
          const d = c + 1;
          indices.push(a, c, b);
          indices.push(b, c, d);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      weldSeamNormals(geo);

      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, mat));
      if (innerMat) g.add(new THREE.Mesh(geo, innerMat));
      return g;
    }

    function createSleevePair(opts = {}) {
      const {
        yEnd = 1.18,
        offset = 0.012,
        puff = 0.0,
        flareEnd = 0.0,
        kimonoHang = 0.0,
        cuffBandMat = null,
        mat,
        innerMat = null,
        hSegs = 28,
        rSegs = 32
      } = opts;

      const safeOffset = Math.max(0.012, offset);
      const yShoulder = 1.320;
      const group = new THREE.Group();

      [-1, 1].forEach((side) => {
        const positions = [];
        const uvs = [];
        const indices = [];

        const ringsData = [
          { pos: [0.086, 1.340, -0.004], rx: 0.014, rz: 0.032, tiltZ: -0.78, vf: 0.0, off: safeOffset, puffV: 0, flareV: 0 },
          { pos: [0.105, 1.332, -0.005], rx: 0.025, rz: 0.037, tiltZ: -0.66, vf: 0.02, off: safeOffset, puffV: puff * 0.25, flareV: 0 }
        ];

        for (let ih = 0; ih <= hSegs; ih++) {
          const vf = ih / hSegs;
          const y = yShoulder + (yEnd - yShoulder) * vf;
          const s = sampleArmAtY(y);
          ringsData.push({
            pos: s.pos,
            rx: s.rx,
            rz: s.rz,
            tiltZ: s.tiltZ,
            vf,
            off: safeOffset,
            puffV: puff * Math.sin(vf * Math.PI),
            flareV: flareEnd * Math.pow(vf, 1.8)
          });
        }

        const totalRings = ringsData.length;
        for (let ir = 0; ir < totalRings; ir++) {
          const r = ringsData[ir];
          const cosZ = Math.cos(r.tiltZ);
          const sinZ = Math.sin(r.tiltZ);
          const rx = r.rx + r.off + r.puffV + r.flareV;
          const rz = r.rz + r.off + r.puffV + r.flareV;

          for (let j = 0; j <= rSegs; j++) {
            const uf = j / rSegs;
            const angle = uf * Math.PI * 2;
            const lx = Math.cos(angle) * rx;
            const lz = Math.sin(angle) * rz;

            const x2 = lx * cosZ;
            const y2 = lx * sinZ;

            let dropY = 0;
            if (kimonoHang > 0 && Math.sin(angle) < 0.2) {
              dropY = -kimonoHang * smoothstep(0.15, 0.9, r.vf) * Math.pow(Math.max(0, 0.2 - Math.sin(angle)) / 1.2, 1.1);
            }

            positions.push(side * (r.pos[0] + x2), r.pos[1] + y2 + dropY, r.pos[2] + lz);
            uvs.push(uf, 1 - r.vf);
          }
        }

        const stride = rSegs + 1;
        for (let ir = 0; ir < totalRings - 1; ir++) {
          for (let j = 0; j < rSegs; j++) {
            const a = ir * stride + j;
            const b = a + 1;
            const c = (ir + 1) * stride + j;
            const d = c + 1;
            if (side === -1) {
              indices.push(a, c, b);
              indices.push(b, c, d);
            } else {
              indices.push(a, b, c);
              indices.push(b, d, c);
            }
          }
        }

        const capCenterIdx = positions.length / 3;
        positions.push(side * 0.084, 1.340, -0.004);
        uvs.push(0.5, 1.0);
        for (let j = 0; j < rSegs; j++) {
          if (side === -1) indices.push(capCenterIdx, j, j + 1);
          else indices.push(capCenterIdx, j + 1, j);
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        geo.setIndex(indices);
        geo.computeVertexNormals();
        weldSeamNormals(geo);

        group.add(new THREE.Mesh(geo, mat));
        if (innerMat) group.add(new THREE.Mesh(geo, innerMat));

        if (cuffBandMat) {
          const sEnd = sampleArmAtY(yEnd);
          const cuff = new THREE.Mesh(
            new THREE.TorusGeometry((sEnd.rx + sEnd.rz) * 0.5 + safeOffset + flareEnd + 0.002, 0.004, 10, 24),
            cuffBandMat
          );
          cuff.position.set(side * sEnd.pos[0], yEnd, sEnd.pos[2]);
          cuff.rotation.x = Math.PI / 2;
          group.add(cuff);
        }
      });
      return group;
    }

    // PEMBUAT CELANA TERPADU (Panggul + Pelana Selangkangan + Kaki menyatu 100% tanpa celah alat kelamin!)
    function createPantsOrLeggings(opts = {}) {
      const {
        yWaist = 1.01,
        yEnd = 0.12,
        offset = 0.010,
        baggy = 0.0,
        flareHem = 0.0,
        mat,
        innerMat = null,
        hasBelt = false,
        beltMat = null,
        hasPocket = false
      } = opts;

      const safeOffset = Math.max(0.009, offset);
      const group = new THREE.Group();

      const R_TORSO = 64;
      const HALF = R_TORSO / 2;
      const K_BRIDGE = 5;
      const R_LEG = HALF + (K_BRIDGE + 1);
      const PELVIS_H_SEGS = 20;
      const LEG_H_SEGS = 34;

      const positions = [];
      const uvs = [];
      const indices = [];

      function pushP(x, y, z, u, v) {
        const idx = positions.length / 3;
        positions.push(x, y, z);
        uvs.push(u, v);
        return idx;
      }

      // 1. Bagian Pinggang & Panggul (ySplitBase = 0.790 -> yWaist)
      const pelvisRings = [];
      const pelvisOff = safeOffset + baggy * 0.28;
      for (let ih = 0; ih <= PELVIS_H_SEGS; ih++) {
        const vf = ih / PELVIS_H_SEGS;
        const y = ySplitBase + (yWaist - ySplitBase) * vf;
        const ring = [];
        for (let j = 0; j <= R_TORSO; j++) {
          const u = j / R_TORSO;
          const angle = Math.PI * 1.5 - u * Math.PI * 2;
          const [gx, gy, gz] = evalTorsoGarmentPoint(y, angle, pelvisOff, 0, true);
          ring.push(pushP(gx, gy, gz, u * 2, vf));
        }
        pelvisRings.push(ring);
      }

      for (let ih = 0; ih < PELVIS_H_SEGS; ih++) {
        for (let j = 0; j < R_TORSO; j++) {
          const a = pelvisRings[ih][j];
          const b = pelvisRings[ih][j + 1];
          const c = pelvisRings[ih + 1][j];
          const d = pelvisRings[ih + 1][j + 1];
          indices.push(a, b, c);
          indices.push(b, d, c);
        }
      }

      // 2. Jembatan Pelana Selangkangan (menutup rapat dari depan ke belakang tanpa celah sedikitpun!)
      const splitRing = pelvisRings[0];
      const pFrontIdx = splitRing[HALF];
      const pBackIdx = splitRing[0];
      const pFrontZ = positions[pFrontIdx * 3 + 2];
      const pFrontY = positions[pFrontIdx * 3 + 1];
      const pBackZ = positions[pBackIdx * 3 + 2];
      const pBackY = positions[pBackIdx * 3 + 1];

      const bridgeIndices = [];
      for (let k = 1; k <= K_BRIDGE; k++) {
        const f = k / (K_BRIDGE + 1);
        const bz = pFrontZ + (pBackZ - pFrontZ) * f;
        // Turun lebih rendah (~1.3 cm di bawah selangkangan kulit) agar tidak tembus dan tidak berlubang
        const saddleDip = Math.sin(f * Math.PI) * (0.014 + safeOffset * 0.85);
        const by = pFrontY + (pBackY - pFrontY) * f - saddleDip;
        const bu = 0.5 * (1 - f);
        bridgeIndices.push(pushP(0, by, bz, bu, 0));
      }

      const leftTopIndices = [];
      for (let j = 0; j <= HALF; j++) leftTopIndices.push(splitRing[j]);
      for (let k = 0; k < K_BRIDGE; k++) leftTopIndices.push(bridgeIndices[k]);
      leftTopIndices.push(splitRing[0]);

      const rightTopIndices = [];
      for (let j = HALF; j <= R_TORSO; j++) rightTopIndices.push(splitRing[j]);
      for (let k = K_BRIDGE - 1; k >= 0; k--) rightTopIndices.push(bridgeIndices[k]);
      rightTopIndices.push(splitRing[HALF]);

      // 3. Kedua Pipa Celana menyambung langsung dari pelana panggul sampai yEnd
      [-1, 1].forEach((side) => {
        const topRing = side === -1 ? leftTopIndices : rightTopIndices;
        const topPos = topRing.map((idx) => [
          positions[idx * 3],
          positions[idx * 3 + 1],
          positions[idx * 3 + 2]
        ]);

        const legRings = [topRing];
        const morphDist = Math.min(0.16, Math.max(0.055, (0.785 - yEnd) * 0.82));

        for (let il = 1; il <= LEG_H_SEGS; il++) {
          const vf = il / LEG_H_SEGS;
          const yTarget = 0.778 + (yEnd - 0.778) * vf;
          const s = sampleLegAtY(yTarget);
          const cx = side * s.cx;
          const ring = [];

          const morphT = Math.min(1, (0.785 - yTarget) / morphDist);
          const morphBlend = morphT * morphT * (3 - 2 * morphT);
          const baggyFade = baggy * smoothstep(0.76, 0.54, yTarget);
          const extra = safeOffset + baggyFade + flareHem * Math.pow(vf, 2);

          for (let j = 0; j <= R_LEG; j++) {
            let angle;
            if (j <= HALF) {
              const frac = j / HALF;
              angle = (side === -1 ? 1.5 * Math.PI : 0.5 * Math.PI) - frac * Math.PI;
            } else {
              const frac = (j - HALF) / (K_BRIDGE + 1);
              angle = (side === -1 ? 0.5 * Math.PI : -0.5 * Math.PI) - frac * Math.PI;
            }

            const cosA = Math.cos(angle);
            const sinA = Math.sin(angle);

            let tx = cx + cosA * (s.rx + extra);
            // Cegah pipa celana kiri & kanan saling memotong di x=0 di area selangkangan atas
            if (yTarget > 0.71 && side * tx < 0.001) {
              tx = side * 0.001;
            }
            const tz = s.cz + sinA * (s.rz + extra);
            const ty = yTarget;

            const [ox, oy, oz] = topPos[j];
            const x = ox + (tx - ox) * morphBlend;
            const y = oy + (ty - oy) * morphBlend;
            const z = oz + (tz - oz) * morphBlend;

            ring.push(pushP(x, y, z, (j / R_LEG) * 2, 1 - vf));
          }
          legRings.push(ring);
        }

        for (let il = 0; il < LEG_H_SEGS; il++) {
          for (let j = 0; j < R_LEG; j++) {
            const a = legRings[il][j];
            const b = legRings[il][j + 1];
            const c = legRings[il + 1][j];
            const d = legRings[il + 1][j + 1];
            indices.push(a, c, b);
            indices.push(b, c, d);
          }
        }

        if (hasPocket && yEnd < 0.55) {
          const pock = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.095, 0.070), mat);
          pock.position.set(side * (0.078 + 0.068 + safeOffset + baggy * 0.9), 0.62, 0.004);
          group.add(pock);
        }
      });

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      weldSeamNormals(geo);

      group.add(new THREE.Mesh(geo, mat));
      if (innerMat) group.add(new THREE.Mesh(geo, innerMat));

      if (hasBelt && beltMat) {
        group.add(createTorsoGarment({
          yBot: yWaist - 0.032,
          yTop: yWaist + 0.004,
          offset: safeOffset + baggy * 0.28 + 0.005,
          backDip: 0,
          mat: beltMat,
          hSegs: 4
        }));
        const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.024, 0.010), toonMat(0xe5c158));
        const prof = sampleTorsoAtY(yWaist - 0.015);
        buckle.position.set(0, yWaist - 0.015, prof.cz + prof.rz + safeOffset + baggy * 0.28 + 0.010);
        group.add(buckle);
      }

      return group;
    }

    // Celana Pengaman Dalam (Safety Shorts / Spats) di bawah rok agar tidak ada celah sedikitpun
    function createSafetyShorts(colorHex = 0x222533) {
      return createPantsOrLeggings({
        yWaist: 0.91,
        yEnd: 0.725,
        offset: 0.009,
        mat: toonMat(colorHex),
        innerMat: innerLiningMat(colorHex)
      });
    }

    function createSocksPair(yTop = 0.40, mat) {
      const group = new THREE.Group();
      const hSegs = 22;
      const rSegs = 36;
      [-1, 1].forEach((side) => {
        const positions = [];
        const uvs = [];
        const indices = [];
        for (let ih = 0; ih <= hSegs; ih++) {
          const vf = ih / hSegs;
          const y = yTop + (0.068 - yTop) * vf;
          const s = sampleLegAtY(y);
          const off = 0.0055;
          for (let j = 0; j <= rSegs; j++) {
            const uf = j / rSegs;
            const angle = uf * Math.PI * 2;
            positions.push(
              side * s.cx + Math.cos(angle) * (s.rx + off),
              y,
              s.cz + Math.sin(angle) * (s.rz + off)
            );
            uvs.push(uf, 1 - vf);
          }
        }
        const stride = rSegs + 1;
        for (let ih = 0; ih < hSegs; ih++) {
          for (let j = 0; j < rSegs; j++) {
            const a = ih * stride + j;
            const b = a + 1;
            const c = (ih + 1) * stride + j;
            const d = c + 1;
            indices.push(a, b, c);
            indices.push(b, d, c);
          }
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        geo.setIndex(indices);
        geo.computeVertexNormals();
        weldSeamNormals(geo);
        group.add(new THREE.Mesh(geo, mat));
      });
      return group;
    }

    function createShoeLastMesh(side, mat, opts = {}) {
      const { openTop = false, heightAdd = 0.008, widthAdd = 0.0055 } = opts;
      const zRings = 24;
      const rSegs = 28;
      const positions = [];
      const indices = [];

      for (let i = 0; i <= zRings; i++) {
        const t = i / zRings;
        const hull = sampleFootHull(Math.min(1, t * 1.08));
        const z = -0.048 + t * 0.208;
        const halfW = hull.halfW + widthAdd;
        const yBot = 0.001;
        let yTop = hull.yTop + heightAdd;
        if (openTop && t > 0.18 && t < 0.70) {
          yTop = Math.max(0.036, hull.yTop - 0.008);
        }

        for (let j = 0; j <= rSegs; j++) {
          const ang = (j / rSegs) * Math.PI * 2;
          const cosA = Math.cos(ang);
          const sinA = Math.sin(ang);
          const x = side * 0.003 + cosA * halfW;
          let y = sinA >= 0
            ? yBot + (yTop - yBot) * (0.28 + 0.72 * Math.pow(sinA, 0.75))
            : yBot + (yTop - yBot) * 0.28 * (1 - Math.pow(Math.abs(sinA), 0.45));
          if (openTop && t > 0.22 && t < 0.68 && sinA > 0.45) {
            y = Math.min(y, 0.038);
          }
          positions.push(x, y, z);
        }
      }

      const st = rSegs + 1;
      for (let i = 0; i < zRings; i++) {
        for (let j = 0; j < rSegs; j++) {
          const a = i * st + j, b = a + 1, c = (i + 1) * st + j, d = c + 1;
          indices.push(a, b, c, b, d, c);
        }
      }
      const backIdx = positions.length / 3;
      positions.push(0, 0.03, -0.052);
      for (let j = 0; j < rSegs; j++) indices.push(backIdx, j + 1, j);

      const frontStart = zRings * st;
      const frontIdx = positions.length / 3;
      positions.push(side * 0.005, 0.016, 0.165);
      for (let j = 0; j < rSegs; j++) indices.push(frontIdx, frontStart + j, frontStart + j + 1);

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      weldSeamNormals(geo);

      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, mat));
      if (openTop) {
        g.add(new THREE.Mesh(geo, innerLiningMat(0x2a2020)));
      }
      return g;
    }

    function createFootwear(type = 'loafers', mainColor = 0x5c3424, accentColor = 0xffffff) {
      const group = new THREE.Group();
      const mainMat = toonMat(mainColor);
      const soleMat = toonMat(type === 'sneakers' ? 0xf7f5f2 : 0x261d1b);
      const accMat = toonMat(accentColor);

      [-1, 1].forEach((side) => {
        const shoe = new THREE.Group();
        shoe.position.set(side * 0.076, 0.0, 0.002);
        shoe.rotation.y = side * 0.032;
        group.add(shoe);

        if (type === 'geta') {
          const board = new THREE.Mesh(new THREE.BoxGeometry(0.086, 0.014, 0.215), mainMat);
          board.position.set(0, 0.022, 0.054);
          shoe.add(board);
          [-0.015, 0.112].forEach((tz) => {
            const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.016, 0.016), mainMat);
            tooth.position.set(0, 0.008, tz);
            shoe.add(tooth);
          });
          const strapCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.040, 0.030, 0.025),
            new THREE.Vector3(0, 0.078, 0.105),
            new THREE.Vector3(0.040, 0.030, 0.025)
          ]);
          shoe.add(new THREE.Mesh(new THREE.TubeGeometry(strapCurve, 16, 0.0065, 8, false), accMat));
          return;
        }

        if (type === 'sandals') {
          const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.044, 0.008, 22), soleMat);
          sole.scale.set(0.95, 1, 2.58);
          sole.position.set(0, 0.004, 0.055);
          shoe.add(sole);

          const frontStrap = new THREE.Mesh(new THREE.TorusGeometry(0.040, 0.0055, 8, 20, Math.PI), mainMat);
          frontStrap.position.set(0, 0.012, 0.102);
          shoe.add(frontStrap);

          const ankleStrap = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.0045, 8, 22), mainMat);
          ankleStrap.position.set(0, 0.082, -0.003);
          ankleStrap.rotation.x = Math.PI / 2;
          shoe.add(ankleStrap);
          return;
        }

        const isOpen = (type === 'pumps' || type === 'mary_jane' || type === 'loafers');
        shoe.add(createShoeLastMesh(side, mainMat, {
          openTop: isOpen,
          heightAdd: type === 'sneakers' ? 0.010 : 0.008,
          widthAdd: 0.0055
        }));

        const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.044, 0.010, 22), soleMat);
        sole.scale.set(0.98, 1.0, 2.62);
        sole.position.set(side * 0.002, 0.005, 0.055);
        shoe.add(sole);

        if (type === 'pumps' || type === 'boots_ankle' || type === 'boots_high') {
          const heel = new THREE.Mesh(new THREE.BoxGeometry(0.030, 0.022, 0.034), soleMat);
          heel.position.set(0, 0.011, -0.024);
          shoe.add(heel);
        }

        if (type === 'mary_jane' || type === 'loafers') {
          const strap = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.009, 0.018), type === 'mary_jane' ? mainMat : accMat);
          strap.position.set(0, 0.068, 0.044);
          shoe.add(strap);
        }

        if (type === 'boots_ankle' || type === 'boots_high') {
          const yTopBoot = type === 'boots_high' ? 0.365 : 0.165;
          const hSegs = 14, rSegs = 26;
          const pos = [], idx = [];
          for (let i = 0; i <= hSegs; i++) {
            const vf = i / hSegs;
            const y = 0.068 + (yTopBoot - 0.068) * vf;
            const s = sampleLegAtY(y);
            const off = 0.0085 + vf * 0.003;
            for (let j = 0; j <= rSegs; j++) {
              const ang = (j / rSegs) * Math.PI * 2;
              pos.push(
                (s.cx - 0.076) * side + Math.cos(ang) * (s.rx + off),
                y,
                s.cz + Math.sin(ang) * (s.rz + off)
              );
            }
          }
          const st = rSegs + 1;
          for (let i = 0; i < hSegs; i++) {
            for (let j = 0; j < rSegs; j++) {
              const a = i * st + j, b = a + 1, c = (i + 1) * st + j, d = c + 1;
              idx.push(a, b, c, b, d, c);
            }
          }
          const bGeo = new THREE.BufferGeometry();
          bGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
          bGeo.setIndex(idx);
          bGeo.computeVertexNormals();
          weldSeamNormals(bGeo);
          shoe.add(new THREE.Mesh(bGeo, mainMat));

          if (type === 'boots_high' || accentColor !== mainColor) {
            const sTop = sampleLegAtY(yTopBoot);
            const cuff = new THREE.Mesh(
              new THREE.TorusGeometry((sTop.rx + sTop.rz) * 0.5 + 0.011, 0.008, 10, 24),
              accMat
            );
            cuff.position.set((sTop.cx - 0.076) * side, yTopBoot, sTop.cz);
            cuff.rotation.x = Math.PI / 2;
            shoe.add(cuff);
          }
        }
      });
      return group;
    }

    function createRibbonBow(colorHex, scale = 1.0) {
      const g = new THREE.Group();
      const mat = toonMat(colorHex);
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.013, 12, 12), mat);
      knot.scale.set(1.0, 0.85, 0.75);
      g.add(knot);

      [-1, 1].forEach((side) => {
        const wing = new THREE.Mesh(new THREE.ConeGeometry(0.020, 0.042, 12), mat);
        wing.rotation.z = side * Math.PI * 0.42;
        wing.scale.set(0.75, 1.0, 0.45);
        wing.position.set(side * 0.022, 0.004, 0);
        g.add(wing);

        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.055, 0.004), mat);
        tail.position.set(side * 0.014, -0.028, -0.002);
        tail.rotation.z = side * 0.22;
        g.add(tail);
      });
      g.scale.setScalar(scale);
      return g;
    }

    function createSailorCollar(colorHex, stripeHex) {
      const g = new THREE.Group();
      const mat = toonMat(colorHex);
      const stripeMat = toonMat(stripeHex);
      const collarCape = createTorsoGarment({
        yBot: 1.245,
        yTop: 1.358,
        offset: 0.016,
        flareBot: 0.016,
        easeBust: 0.85,
        openGap: 0.09,
        backDip: 0,
        mat,
        innerMat: innerLiningMat(colorHex),
        hSegs: 14
      });
      g.add(collarCape);

      const stripe = createTorsoGarment({
        yBot: 1.248,
        yTop: 1.258,
        offset: 0.017,
        flareBot: 0.016,
        easeBust: 0.85,
        openGap: 0.09,
        backDip: 0,
        mat: stripeMat,
        hSegs: 3
      });
      g.add(stripe);
      return g;
    }

    function addLapels(target, yBot, yTop, colorHex, offset = 0.017) {
      const mat = toonMat(colorHex);
      [-1, 1].forEach((side) => {
        const [tx, ty, tz] = evalTorsoGarmentPoint(yTop - 0.005, side * 0.9, offset + 0.004, 0.8, false);
        const [mx, my, mz] = evalTorsoGarmentPoint((yTop + yBot) * 0.52, side * 1.15, offset + 0.005, 0.8, false);
        const [bx, by, bz] = evalTorsoGarmentPoint(yBot, side * 1.45, offset + 0.004, 0.8, false);
        const lapelCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(tx, ty, tz),
          new THREE.Vector3(mx, my, mz),
          new THREE.Vector3(bx, by, bz)
        ]);
        const lapel = new THREE.Mesh(new THREE.TubeGeometry(lapelCurve, 16, 0.013, 8, false), mat);
        lapel.scale.set(1.2, 1.0, 0.38);
        target.add(lapel);
      });
    }

    // =====================================================
    // 6. CONTAINER PAKAIAN & 15 STYLE PAKAIAN ANTI-TEMBUS
    // =====================================================
    const outfitContainer = new THREE.Group();
    root.add(outfitContainer);

    // Mendorong lapisan luar agar selalu berada di luar lapisan dalam
    function lapisi(luar, dalam, gap = 0.008, depanSaja = false) {
      luar.updateMatrixWorld(true); dalam.updateMatrixWorld(true);
      const sasaran = [];
      dalam.traverse((o) => { if (o.isMesh) { o.material.side = THREE.DoubleSide; sasaran.push(o); } });
      const ray = new THREE.Raycaster(), v = new THREE.Vector3(), asal = new THREE.Vector3(), arah = new THREE.Vector3();
      const sudah = new Set();
      luar.traverse((o) => {
        if (!o.isMesh || sudah.has(o.geometry)) return;
        const g = o.geometry; sudah.add(g); g.applyMatrix4(o.matrixWorld);
        const P = g.attributes.position;
        if (depanSaja) {
          const ix = g.index.array, sisa = [];
          const depan = (i) => P.getZ(i) > 0 && Math.abs(P.getX(i)) < P.getZ(i) * 0.75;
          for (let i = 0; i < ix.length; i += 3) if (depan(ix[i]) && depan(ix[i + 1]) && depan(ix[i + 2])) sisa.push(ix[i], ix[i + 1], ix[i + 2]);
          g.setIndex(sisa);
        }
        for (let i = 0; i < P.count; i++) {
          v.fromBufferAttribute(P, i);
          asal.set(0, v.y, -0.004);
          arah.subVectors(v, asal);
          const r = arah.length();
          ray.set(asal, arah.normalize());
          const kena = ray.intersectObjects(sasaran, false);
          if (kena.length) {
            const perlu = kena[kena.length - 1].distance + gap;
            if (perlu > r) { v.copy(asal).addScaledVector(arah, perlu); P.setXYZ(i, v.x, v.y, v.z); }
          }
        }
        P.needsUpdate = true; g.computeVertexNormals();
      });
      luar.traverse((o) => { o.position.set(0, 0, 0); o.scale.set(1, 1, 1); o.rotation.set(0, 0, 0); });
      return luar;
    }

    return { THREE, root, createAnimeToonGradient, animeToonGradient, createPlaidTexture, createDenimTexture, createKnitTexture, createYukataTexture, createStripeTexture, plaidRedTex, plaidNavyTex, denimTex, knitTex, yukataTex, sundressStripeTex, smoothstep, weldSeamNormals, toonMat, innerLiningMat, ySplitBase, yBodyTop, torsoProfile, sampleTorsoAtY, evalFemaleTorsoSurface, evalTorsoGarmentPoint, legProfile, sampleLegAtY, sampleFootHull, armSections, sampleArmAtY, createTorsoGarment, createSkirtMesh, createSleevePair, createPantsOrLeggings, createSafetyShorts, createSocksPair, createShoeLastMesh, createFootwear, createRibbonBow, createSailorCollar, addLapels, outfitContainer, lapisi };
}
