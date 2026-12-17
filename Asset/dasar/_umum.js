export function buatAlat(THREE) {
    const root = new THREE.Group();


    // =====================================================
    // 3. GRADIENT MAP & MATERIAL NETRAL SIAP TEKSTUR (.PNG)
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
    const texLoader = new THREE.TextureLoader();

    // Material dasar per kategori (warna netral agar siap menerima tekstur PNG)
    const topMat = new THREE.MeshToonMaterial({ color: 0xf4f2f6, gradientMap: animeToonGradient });
    const topInnerMat = new THREE.MeshToonMaterial({ color: 0x76727c, gradientMap: animeToonGradient, side: THREE.BackSide });

    const bottomMat = new THREE.MeshToonMaterial({ color: 0xd5dae4, gradientMap: animeToonGradient });
    const bottomInnerMat = new THREE.MeshToonMaterial({ color: 0x626773, gradientMap: animeToonGradient, side: THREE.BackSide });
    const spatsMat = new THREE.MeshToonMaterial({ color: 0x2e313d, gradientMap: animeToonGradient });

    const shoeMat = new THREE.MeshToonMaterial({ color: 0xbcbac4, gradientMap: animeToonGradient });
    const shoeInnerMat = new THREE.MeshToonMaterial({ color: 0x45434c, gradientMap: animeToonGradient, side: THREE.BackSide });
    const soleMat = new THREE.MeshToonMaterial({ color: 0xf6f5f8, gradientMap: animeToonGradient });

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
    // 5. BUILDER PAKAIAN DASAR (UV 0..1 BERSIH, ANTI-TEMBUS, TANPA CELAH)
    // =====================================================
    function createTorsoGarment(opts = {}) {
      const {
        yBot = 0.93,
        yTop = 1.350,
        offset = 0.011,
        flareBot = 0.0,
        easeBust = 0.50,
        vNeckDepth = 0.0,
        strapTop = false,
        backDip = 0.005,
        mat = topMat,
        innerMat = topInnerMat,
        hSegs = 46,
        rSegs = 64
      } = opts;

      const safeOffset = Math.max(0.010, offset);
      const positions = [];
      const uvs = [];
      const indices = [];

      for (let ih = 0; ih <= hSegs; ih++) {
        const vf = ih / hSegs;
        const y = yBot + (yTop - yBot) * vf;

        for (let j = 0; j <= rSegs; j++) {
          const uf = j / rSegs; // 0 = belakang, 0.5 = tengah depan dada, 1 = belakang
          const angle = Math.PI * 1.5 - uf * Math.PI * 2;
          const cosA = Math.cos(angle);
          const sinA = Math.sin(angle);

          let localY = y;
          if (vNeckDepth > 0 && vf > 0.65 && sinA > 0) {
            const frontCenter = Math.exp(-Math.pow(cosA / 0.38, 2));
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
          uvs.push(uf, vf); // UV 0..1 bersih (tidak diulang 2x)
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

    function createSleevePair(opts = {}) {
      const {
        yEnd = 1.18,
        offset = 0.012,
        dropShoulder = 0.0, // >0 untuk bahu turun khas kaos oversize
        cuffBand = false,
        mat = topMat,
        innerMat = topInnerMat,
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
          { pos: [0.086, 1.340, -0.004], rx: 0.014, rz: 0.032, tiltZ: -0.78, vf: 0.0 },
          { pos: [0.105, 1.332, -0.005], rx: 0.025, rz: 0.037, tiltZ: -0.66, vf: 0.03 }
        ];

        for (let ih = 0; ih <= hSegs; ih++) {
          const vf = ih / hSegs;
          const y = yShoulder + (yEnd - yShoulder) * vf;
          const s = sampleArmAtY(y);
          const pos = [s.pos[0] + dropShoulder * smoothstep(0.08, 0.5, vf), s.pos[1], s.pos[2]];
          ringsData.push({ pos, rx: s.rx, rz: s.rz, tiltZ: s.tiltZ, vf });
        }

        const totalRings = ringsData.length;
        for (let ir = 0; ir < totalRings; ir++) {
          const r = ringsData[ir];
          const cosZ = Math.cos(r.tiltZ);
          const sinZ = Math.sin(r.tiltZ);
          const rx = r.rx + safeOffset;
          const rz = r.rz + safeOffset;

          for (let j = 0; j <= rSegs; j++) {
            const uf = j / rSegs;
            const angle = uf * Math.PI * 2;
            const lx = Math.cos(angle) * rx;
            const lz = Math.sin(angle) * rz;

            const x2 = lx * cosZ;
            const y2 = lx * sinZ;

            positions.push(side * (r.pos[0] + x2), r.pos[1] + y2, r.pos[2] + lz);
            uvs.push(uf, 1 - r.vf); // UV 0..1 bersih dari bahu ke ujung lengan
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

        if (cuffBand) {
          const sEnd = sampleArmAtY(yEnd);
          const cuff = new THREE.Mesh(
            new THREE.TorusGeometry((sEnd.rx + sEnd.rz) * 0.5 + safeOffset + 0.002, 0.0045, 10, 24),
            mat
          );
          cuff.position.set(side * (sEnd.pos[0] + dropShoulder), yEnd, sEnd.pos[2]);
          cuff.rotation.x = Math.PI / 2;
          group.add(cuff);
        }
      });
      return group;
    }

    function createPantsOrLeggings(opts = {}) {
      const {
        yWaist = 1.00,
        yEnd = 0.12,
        offset = 0.010,
        baggy = 0.0,
        straighten = 0.0, // 0 = slim, 0.85 = lurus, 1.0 = kulot lebar
        flareHem = 0.0,
        mat = bottomMat,
        innerMat = bottomInnerMat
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

      const pelvisRings = [];
      const pelvisOff = safeOffset + baggy * 0.25;
      for (let ih = 0; ih <= PELVIS_H_SEGS; ih++) {
        const vf = ih / PELVIS_H_SEGS;
        const y = ySplitBase + (yWaist - ySplitBase) * vf;
        const vNorm = 0.65 + vf * 0.35; // Panggul menempati v = 0.65..1.0
        const ring = [];
        for (let j = 0; j <= R_TORSO; j++) {
          const u = j / R_TORSO;
          const angle = Math.PI * 1.5 - u * Math.PI * 2;
          const [gx, gy, gz] = evalTorsoGarmentPoint(y, angle, pelvisOff, 0, true);
          ring.push(pushP(gx, gy, gz, u, vNorm));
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
        const saddleDip = Math.sin(f * Math.PI) * (0.014 + safeOffset * 0.85);
        const by = pFrontY + (pBackY - pFrontY) * f - saddleDip;
        const bu = 0.5 * (1 - f);
        bridgeIndices.push(pushP(0, by, bz, bu, 0.65));
      }

      const leftTopIndices = [];
      for (let j = 0; j <= HALF; j++) leftTopIndices.push(splitRing[j]);
      for (let k = 0; k < K_BRIDGE; k++) leftTopIndices.push(bridgeIndices[k]);
      leftTopIndices.push(splitRing[0]);

      const rightTopIndices = [];
      for (let j = HALF; j <= R_TORSO; j++) rightTopIndices.push(splitRing[j]);
      for (let k = K_BRIDGE - 1; k >= 0; k--) rightTopIndices.push(bridgeIndices[k]);
      rightTopIndices.push(splitRing[HALF]);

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
          const ring = [];

          const morphT = Math.min(1, (0.785 - yTarget) / morphDist);
          const morphBlend = morphT * morphT * (3 - 2 * morphT);
          const baggyFade = baggy * smoothstep(0.76, 0.54, yTarget);
          const straightBlend = straighten * smoothstep(0.66, 0.44, yTarget);

          const baseRx = s.rx + (Math.max(s.rx, 0.056) - s.rx) * straightBlend;
          const baseRz = s.rz + (Math.max(s.rz, 0.060) - s.rz) * straightBlend;
          const effRx = baseRx + safeOffset + baggyFade + flareHem * Math.pow(vf, 2);
          const effRz = baseRz + safeOffset + baggyFade + flareHem * Math.pow(vf, 2);

          // Geser sumbu kaki keluar sedikit jika celana sangat lebar agar pipa kiri & kanan tidak bertabrakan di x=0
          const cxOut = s.cx + Math.max(0, effRx - 0.070) * 0.72 * smoothstep(0.72, 0.40, yTarget);
          const cx = side * cxOut;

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

            let tx = cx + cosA * effRx;
            if (side * tx < 0.002 && yTarget < 0.77) {
              tx = side * 0.002;
            }
            const tz = s.cz + sinA * effRz;
            const ty = yTarget;

            const [ox, oy, oz] = topPos[j];
            const x = ox + (tx - ox) * morphBlend;
            const y = oy + (ty - oy) * morphBlend;
            const z = oz + (tz - oz) * morphBlend;

            // Pipa kaki menempati UV v = 0.65 turun ke 0.0
            ring.push(pushP(x, y, z, j / R_LEG, 0.65 * (1 - vf)));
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
      });

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      weldSeamNormals(geo);

      group.add(new THREE.Mesh(geo, mat));
      if (innerMat) group.add(new THREE.Mesh(geo, innerMat));
      return group;
    }

    function createSkirtMesh(opts = {}) {
      const {
        yTop = 1.01,
        yBot = 0.63,
        offsetTop = 0.013,
        rxBot = 0.245,
        rzBot = 0.195,
        curvePow = 0.72,
        minClearance = 0.016,
        mat = bottomMat,
        innerMat = bottomInnerMat,
        hSegs = 28,
        rSegs = 72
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

          let x = cosA * rx;
          let z = cz + sinA * rz;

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

          positions.push(x, y, z);
          uvs.push(uf, 1 - vf); // UV 0..1 bersih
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

    function createShoeLastMesh(side, mat, innerMat, opts = {}) {
      const { openTop = false, heightAdd = 0.008, widthAdd = 0.0055 } = opts;
      const zRings = 24;
      const rSegs = 28;
      const positions = [];
      const uvs = [];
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
          const uf = j / rSegs;
          const ang = uf * Math.PI * 2;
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
          uvs.push(uf, t);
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
      uvs.push(0.5, 0);
      for (let j = 0; j < rSegs; j++) indices.push(backIdx, j + 1, j);

      const frontStart = zRings * st;
      const frontIdx = positions.length / 3;
      positions.push(side * 0.005, 0.016, 0.165);
      uvs.push(0.5, 1);
      for (let j = 0; j < rSegs; j++) indices.push(frontIdx, frontStart + j, frontStart + j + 1);

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      weldSeamNormals(geo);

      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, mat));
      if (openTop && innerMat) g.add(new THREE.Mesh(geo, innerMat));
      return g;
    }

    // =====================================================
    // 6. 5 BAJU DASAR + 5 CELANA DASAR + 5 SEPATU DASAR
    // =====================================================
    const topContainer = new THREE.Group();
    const bottomContainer = new THREE.Group();
    const shoeContainer = new THREE.Group();
    root.add(topContainer, bottomContainer, shoeContainer);

    function buildBootShaft(side, yTopBoot, mat, innerMat) {
      const hSegs = 14, rSegs = 26;
      const pos = [], uvs = [], idx = [];
      for (let i = 0; i <= hSegs; i++) {
        const vf = i / hSegs;
        const y = 0.068 + (yTopBoot - 0.068) * vf;
        const s = sampleLegAtY(y);
        const off = 0.0085 + vf * 0.003;
        for (let j = 0; j <= rSegs; j++) {
          const uf = j / rSegs;
          const ang = uf * Math.PI * 2;
          pos.push((s.cx - 0.076) * side + Math.cos(ang) * (s.rx + off), y, s.cz + Math.sin(ang) * (s.rz + off));
          uvs.push(uf, vf);
        }
      }
      const st = rSegs + 1;
      for (let i = 0; i < hSegs; i++) {
        for (let j = 0; j < rSegs; j++) {
          const a = i * st + j, b = a + 1, c = (i + 1) * st + j, d = c + 1;
          idx.push(a, b, c, b, d, c);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      weldSeamNormals(geo);

      const g = new THREE.Group();
      g.add(new THREE.Mesh(geo, mat));
      if (innerMat) g.add(new THREE.Mesh(geo, innerMat));
      return g;
    }

    // Muat kombinasi awal
    function applyPngTexture(mat, url, repeatX = 1, repeatY = 1) {
      if (!url) {
        mat.map = null;
        mat.needsUpdate = true;
        return;
      }
      const tex = texLoader.load(url, () => { mat.needsUpdate = true; });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
      mat.map = tex;
      mat.color.set(0xffffff);
      mat.needsUpdate = true;
    }
    return { THREE, createAnimeToonGradient, animeToonGradient, texLoader, topMat, topInnerMat, bottomMat, bottomInnerMat, spatsMat, shoeMat, shoeInnerMat, soleMat, smoothstep, weldSeamNormals, ySplitBase, yBodyTop, torsoProfile, sampleTorsoAtY, evalFemaleTorsoSurface, evalTorsoGarmentPoint, legProfile, sampleLegAtY, sampleFootHull, armSections, sampleArmAtY, createTorsoGarment, createSleevePair, createPantsOrLeggings, createSkirtMesh, createShoeLastMesh, topContainer, bottomContainer, shoeContainer, buildBootShaft, applyPngTexture };
}
