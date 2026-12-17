export function buatAlat(THREE) {
    const root = new THREE.Group();


    // =====================================================
    // 3. GRADIENT MAP & TEKSTUR KILAU RAMBUT ANIME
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
        let val = 0.85;
        val += smooth(0.46, 0.52, x) * 0.15;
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

    function createAnimeHairTexture() {
      const W = 512;
      const H = 512;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0.00, '#c8c3ce');
      grad.addColorStop(0.28, '#ebe7ef');
      grad.addColorStop(0.75, '#f2eff6');
      grad.addColorStop(1.00, '#fbf9fd');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 160; i++) {
        const x = (i / 160) * W;
        const alpha = (i % 3 === 0) ? 0.09 : 0.04;
        ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(28,20,36,${alpha * 0.8})`;
        ctx.fillRect(x, 0, 1.8, H);
      }

      const shineGrad = ctx.createLinearGradient(0, H * 0.16, 0, H * 0.34);
      shineGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0)');
      shineGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.25)');
      shineGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.27)');
      shineGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = shineGrad;
      ctx.fillRect(0, H * 0.16, W, H * 0.18);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.anisotropy = 8;
      return tex;
    }

    const animeToonGradient = createAnimeToonGradient();
    const hairTex = createAnimeHairTexture();

    // =====================================================
    // 4. MATERIALS RAMBUT
    // =====================================================
    const hairMat = new THREE.MeshToonMaterial({
      color: 0x3f2b27,
      map: hairTex,
      gradientMap: animeToonGradient
    });

    const hairInnerMat = new THREE.MeshToonMaterial({
      color: 0x241715,
      map: hairTex,
      gradientMap: animeToonGradient,
      side: THREE.BackSide
    });

    const hairBandMat = new THREE.MeshToonMaterial({
      color: 0xeb6f92,
      gradientMap: animeToonGradient
    });

    // =====================================================
    // 5. HELPER GEOMETRI & KONSTANTA REFERENSI BASE WANITA
    // =====================================================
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

    function smoothstep(e0, e1, x) {
      const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    }

    const HEAD_Y = 1.542;
    const HEAD_Z = 0.009;
    const HEAD_R = 0.111;

    function deformAnimeHeadPoint(x, y, z) {
      let nx = x * 0.830;
      let ny = y * 1.135;
      let nz = z * 1.00;

      if (ny > 0.015) {
        const t = Math.min(1, (ny - 0.015) / 0.112);
        nx *= 1 - t * 0.038;
        if (nz > 0) nz *= 1 - Math.pow(t, 2.0) * 0.06;
      }

      const sideRatio = Math.min(1, Math.abs(nx) / 0.092);
      if (sideRatio > 0.55 && ny > -0.05 && ny < 0.072) {
        const flatZone = Math.sin(((ny + 0.05) / 0.122) * Math.PI);
        const sideMask = Math.pow((sideRatio - 0.55) / 0.45, 1.3);
        nx *= 1 - flatZone * sideMask * 0.068;
      }

      if (ny < 0.010) {
        const t = Math.min(1, (0.010 - ny) / 0.136);
        nx *= 1 - Math.pow(t, 1.26) * 0.50;
        nz *= 1 - Math.pow(t, 1.72) * 0.24;
      }

      if (nz < -0.022 && ny > -0.072 && ny < 0.044) {
        nz -= 0.005 * Math.sin(((ny + 0.072) / 0.116) * Math.PI);
      }

      return [nx, ny, nz];
    }

    function getScalpPoint(azim, sy, extraOffset = 0.009) {
      const rHoriz = Math.sqrt(Math.max(0, HEAD_R * HEAD_R - sy * sy));
      const sx = Math.sin(azim) * rHoriz;
      const sz = Math.cos(azim) * rHoriz;
      const [hx, hy, hz] = deformAnimeHeadPoint(sx, sy, sz);
      const out = new THREE.Vector3(hx, hy * 0.9, hz).normalize();
      return [hx + out.x * extraOffset, hy + out.y * extraOffset, hz + out.z * extraOffset];
    }

    // =====================================================
    // 6. CONTAINER RAMBUT (KOORDINAT SAMA DENGAN headGroup BASE WANITA)
    // =====================================================
    const hairAnchor = new THREE.Group();
    hairAnchor.position.set(0, HEAD_Y, HEAD_Z);
    root.add(hairAnchor);

    const hairContainer = new THREE.Group();
    hairAnchor.add(hairContainer);

    const dynamicHairPivots = {
      backCurtain: null,
      ponytail: null,
      leftTail: null,
      rightTail: null,
      leftShoulderLock: null,
      rightShoulderLock: null
    };

    function createAnimeHairCap(options = {}) {
      const {
        offsetCrown = 0.0085,
        offsetBack = 0.0105,
        foreheadLine = 0.044,
        napeLine = -0.056
      } = options;

      const uSegs = 64;
      const vSegs = 32;
      const positions = [];
      const uvs = [];
      const indices = [];

      for (let iv = 0; iv <= vSegs; iv++) {
        const vFrac = iv / vSegs;
        for (let iu = 0; iu <= uSegs; iu++) {
          const uFrac = iu / uSegs;
          const azim = (uFrac - 0.5) * Math.PI * 2;
          const absA = Math.abs(azim);

          let syMin;
          if (absA < 0.72) {
            syMin = foreheadLine;
          } else if (absA < 1.38) {
            const f = smoothstep(0.72, 1.38, absA);
            syMin = foreheadLine + (-0.002 - foreheadLine) * f;
          } else {
            const f = smoothstep(1.38, 2.15, absA);
            syMin = -0.002 + (napeLine - (-0.002)) * f;
          }

          const latMin = Math.asin(Math.max(-0.98, Math.min(0.98, syMin / HEAD_R)));
          const lat = latMin + (Math.PI * 0.5 - latMin) * vFrac;
          const sy = iv === vSegs ? HEAD_R : Math.sin(lat) * HEAD_R;
          const rHoriz = iv === vSegs ? 0 : Math.cos(lat) * HEAD_R;

          const sx = Math.sin(azim) * rHoriz;
          const sz = Math.cos(azim) * rHoriz;
          const [hx, hy, hz] = deformAnimeHeadPoint(sx, sy, sz);
          const out = new THREE.Vector3(hx, hy * 0.9, hz).normalize();

          const crownFade = 1 - smoothstep(0.55, 1.0, vFrac);
          const backFactor = smoothstep(0.4, 2.4, absA) * crownFade;
          const edgeFade = smoothstep(0.0, 0.22, vFrac);
          const thick = 0.0025 + edgeFade * (offsetCrown + backFactor * (offsetBack - offsetCrown));

          positions.push(hx + out.x * thick, hy + out.y * thick, hz + out.z * thick);
          uvs.push(uFrac * 2.0, vFrac);
        }
      }

      const stride = uSegs + 1;
      for (let iv = 0; iv < vSegs; iv++) {
        for (let iu = 0; iu < uSegs; iu++) {
          const a = iv * stride + iu;
          const b = a + 1;
          const c = (iv + 1) * stride + iu;
          const d = c + 1;
          indices.push(a, c, b);
          if (iv < vSegs - 1) {
            indices.push(b, c, d);
          }
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      weldSeamNormals(geo);

      const capGroup = new THREE.Group();
      capGroup.add(new THREE.Mesh(geo, hairMat));
      capGroup.add(new THREE.Mesh(geo, hairInnerMat));
      return capGroup;
    }

    function createSculptedHairLock(pts, opts = {}) {
      const {
        wStart = 0.014,
        wMid = 0.017,
        wEnd = 0.0005,
        tStart = 0.006,
        tMid = 0.007,
        tEnd = 0.0004,
        segs = 22,
        outHint = null,
        axisCenter = null, // [ax, az] untuk helai spiral
        cup = 0.25,
        capEnd = false
      } = opts;

      const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
      const centerRef = new THREE.Vector3(0, 0.015, -0.01);

      const ringSides = 6;
      const positions = [];
      const uvs = [];
      const indices = [];

      const T = new THREE.Vector3();
      const N = new THREE.Vector3();
      const B = new THREE.Vector3();
      const prevN = new THREE.Vector3();

      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const p = curve.getPoint(u);
        T.copy(curve.getTangent(u)).normalize();

        if (axisCenter) {
          N.set(p.x - axisCenter[0], 0, p.z - axisCenter[1]);
        } else if (outHint) {
          N.set(outHint[0], outHint[1], outHint[2]);
        } else {
          N.copy(p).sub(centerRef);
        }
        N.addScaledVector(T, -N.dot(T));
        if (N.lengthSq() < 1e-6) {
          N.set(0, 0, 1).addScaledVector(T, -T.z);
        }
        N.normalize();
        if (!axisCenter && i > 0 && N.dot(prevN) < 0) N.negate();
        prevN.copy(N);

        B.crossVectors(T, N).normalize();

        let w, th;
        if (u < 0.35) {
          const f = smoothstep(0, 0.35, u);
          w = wStart + (wMid - wStart) * f;
          th = tStart + (tMid - tStart) * f;
        } else {
          const f = (u - 0.35) / 0.65;
          const taper = Math.pow(1 - f, 0.72);
          w = wEnd + (wMid - wEnd) * taper;
          th = tEnd + (tMid - tEnd) * taper;
        }

        const profile = [
          [ w,          -th * cup ],
          [ w * 0.48,    th * 0.56 ],
          [ 0,           th * 0.78 ],
          [-w * 0.48,    th * 0.56 ],
          [-w,          -th * cup ],
          [ 0,          -th * (0.36 + cup * 0.4) ]
        ];

        for (let k = 0; k <= ringSides; k++) {
          const [bx, ny] = profile[k % ringSides];
          const vx = p.x + B.x * bx + N.x * ny;
          const vy = p.y + B.y * bx + N.y * ny;
          const vz = p.z + B.z * bx + N.z * ny;
          positions.push(vx, vy, vz);
          uvs.push(k / ringSides, 1 - u);
        }
      }

      const stride = ringSides + 1;
      for (let i = 0; i < segs; i++) {
        for (let k = 0; k < ringSides; k++) {
          const a = i * stride + k;
          const b = a + 1;
          const c = (i + 1) * stride + k;
          const d = c + 1;
          indices.push(a, c, b);
          indices.push(b, c, d);
        }
      }

      // Tutup ujung jika potongan rata (misalnya Hime Cut)
      if (capEnd && wEnd > 0.002) {
        const endPt = curve.getPoint(1);
        const endCenterIdx = positions.length / 3;
        positions.push(endPt.x, endPt.y, endPt.z);
        uvs.push(0.5, 0);
        const lastOff = segs * stride;
        for (let k = 0; k < ringSides; k++) {
          indices.push(endCenterIdx, lastOff + k + 1, lastOff + k);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      weldSeamNormals(geo);

      return new THREE.Mesh(geo, hairMat);
    }

    function addStandardFrontBangs(targetGroup, variant = 'full') {
      if (variant === 'full' || variant === 'hime') {
        const isBlunt = variant === 'hime';
        const frontSpecs = [
          { pts: [[ 0.000, 0.118, 0.048], [ 0.001, 0.090, 0.096], [ 0.002, 0.048, 0.117], [ 0.001, 0.015, 0.118]], wMid: 0.0145, tMid: 0.0062 },
          { pts: [[-0.018, 0.116, 0.046], [-0.020, 0.088, 0.095], [-0.022, 0.046, 0.115], [-0.021, 0.016, 0.116]], wMid: 0.0145, tMid: 0.0062 },
          { pts: [[ 0.018, 0.116, 0.046], [ 0.020, 0.088, 0.095], [ 0.022, 0.046, 0.115], [ 0.021, 0.016, 0.116]], wMid: 0.0145, tMid: 0.0062 },
          { pts: [[-0.036, 0.109, 0.042], [-0.044, 0.080, 0.088], [-0.048, 0.038, 0.106], [-0.046, 0.011, 0.107]], wMid: 0.0155, tMid: 0.0062 },
          { pts: [[ 0.036, 0.109, 0.042], [ 0.044, 0.080, 0.088], [ 0.048, 0.038, 0.106], [ 0.046, 0.011, 0.107]], wMid: 0.0155, tMid: 0.0062 },
          { pts: [[-0.054, 0.098, 0.034], [-0.068, 0.068, 0.076], [-0.075, 0.022, 0.088], [-0.073, -0.020, 0.086]], wMid: 0.0150, tMid: 0.0060 },
          { pts: [[ 0.054, 0.098, 0.034], [ 0.068, 0.068, 0.076], [ 0.075, 0.022, 0.088], [ 0.073, -0.020, 0.086]], wMid: 0.0150, tMid: 0.0060 }
        ];
        frontSpecs.forEach((s, idx) => {
          const bluntTip = isBlunt && idx < 5;
          targetGroup.add(createSculptedHairLock(s.pts, {
            wStart: 0.011,
            wMid: s.wMid,
            wEnd: bluntTip ? 0.010 : 0.0005,
            tStart: 0.005,
            tMid: s.tMid,
            tEnd: bluntTip ? 0.003 : 0.0004,
            capEnd: bluntTip,
            outHint: [0, 0.18, 1]
          }));
        });
      } else if (variant === 'swept' || variant === 'swept_right') {
        const dir = variant === 'swept_right' ? -1 : 1;
        const sweptSpecs = [
          { pts: [[ dir * 0.020, 0.118, 0.044], [-dir * 0.002, 0.090, 0.096], [-dir * 0.018, 0.050, 0.115], [-dir * 0.034, 0.016, 0.112]], wMid: 0.0165, tMid: 0.0065 },
          { pts: [[ dir * 0.006, 0.118, 0.046], [-dir * 0.018, 0.086, 0.094], [-dir * 0.038, 0.045, 0.109], [-dir * 0.050, 0.009, 0.106]], wMid: 0.0150, tMid: 0.0060 },
          { pts: [[ dir * 0.030, 0.113, 0.044], [ dir * 0.034, 0.084, 0.092], [ dir * 0.044, 0.045, 0.107], [ dir * 0.054, 0.012, 0.102]], wMid: 0.0150, tMid: 0.0060 },
          { pts: [[-0.046, 0.102, 0.034], [-0.064, 0.072, 0.080], [-0.072, 0.028, 0.092], [-0.070, -0.014, 0.090]], wMid: 0.0145, tMid: 0.0058 },
          { pts: [[ 0.046, 0.102, 0.034], [ 0.066, 0.072, 0.078], [ 0.075, 0.028, 0.090], [ 0.073, -0.016, 0.088]], wMid: 0.0145, tMid: 0.0058 }
        ];
        sweptSpecs.forEach((s) => {
          targetGroup.add(createSculptedHairLock(s.pts, {
            wStart: 0.011, wMid: s.wMid, tStart: 0.005, tMid: s.tMid, outHint: [0, 0.20, 1]
          }));
        });
      } else if (variant === 'curtain') {
        [-1, 1].forEach((side) => {
          targetGroup.add(createSculptedHairLock([
            [side * 0.007, 0.119, 0.048],
            [side * 0.022, 0.088, 0.096],
            [side * 0.044, 0.048, 0.108],
            [side * 0.054, 0.007, 0.103]
          ], { wStart: 0.012, wMid: 0.0165, tStart: 0.005, tMid: 0.0065, outHint: [side * 0.35, 0.18, 1] }));

          targetGroup.add(createSculptedHairLock([
            [side * 0.020, 0.113, 0.042],
            [side * 0.048, 0.078, 0.086],
            [side * 0.068, 0.032, 0.094],
            [side * 0.070, -0.020, 0.088]
          ], { wStart: 0.012, wMid: 0.0155, tStart: 0.005, tMid: 0.0062, outHint: [side * 0.6, 0.12, 0.85] }));
        });
      } else if (variant === 'feathered') {
        const featherSpecs = [
          { pts: [[ 0.000, 0.118, 0.048], [ 0.004, 0.088, 0.097], [ 0.008, 0.046, 0.116], [ 0.003, 0.006, 0.115]], wMid: 0.012, tMid: 0.0058 },
          { pts: [[-0.016, 0.116, 0.046], [-0.022, 0.086, 0.095], [-0.028, 0.044, 0.114], [-0.022, 0.010, 0.113]], wMid: 0.012, tMid: 0.0058 },
          { pts: [[ 0.016, 0.116, 0.046], [ 0.022, 0.086, 0.095], [ 0.028, 0.044, 0.114], [ 0.024, 0.010, 0.113]], wMid: 0.012, tMid: 0.0058 },
          { pts: [[-0.034, 0.110, 0.042], [-0.046, 0.078, 0.088], [-0.052, 0.036, 0.105], [-0.048, -0.002, 0.104]], wMid: 0.013, tMid: 0.0058 },
          { pts: [[ 0.034, 0.110, 0.042], [ 0.046, 0.078, 0.088], [ 0.052, 0.036, 0.105], [ 0.048, -0.002, 0.104]], wMid: 0.013, tMid: 0.0058 }
        ];
        featherSpecs.forEach((s) => {
          targetGroup.add(createSculptedHairLock(s.pts, {
            wStart: 0.010, wMid: s.wMid, tStart: 0.0045, tMid: s.tMid, outHint: [0, 0.18, 1]
          }));
        });
      }
    }

    function addSideFramingLocks(targetGroup, lengthY = -0.145, curveIn = true) {
      [-1, 1].forEach((side) => {
        const tipX = curveIn ? side * 0.074 : side * 0.088;
        const tipZ = curveIn ? 0.046 : 0.028;
        targetGroup.add(createSculptedHairLock([
          [side * 0.070, 0.082,  0.034],
          [side * 0.091, 0.018,  0.044],
          [side * 0.091, -0.048, 0.044],
          [tipX,         lengthY, tipZ]
        ], { wStart: 0.015, wMid: 0.0185, tStart: 0.006, tMid: 0.0072, outHint: [side, 0, 0.42] }));

        targetGroup.add(createSculptedHairLock([
          [side * 0.078, 0.060, -0.012],
          [side * 0.096, -0.005, -0.030],
          [side * 0.092, -0.075, -0.038],
          [side * 0.078, lengthY * 0.85, -0.024]
        ], { wStart: 0.014, wMid: 0.016, tStart: 0.005, tMid: 0.0064, outHint: [side, 0, -0.35] }));
      });
    }

    function addBackCurtain(targetGroup, lengthY = -0.42, wavy = false) {
      const backPivot = new THREE.Group();
      backPivot.position.set(0, 0.01, -0.095);
      targetGroup.add(backPivot);
      dynamicHairPivots.backCurtain = backPivot;

      const angles = [-0.95, -0.68, -0.42, -0.18, 0.0, 0.18, 0.42, 0.68, 0.95];
      angles.forEach((ang, idx) => {
        const sx = Math.sin(ang);
        const c = Math.cos(ang);
        const lenMod = (idx % 2 === 0) ? lengthY : lengthY + 0.03;
        const wv = wavy ? (idx % 2 === 0 ? 0.015 : -0.015) : 0;
        backPivot.add(createSculptedHairLock([
          [sx * 0.056,       0.095,  0.054 - c * 0.025],
          [sx * 0.088 + wv,  0.000,  0.006 - c * 0.040],
          [sx * 0.098 - wv, -0.170,  0.002 - c * 0.036],
          [sx * 0.106 + wv * 0.6, lenMod, 0.005 - c * 0.034]
        ], {
          wStart: 0.022, wMid: 0.026, tStart: 0.008, tMid: 0.010,
          segs: 28, outHint: [sx * 0.7, 0.05, -c]
        }));
      });
      return backPivot;
    }

    function resetDynamicHairPivots() {
      Object.keys(dynamicHairPivots).forEach((k) => {
        dynamicHairPivots[k] = null;
      });
    }

    // =====================================================
    // 7. BUILD 12 GAYA RAMBUT WANITA (TANPA JAMBUL ATAS)
    // =====================================================
    const clock = new THREE.Clock();
    function update() {
      const t = clock.getElapsedTime();
      const breeze = Math.sin(t * 1.8) * 0.018;

      if (dynamicHairPivots.backCurtain) {
        dynamicHairPivots.backCurtain.rotation.x += (breeze * 0.4 - dynamicHairPivots.backCurtain.rotation.x) * 0.12;
        dynamicHairPivots.backCurtain.rotation.z += (Math.cos(t * 1.3) * 0.012 - dynamicHairPivots.backCurtain.rotation.z) * 0.12;
      }
      if (dynamicHairPivots.ponytail) {
        dynamicHairPivots.ponytail.rotation.x += (breeze * 1.2 - dynamicHairPivots.ponytail.rotation.x) * 0.14;
        dynamicHairPivots.ponytail.rotation.z += (Math.sin(t * 1.5) * 0.025 - dynamicHairPivots.ponytail.rotation.z) * 0.14;
      }
      if (dynamicHairPivots.leftTail && dynamicHairPivots.rightTail) {
        dynamicHairPivots.leftTail.rotation.x += (breeze - dynamicHairPivots.leftTail.rotation.x) * 0.14;
        dynamicHairPivots.leftTail.rotation.z += (-Math.sin(t * 1.6) * 0.025 - dynamicHairPivots.leftTail.rotation.z) * 0.14;
        dynamicHairPivots.rightTail.rotation.x += (-breeze - dynamicHairPivots.rightTail.rotation.x) * 0.14;
        dynamicHairPivots.rightTail.rotation.z += (Math.sin(t * 1.6) * 0.025 - dynamicHairPivots.rightTail.rotation.z) * 0.14;
      }
      if (dynamicHairPivots.leftShoulderLock && dynamicHairPivots.rightShoulderLock) {
        dynamicHairPivots.leftShoulderLock.rotation.x += (breeze - dynamicHairPivots.leftShoulderLock.rotation.x) * 0.14;
        dynamicHairPivots.rightShoulderLock.rotation.x += (-breeze - dynamicHairPivots.rightShoulderLock.rotation.x) * 0.14;
      }

    }
    return { root, createAnimeToonGradient, createAnimeHairTexture, animeToonGradient, hairTex, hairMat, hairInnerMat, hairBandMat, weldSeamNormals, smoothstep, HEAD_Y, HEAD_Z, HEAD_R, deformAnimeHeadPoint, getScalpPoint, hairAnchor, hairContainer, dynamicHairPivots, createAnimeHairCap, createSculptedHairLock, addStandardFrontBangs, addSideFramingLocks, addBackCurtain, resetDynamicHairPivots, clock, update };
}
