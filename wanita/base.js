import * as THREE_ from 'three';
function buat_base(THREE) {
    const root = new THREE.Group();


    // =====================================================
    // 3. GRADIENT MAP ANIME CERAH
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

    const animeToonGradient = createAnimeToonGradient();

    // =====================================================
    // 4. TEKSTUR KULIT WANITA & SISTEM EKSPRESI WAJAH DINAMIS
    // =====================================================
    const BASE_SKIN_HEX = '#fee3d3';

    function createUniformSkinTexture() {
      const S = 128;
      const canvas = document.createElement('canvas');
      canvas.width = S;
      canvas.height = S;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = BASE_SKIN_HEX;
      ctx.fillRect(0, 0, S, S);
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    function createDynamicFaceController() {
      const W = 1024;
      const H = 1024;
      const fx = W * 0.50;

      const baseCanvas = document.createElement('canvas');
      baseCanvas.width = W;
      baseCanvas.height = H;
      const bCtx = baseCanvas.getContext('2d');
      bCtx.fillStyle = BASE_SKIN_HEX;
      bCtx.fillRect(0, 0, W, H);

      bCtx.save();
      bCtx.fillStyle = 'rgba(224, 166, 140, 0.30)';
      bCtx.beginPath();
      bCtx.moveTo(fx - 2.6, H * 0.584);
      bCtx.quadraticCurveTo(fx - 5.2, H * 0.592, fx - 0.8, H * 0.596);
      bCtx.quadraticCurveTo(fx + 1.8, H * 0.590, fx - 2.6, H * 0.584);
      bCtx.fill();
      bCtx.restore();

      const faceCanvas = document.createElement('canvas');
      faceCanvas.width = W;
      faceCanvas.height = H;
      const ctx = faceCanvas.getContext('2d');

      const tex = new THREE.CanvasTexture(faceCanvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;

      let curBrow = '';
      let curMouth = '';
      let curBlush = -1;

      function softRadial(x, y, rx, ry, colorStops) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, ry / rx);
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
        colorStops.forEach(([stop, col]) => grad.addColorStop(stop, col));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      function drawBrows(browType) {
        [-1, 1].forEach((side) => {
          ctx.save();
          ctx.strokeStyle = 'rgba(54, 34, 30, 0.86)';
          ctx.lineWidth = 2.7;
          ctx.lineCap = 'round';
          ctx.beginPath();

          if (browType === 'angry') {
            ctx.moveTo(fx + side * 34, H * 0.472);
            ctx.quadraticCurveTo(fx + side * 60, H * 0.462, fx + side * 88, H * 0.451);
          } else if (browType === 'sad') {
            ctx.moveTo(fx + side * 34, H * 0.453);
            ctx.quadraticCurveTo(fx + side * 60, H * 0.461, fx + side * 88, H * 0.474);
          } else if (browType === 'surprised') {
            ctx.moveTo(fx + side * 35, H * 0.449);
            ctx.quadraticCurveTo(fx + side * 61, H * 0.434, fx + side * 86, H * 0.451);
          } else if (browType === 'happy') {
            ctx.moveTo(fx + side * 35, H * 0.457);
            ctx.quadraticCurveTo(fx + side * 61, H * 0.445, fx + side * 86, H * 0.459);
          } else {
            ctx.moveTo(fx + side * 35, H * 0.462);
            ctx.quadraticCurveTo(fx + side * 61, H * 0.452, fx + side * 86, H * 0.465);
          }
          ctx.stroke();
          ctx.restore();
        });
      }

      function drawMouth(mouthType) {
        ctx.save();
        const my = H * 0.678;

        if (mouthType === 'smile') {
          ctx.strokeStyle = 'rgba(154, 78, 74, 0.88)';
          ctx.lineWidth = 2.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(fx - 24, my - 3);
          ctx.quadraticCurveTo(fx, my + 8.5, fx + 24, my - 3);
          ctx.stroke();
        } else if (mouthType === 'sad') {
          ctx.strokeStyle = 'rgba(154, 78, 74, 0.85)';
          ctx.lineWidth = 2.3;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(fx - 19, my + 3);
          ctx.quadraticCurveTo(fx, my - 5, fx + 19, my + 3);
          ctx.stroke();
        } else if (mouthType === 'open_a' || mouthType === 'open_e') {
          const rx = mouthType === 'open_a' ? 21 : 23;
          const ry = mouthType === 'open_a' ? 14 : 9;
          ctx.fillStyle = '#622625';
          ctx.beginPath();
          ctx.moveTo(fx - rx, my - 2);
          ctx.quadraticCurveTo(fx, my - 5, fx + rx, my - 2);
          ctx.quadraticCurveTo(fx + rx * 0.8, my + ry * 1.4, fx, my + ry * 1.45);
          ctx.quadraticCurveTo(fx - rx * 0.8, my + ry * 1.4, fx - rx, my - 2);
          ctx.closePath();
          ctx.fill();

          ctx.save();
          ctx.clip();
          ctx.fillStyle = '#e27472';
          ctx.beginPath();
          ctx.ellipse(fx, my + ry * 1.15, rx * 0.72, ry * 0.70, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fff9f6';
          ctx.fillRect(fx - rx * 0.75, my - 6, rx * 1.5, 5);
          ctx.restore();

          ctx.strokeStyle = 'rgba(140, 66, 62, 0.88)';
          ctx.lineWidth = 2.0;
          ctx.stroke();
        } else if (mouthType === 'open_o' || mouthType === 'open_u') {
          const rx = mouthType === 'open_o' ? 11.5 : 7.5;
          const ry = mouthType === 'open_o' ? 12.5 : 8.5;
          ctx.fillStyle = '#622625';
          ctx.beginPath();
          ctx.ellipse(fx, my + 4, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          ctx.clip();
          ctx.fillStyle = '#e27472';
          ctx.beginPath();
          ctx.ellipse(fx, my + 4 + ry * 0.65, rx * 0.8, ry * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.strokeStyle = 'rgba(140, 66, 62, 0.88)';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.ellipse(fx, my + 4, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else if (mouthType === 'open_i') {
          ctx.fillStyle = '#fff9f6';
          ctx.beginPath();
          ctx.ellipse(fx, my + 1, 21, 6.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(140, 66, 62, 0.85)';
          ctx.lineWidth = 2.0;
          ctx.stroke();
        } else {
          softRadial(fx, my + 2.5, 16, 4.5, [
            [0, 'rgba(242, 136, 134, 0.28)'],
            [1, 'rgba(242, 136, 134, 0)']
          ]);
          ctx.strokeStyle = 'rgba(154, 78, 74, 0.85)';
          ctx.lineWidth = 2.3;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(fx - 20, my - 1.5);
          ctx.quadraticCurveTo(fx - 6, my + 2.5, fx - 2.2, my + 1.2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(fx + 2.2, my + 1.2);
          ctx.quadraticCurveTo(fx + 7, my + 2.5, fx + 20, my - 2.0);
          ctx.stroke();
        }

        softRadial(fx, H * 0.696, 9, 3.5, [
          [0, 'rgba(208, 150, 130, 0.16)'],
          [1, 'rgba(208, 150, 130, 0)']
        ]);
        ctx.restore();
      }

      function update(brow = 'neutral', mouth = 'neutral', blush = 0.18) {
        if (brow === curBrow && mouth === curMouth && Math.abs(blush - curBlush) < 0.01) return;
        curBrow = brow;
        curMouth = mouth;
        curBlush = blush;

        ctx.drawImage(baseCanvas, 0, 0);

        [-1, 1].forEach((side) => {
          softRadial(fx + side * 75, H * 0.585, 38, 16, [
            [0, `rgba(248, 136, 136, ${blush})`],
            [0.65, `rgba(248, 136, 136, ${blush * 0.34})`],
            [1, 'rgba(248, 136, 136, 0)']
          ]);
        });

        drawBrows(brow);
        drawMouth(mouth);
        tex.needsUpdate = true;
      }

      update('neutral', 'neutral', 0.18);
      return { tex, update };
    }

    function createAnimeBodyTexture() {
      const W = 1024;
      const H = 2048;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = BASE_SKIN_HEX;
      ctx.fillRect(0, 0, W, H);

      const cx = W * 0.5;

      function softShade(x, y, rx, ry, col, alpha) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1, ry / rx);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
        g.addColorStop(0, `rgba(${col}, ${alpha})`);
        g.addColorStop(1, `rgba(${col}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Shading selangka & pusar diselaraskan dengan tinggi tubuh (y = 0.068..1.470)
      [-1, 1].forEach((side) => {
        softShade(cx + side * 62, H * 0.105, 42, 7, '230, 174, 152', 0.09);
      });

      softShade(cx, H * 0.338, 4.8, 6.8, '208, 152, 128', 0.25);
      softShade(cx, H * 0.341, 2.4, 3.4, '174, 120, 100', 0.29);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      return tex;
    }

    function createAnimeEyeballTexture() {
      const S = 1024;
      const canvas = document.createElement('canvas');
      canvas.width = S;
      canvas.height = S;
      const ctx = canvas.getContext('2d');
      const c = S / 2;

      const scleraGrad = ctx.createRadialGradient(c, c, S * 0.14, c, c, S * 0.50);
      scleraGrad.addColorStop(0.0, '#ffffff');
      scleraGrad.addColorStop(0.68, '#fcfafa');
      scleraGrad.addColorStop(0.92, '#f5ecea');
      scleraGrad.addColorStop(1.0, '#ecd9d5');
      ctx.fillStyle = scleraGrad;
      ctx.fillRect(0, 0, S, S);

      const rx = S * 0.156;
      const ry = S * 0.180;

      ctx.fillStyle = '#1b1118';
      ctx.beginPath();
      ctx.ellipse(c, c, rx * 1.04, ry * 1.04, 0, 0, Math.PI * 2);
      ctx.fill();

      const irisGrad = ctx.createLinearGradient(c, c - ry, c, c + ry);
      irisGrad.addColorStop(0.0, '#2a1518');
      irisGrad.addColorStop(0.42, '#613022');
      irisGrad.addColorStop(0.78, '#a65d30');
      irisGrad.addColorStop(1.0, '#df9348');
      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.ellipse(c, c, rx * 0.94, ry * 0.94, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(c, c, rx * 0.90, ry * 0.90, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = 'rgba(255, 224, 148, 0.42)';
      ctx.beginPath();
      ctx.ellipse(c, c + ry * 0.25, rx * 0.68, ry * 0.60, 0, 0.10 * Math.PI, 0.90 * Math.PI);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#130a0e';
      ctx.beginPath();
      ctx.ellipse(c, c, rx * 0.37, ry * 0.39, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.97)';
      ctx.beginPath();
      ctx.ellipse(c - rx * 0.44, c - ry * 0.40, rx * 0.24, ry * 0.19, -0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.beginPath();
      ctx.arc(c + rx * 0.38, c + ry * 0.38, rx * 0.11, 0, Math.PI * 2);
      ctx.fill();

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      return tex;
    }

    const uniformSkinTex = createUniformSkinTexture();
    const faceCtrl = createDynamicFaceController();
    const animeBodyTex = createAnimeBodyTexture();
    const animeEyeballTex = createAnimeEyeballTexture();

    // =====================================================
    // 5. MATERIALS
    // =====================================================
    const headSkinMat = new THREE.MeshToonMaterial({
      map: faceCtrl.tex,
      gradientMap: animeToonGradient
    });

    const bodySkinMat = new THREE.MeshToonMaterial({
      map: animeBodyTex,
      gradientMap: animeToonGradient
    });

    const limbSkinMat = new THREE.MeshToonMaterial({
      map: uniformSkinTex,
      gradientMap: animeToonGradient
    });

    const earInnerMat = new THREE.MeshToonMaterial({
      color: 0xf5ceb8,
      gradientMap: animeToonGradient
    });

    const lashMat = new THREE.MeshBasicMaterial({
      color: 0x261817
    });

    const nailMat = new THREE.MeshToonMaterial({
      color: 0xffece0,
      gradientMap: animeToonGradient
    });

    const eyeballMat = new THREE.MeshBasicMaterial({
      map: animeEyeballTex
    });

    const caruncleMat = new THREE.MeshBasicMaterial({
      color: 0xe8a299
    });

    // =====================================================
    // HELPER: WELD SEAM NORMALS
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

    // =====================================================
    // 6. FULL SKELETAL RIG (17 BONES UTAMA - PROPORSI WANITA)
    // =====================================================
    const character = new THREE.Group();
    root.add(character);

    const B = {
      hips: 0,
      spine: 1,
      chest: 2,
      neck: 3,
      head: 4,
      lUpperArm: 5,
      lForearm: 6,
      lHand: 7,
      rUpperArm: 8,
      rForearm: 9,
      rHand: 10,
      lThigh: 11,
      lShin: 12,
      lFoot: 13,
      rThigh: 14,
      rShin: 15,
      rFoot: 16
    };

    const boneList = Array.from({ length: 17 }, () => new THREE.Bone());

    const hips = boneList[B.hips];
    hips.position.set(0, 0.850, 0.000);
    character.add(hips);

    const spine = boneList[B.spine];
    spine.position.set(0, 0.135, 0.006);
    hips.add(spine);

    const chest = boneList[B.chest];
    chest.position.set(0, 0.175, -0.012);
    spine.add(chest);

    const neck = boneList[B.neck];
    neck.position.set(0, 0.205, 0.008);
    chest.add(neck);

    const headBone = boneList[B.head];
    headBone.position.set(0, 0.075, 0.003);
    neck.add(headBone);

    function setupArmBones(side, idxUpper, idxFore, idxHand) {
      const upper = boneList[idxUpper];
      // Bahu wanita ramping & natural (world X = ±0.122, Y = 1.312)
      upper.position.set(side * 0.122, 1.312 - 1.160, -0.006 - (-0.006));
      chest.add(upper);

      const fore = boneList[idxFore];
      fore.position.set(side * 0.048, -0.230, -0.006);
      upper.add(fore);

      const hand = boneList[idxHand];
      hand.position.set(-side * 0.004, -0.225, 0.034);
      fore.add(hand);
    }
    setupArmBones(-1, B.lUpperArm, B.lForearm, B.lHand);
    setupArmBones( 1, B.rUpperArm, B.rForearm, B.rHand);

    function setupLegBones(side, idxThigh, idxShin, idxFoot) {
      const thigh = boneList[idxThigh];
      thigh.position.set(side * 0.078, 0.778 - 0.850, -0.004);
      hips.add(thigh);

      const shin = boneList[idxShin];
      shin.position.set(-side * 0.004, 0.455 - 0.778, 0.006 - (-0.004));
      thigh.add(shin);

      const foot = boneList[idxFoot];
      foot.position.set(-side * 0.001, 0.068 - 0.455, -0.004 - 0.006);
      shin.add(foot);
    }
    setupLegBones(-1, B.lThigh, B.lShin, B.lFoot);
    setupLegBones( 1, B.rThigh, B.rShin, B.rFoot);

    character.updateMatrixWorld(true);
    const skeleton = new THREE.Skeleton(boneList);

    // =====================================================
    // 7. BUILD MESH KEPALA WANITA (LEMBUT & V-LINE)
    // =====================================================
    const HEAD_Y = 1.542;
    const headGroup = new THREE.Group();
    headGroup.position.set(0, HEAD_Y - 1.440, 0.009);
    headBone.add(headGroup);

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

        if (nz > 0.025 && ny < -0.020 && ny > -0.068) {
          const cheekH = Math.sin(((ny + 0.068) / 0.048) * Math.PI);
          const cheekX = Math.exp(-Math.pow((Math.abs(nx) - 0.042) / 0.020, 2));
          nz += cheekH * cheekX * 0.0028;
        }

        if (nz > 0.020 && ny < -0.090) {
          const chinW = Math.max(0, 1 - Math.abs(nx) / 0.018);
          const chinH = Math.sin(Math.min(1, (-ny - 0.090) / 0.036) * Math.PI);
          nz += chinW * chinH * 0.0046;
        }
      }

      if (nz > 0.045) {
        [-1, 1].forEach((side) => {
          const dx = (nx - side * 0.0335) / 0.0185;
          const dy = (ny + 0.009) / 0.0150;
          const d2 = dx * dx + dy * dy;
          if (d2 < 1) {
            nz -= Math.pow(1 - d2, 1.35) * 0.0092;
          }
        });
      }

      if (nz > 0.045 && ny < 0.003 && ny > -0.044) {
        const bridgeX = nx / 0.0060;
        const bridgeY = (ny + 0.020) / 0.024;
        const b2 = bridgeX * bridgeX + bridgeY * bridgeY;
        if (b2 < 1) {
          const tipRamp = Math.max(0, (0.003 - ny) / 0.038);
          nz += Math.pow(1 - b2, 1.8) * (0.0028 + Math.pow(tipRamp, 1.2) * 0.0132);
        }
        if (ny < -0.025 && ny > -0.042) {
          const tx = nx / 0.0054;
          const ty = (ny + 0.033) / 0.0080;
          const t2 = tx * tx + ty * ty;
          if (t2 < 1) {
            nz += Math.pow(1 - t2, 1.6) * 0.0034;
          }
        }
      }

      if (nz > 0.05 && ny < -0.056 && ny > -0.086) {
        const mouthW = Math.max(0, 1 - Math.pow(Math.abs(nx) / 0.019, 2));
        if (mouthW > 0) {
          const uLip = Math.exp(-Math.pow((ny + 0.064) / 0.0040, 2));
          const lLip = Math.exp(-Math.pow((ny + 0.075) / 0.0045, 2));
          nz += mouthW * (uLip * 0.0018 + lLip * 0.0020);
        }
      }

      if (nz < -0.022 && ny > -0.072 && ny < 0.044) {
        nz -= 0.005 * Math.sin(((ny + 0.072) / 0.116) * Math.PI);
      }

      return [nx, ny, nz];
    }

    function getHeadSurfaceZ(targetX, targetY) {
      let sx = targetX / 0.830;
      let sy = targetY / 1.135;
      for (let iter = 0; iter < 8; iter++) {
        const r2 = sx * sx + sy * sy;
        const sz = Math.sqrt(Math.max(0.0001, HEAD_R * HEAD_R - r2));
        const [dx, dy] = deformAnimeHeadPoint(sx, sy, sz);
        sx += (targetX - dx) * 0.72;
        sy += (targetY - dy) * 0.72;
      }
      const r2 = sx * sx + sy * sy;
      const sz = Math.sqrt(Math.max(0.0001, HEAD_R * HEAD_R - r2));
      const [, , dz] = deformAnimeHeadPoint(sx, sy, sz);
      return dz;
    }

    const headGeo = new THREE.SphereGeometry(HEAD_R, 96, 80, -Math.PI / 2, Math.PI * 2);
    const hPos = headGeo.attributes.position;
    for (let i = 0; i < hPos.count; i++) {
      const [nx, ny, nz] = deformAnimeHeadPoint(hPos.getX(i), hPos.getY(i), hPos.getZ(i));
      hPos.setXYZ(i, nx, ny, nz);
    }
    headGeo.computeVertexNormals();
    weldSeamNormals(headGeo);

    const hNorm = headGeo.attributes.normal;
    const tmpV = new THREE.Vector3();
    const tmpN = new THREE.Vector3();
    for (let i = 0; i < hPos.count; i++) {
      const px = hPos.getX(i);
      const py = hPos.getY(i);
      const pz = hPos.getZ(i);
      const frontT = Math.max(0, Math.min(1, pz / 0.065));
      const smoothFront = frontT * frontT * (3 - 2 * frontT);
      if (smoothFront > 0.001) {
        tmpV.set(px, py * 0.88, pz).normalize();
        tmpN.set(hNorm.getX(i), hNorm.getY(i), hNorm.getZ(i));
        const isNose = (Math.abs(px) < 0.012 && py < 0.003 && py > -0.042);
        const targetBlend = isNose ? 0.42 : 0.76;
        tmpN.lerp(tmpV, targetBlend * smoothFront).normalize();
        hNorm.setXYZ(i, tmpN.x, tmpN.y, tmpN.z);
      }
    }

    headGroup.add(new THREE.Mesh(headGeo, headSkinMat));

    // Telinga Wanita
    [-1, 1].forEach((side) => {
      const earGroup = new THREE.Group();
      earGroup.position.set(side * 0.083, -0.018, -0.013);
      earGroup.rotation.y = -side * 0.25;
      earGroup.rotation.z = -side * 0.06;
      earGroup.scale.set(0.92, 0.94, 0.94);

      const earPlate = new THREE.Mesh(new THREE.SphereGeometry(0.0155, 20, 20), limbSkinMat);
      earPlate.scale.set(0.36, 1.32, 0.78);
      earPlate.position.set(side * 0.001, 0, -0.002);
      earGroup.add(earPlate);

      const helixCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0,             0.011,  0.009),
        new THREE.Vector3(side * 0.0028, 0.019,  0.001),
        new THREE.Vector3(side * 0.0054, 0.013, -0.010),
        new THREE.Vector3(side * 0.0054,-0.002, -0.012),
        new THREE.Vector3(side * 0.0038,-0.014, -0.007),
        new THREE.Vector3(side * 0.0010,-0.019,  0.001)
      ]);
      earGroup.add(new THREE.Mesh(new THREE.TubeGeometry(helixCurve, 24, 0.0038, 12, false), limbSkinMat));

      const concha = new THREE.Mesh(new THREE.SphereGeometry(0.0096, 16, 16), earInnerMat);
      concha.scale.set(0.30, 1.0, 0.70);
      concha.position.set(side * 0.0032, -0.002, 0.001);
      earGroup.add(concha);

      const tragus = new THREE.Mesh(new THREE.SphereGeometry(0.0040, 10, 10), limbSkinMat);
      tragus.scale.set(0.65, 1.1, 0.8);
      tragus.position.set(side * 0.0028, -0.004, 0.009);
      earGroup.add(tragus);

      const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.0064, 12, 12), limbSkinMat);
      lobe.scale.set(0.54, 0.95, 0.85);
      lobe.position.set(side * 0.0014, -0.017, 0.000);
      earGroup.add(lobe);

      headGroup.add(earGroup);
    });

    // Mata Konsentris Wanita
    const eyelids = [];
    const eyeTargets = [];

    function createAzimuthEyeballGeometry(radius) {
      const geo = new THREE.SphereGeometry(radius, 48, 36);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const r = Math.sqrt(x * x + y * y);
        const theta = Math.atan2(r, z);
        const rho = Math.min(0.49, (theta / (Math.PI * 0.5)) * 0.48);
        const dx = r > 1e-6 ? x / r : 0;
        const dy = r > 1e-6 ? y / r : 0;
        uv.setXY(i, 0.5 + dx * rho, 0.5 + dy * rho);
      }
      return geo;
    }

    const EYEBALL_R = 0.0127;
    const LID_R = 0.0133;
    const sharedEyeballGeo = createAzimuthEyeballGeometry(EYEBALL_R);

    [-1, 1].forEach((side) => {
      const eyeX = side * 0.0335;
      const eyeY = -0.009;
      const eyeZ = getHeadSurfaceZ(eyeX, eyeY) - 0.0035;

      const eyeSocket = new THREE.Group();
      eyeSocket.position.set(eyeX, eyeY, eyeZ);
      eyeSocket.rotation.y = side * 0.14;
      eyeSocket.rotation.z = side * 0.024;
      headGroup.add(eyeSocket);

      const eyeballPivot = new THREE.Group();
      eyeSocket.add(eyeballPivot);
      eyeTargets.push(eyeballPivot);

      eyeballPivot.add(new THREE.Mesh(sharedEyeballGeo, eyeballMat));

      const caruncle = new THREE.Mesh(new THREE.SphereGeometry(0.0018, 10, 10), caruncleMat);
      caruncle.scale.set(0.85, 0.7, 0.5);
      caruncle.position.set(-side * 0.0108, -0.0005, 0.0068);
      eyeSocket.add(caruncle);

      const upperLidGeo = new THREE.SphereGeometry(LID_R, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.50);
      const upperLid = new THREE.Mesh(upperLidGeo, limbSkinMat);
      upperLid.rotation.x = -0.39;
      eyeSocket.add(upperLid);
      eyelids.push(upperLid);

      const lashXs = [-side * 0.0108, -side * 0.0058, 0.0, side * 0.0060, side * 0.0112];
      const lashPts = lashXs.map((lx, idx) => {
        const lz = Math.sqrt(Math.max(0.00001, LID_R * LID_R - lx * lx)) + 0.00045;
        const ly = (idx === 0 || idx === 4) ? -0.0004 : 0.0;
        return new THREE.Vector3(lx, ly, lz);
      });
      lashPts.push(new THREE.Vector3(side * 0.0132, 0.0009, 0.0052));
      upperLid.add(new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lashPts), 22, 0.0010, 8, false),
        lashMat
      ));

      const lowerLidR = 0.0132;
      const lowerLidGeo = new THREE.SphereGeometry(lowerLidR, 32, 16, 0, Math.PI * 2, Math.PI * 0.50, Math.PI * 0.50);
      const lowerLid = new THREE.Mesh(lowerLidGeo, limbSkinMat);
      lowerLid.rotation.x = 0.26;
      eyeSocket.add(lowerLid);

      const lowerXs = [-side * 0.0040, side * 0.0045, side * 0.0108];
      const lowerPts = lowerXs.map((lx) => {
        const lz = Math.sqrt(Math.max(0.00001, lowerLidR * lowerLidR - lx * lx)) + 0.0003;
        return new THREE.Vector3(lx, 0.0, lz);
      });
      lowerLid.add(new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lowerPts), 14, 0.00046, 6, false),
        lashMat
      ));
    });

    // =====================================================
    // 8. SKINNED MESH TERPADU WANITA (SPLINE MULUS + ANATOMI RAPI)
    // =====================================================
    (function buildSkinnedBodyAndLegs() {
      const R_TORSO = 64;
      const HALF = R_TORSO / 2;
      const K_BRIDGE = 5;
      const R_LEG = HALF + (K_BRIDGE + 1);

      const TORSO_H_SEGS = 76;
      const LEG_H_SEGS = 64;

      const ySplitBase = 0.790;
      const yBodyTop = 1.470;
      const yAnkle = 0.068;
      const totalH = yBodyTop - yAnkle;

      const positions = [];
      const uvs = [];
      const indices = [];
      const skinIndices = [];
      const skinWeights = [];

      function setWeights(idxList, wList) {
        const sum = wList.reduce((a, b) => a + b, 0) || 1;
        for (let k = 0; k < 4; k++) {
          skinIndices.push(idxList[k] || 0);
          skinWeights.push((wList[k] || 0) / sum);
        }
      }

      function assignTorsoWeight(x, y) {
        if (y < 0.88) {
          const thighFactor = smoothstep(0.04, 0.14, Math.abs(x)) * (1 - smoothstep(0.790, 0.88, y)) * 0.35;
          const thighBone = x < 0 ? B.lThigh : B.rThigh;
          setWeights([B.hips, thighBone, 0, 0], [1 - thighFactor, thighFactor, 0, 0]);
        } else if (y < 0.985) {
          const w = smoothstep(0.88, 0.985, y);
          setWeights([B.hips, B.spine, 0, 0], [1 - w, w, 0, 0]);
        } else if (y < 1.160) {
          const w = smoothstep(0.985, 1.160, y);
          setWeights([B.spine, B.chest, 0, 0], [1 - w, w, 0, 0]);
        } else if (y < 1.360) {
          const w = smoothstep(1.280, 1.365, y);
          setWeights([B.chest, B.neck, 0, 0], [1 - w, w, 0, 0]);
        } else {
          const w = smoothstep(1.395, 1.455, y);
          setWeights([B.neck, B.head, 0, 0], [1 - w, w, 0, 0]);
        }
      }

      function assignLegWeight(side, y) {
        const thighBone = side === -1 ? B.lThigh : B.rThigh;
        const shinBone = side === -1 ? B.lShin : B.rShin;
        const footBone = side === -1 ? B.lFoot : B.rFoot;

        if (y > 0.715) {
          const wThigh = smoothstep(0.800, 0.715, y);
          setWeights([B.hips, thighBone, 0, 0], [1 - wThigh, wThigh, 0, 0]);
        } else if (y > 0.525) {
          setWeights([thighBone, 0, 0, 0], [1, 0, 0, 0]);
        } else if (y > 0.395) {
          const wShin = smoothstep(0.525, 0.395, y);
          setWeights([thighBone, shinBone, 0, 0], [1 - wShin, wShin, 0, 0]);
        } else if (y > 0.14) {
          setWeights([shinBone, 0, 0, 0], [1, 0, 0, 0]);
        } else {
          const wFoot = smoothstep(0.14, 0.068, y) * 0.72;
          setWeights([shinBone, footBone, 0, 0], [1 - wFoot, wFoot, 0, 0]);
        }
      }

      function pushVert(x, y, z, u, regionSide = 0) {
        const idx = positions.length / 3;
        positions.push(x, y, z);
        const v = Math.max(0, Math.min(1, (y - yAnkle) / totalH));
        uvs.push(u, v);
        if (regionSide === 0) assignTorsoWeight(x, y);
        else assignLegWeight(regionSide, y);
        return idx;
      }

      // Profil Torso Wanita dengan Catmull-Rom Spline (C1-continuous, nol patahan)
      const torsoProfile = [
        { y: 0.790, cz:  0.002, rx: 0.146, rz: 0.098 }, // Dasar panggul
        { y: 0.835, cz: -0.002, rx: 0.153, rz: 0.104 }, // Pinggul terlebar
        { y: 0.885, cz: -0.003, rx: 0.150, rz: 0.101 }, // Tulang pinggul atas
        { y: 0.945, cz:  0.004, rx: 0.126, rz: 0.090 }, // Perut bawah
        { y: 1.015, cz:  0.011, rx: 0.106, rz: 0.080 }, // Pinggang ramping
        { y: 1.085, cz:  0.008, rx: 0.115, rz: 0.084 }, // Rusuk bawah / underbust
        { y: 1.155, cz:  0.002, rx: 0.128, rz: 0.090 }, // Dada tengah
        { y: 1.225, cz: -0.004, rx: 0.136, rz: 0.092 }, // Ketiak / dada atas
        { y: 1.285, cz: -0.006, rx: 0.138, rz: 0.088 }, // Garis bahu
        { y: 1.325, cz: -0.004, rx: 0.122, rz: 0.076 }, // Trapezius
        { y: 1.360, cz:  0.001, rx: 0.056, rz: 0.052 }, // Pangkal leher
        { y: 1.390, cz:  0.004, rx: 0.042, rz: 0.044 }, // Leher bawah
        { y: 1.435, cz:  0.006, rx: 0.039, rz: 0.042 }, // Leher tengah
        { y: 1.470, cz:  0.007, rx: 0.038, rz: 0.041 }  // Leher atas
      ].map((p) => ({
        ...p,
        t: (p.y - ySplitBase) / (yBodyTop - ySplitBase)
      }));

      function sampleTorsoProfile(t) {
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
          y: p1.y + (p2.y - p1.y) * u,
          cz: catmull(p0.cz, p1.cz, p2.cz, p3.cz),
          rx: catmull(p0.rx, p1.rx, p2.rx, p3.rx),
          rz: catmull(p0.rz, p1.rz, p2.rz, p3.rz)
        };
      }

      function evalBodyPoint(t, u) {
        const angle = Math.PI * 1.5 - u * Math.PI * 2;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);

        const prof = sampleTorsoProfile(t);
        const y = prof.y;

        // Bentuk penampang oval lembut (sedikit lebih datar di punggung atas & perut)
        let x = cosA * prof.rx;
        let z = prof.cz + sinA * prof.rz;

        // Pelengkungan lembut area panggul menuju belahan kaki
        const hipFade = Math.max(0, 1 - t / 0.14);
        let localY = y;
        const outerFactor = Math.pow(Math.abs(cosA), 1.45);
        localY += hipFade * outerFactor * 0.026;
        if (sinA > 0) localY -= hipFade * sinA * 0.008;

        // Kontur selangkangan & pantat bawah yang halus (tanpa tebing tajam)
        if (t < 0.12) {
          const pinch = Math.pow(1 - t / 0.12, 1.4);
          const centerMask = Math.exp(-Math.pow(cosA / 0.22, 2));
          if (sinA > 0) {
            z -= pinch * centerMask * 0.012;
          } else {
            z += pinch * centerMask * 0.010;
          }
        }

        // Pahatan Bust / Dada Wanita Halus & Proporsional (tanpa menggeser localY)
        if (sinA > 0.0 && y > 1.110 && y < 1.285) {
          const bt = (y - 1.110) / (1.285 - 1.110);
          // Profil teardrop lembut: membulat di bt ~ 0.36 (y ~ 1.173), melandai mulus ke atas
          const envY = Math.pow(Math.sin(bt * Math.PI), 1.15) * (1.35 - 0.65 * bt);
          const absCos = Math.abs(cosA);
          const leftDist = (absCos - 0.40) / 0.31;
          const mound = Math.exp(-leftDist * leftDist * 1.65);
          const frontMask = smoothstep(0.0, 0.38, sinA);

          z += envY * mound * frontMask * 0.027;
          x += Math.sign(cosA) * envY * mound * frontMask * 0.003;
        }

        // Tulang selangka lembut
        if (sinA > 0.2 && y > 1.300 && y < 1.355) {
          const clavH = Math.sin(((y - 1.300) / 0.055) * Math.PI);
          const clavSide = Math.sin(Math.min(1, Math.abs(cosA) * 1.15) * Math.PI);
          z += clavH * clavSide * 0.0024;
        }

        // Perut bawah lembut
        if (sinA > 0.25 && y > 0.890 && y < 1.070) {
          const bellyH = Math.sin(((y - 0.890) / 0.180) * Math.PI);
          const bellyX = Math.max(0, 1 - Math.pow(Math.abs(cosA) / 0.55, 2));
          z += bellyH * bellyX * 0.0035;
        }

        // Lekuk tulang belakang & bentuk pantat wanita yang membulat alami
        if (sinA < -0.10 && y < 1.340) {
          const spineGroove = Math.exp(-Math.pow(cosA / 0.11, 2)) * 0.0048;
          z += spineGroove;

          if (y > 1.130 && y < 1.300) {
            const scapH = Math.sin(((y - 1.130) / 0.170) * Math.PI);
            const scapSide = Math.exp(-Math.pow((Math.abs(cosA) - 0.44) / 0.22, 2));
            z -= scapH * scapSide * 0.0040;
          }

          // Puncak bokong berada di y ~ 0.845 dan menyatu halus ke atas paha (y = 0.790)
          if (y > 0.790 && y < 0.945) {
            const gt = (y - 0.790) / (0.945 - 0.790);
            const gluteH = Math.pow(Math.sin(gt * Math.PI), 1.15);
            const gluteDist = (Math.abs(cosA) - 0.44) / 0.34;
            const gluteMound = Math.exp(-gluteDist * gluteDist * 1.4);
            const backMask = smoothstep(0.10, 0.45, -sinA);
            z -= gluteH * gluteMound * backMask * 0.015;
          }
        }

        return [x, localY, z];
      }

      const torsoRings = [];
      for (let ih = 0; ih <= TORSO_H_SEGS; ih++) {
        const t = ih / TORSO_H_SEGS;
        const ring = [];
        for (let j = 0; j <= R_TORSO; j++) {
          const u = j / R_TORSO;
          const [x, y, z] = evalBodyPoint(t, u);
          ring.push(pushVert(x, y, z, u, 0));
        }
        torsoRings.push(ring);
      }

      for (let ih = 0; ih < TORSO_H_SEGS; ih++) {
        for (let j = 0; j < R_TORSO; j++) {
          const a = torsoRings[ih][j];
          const b = torsoRings[ih][j + 1];
          const c = torsoRings[ih + 1][j];
          const d = torsoRings[ih + 1][j + 1];
          indices.push(a, b, c);
          indices.push(b, d, c);
        }
      }

      const splitRing = torsoRings[0];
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
        const saddleDip = Math.sin(f * Math.PI) * 0.009;
        const by = pFrontY + (pBackY - pFrontY) * f - saddleDip;
        const bu = 0.5 * (1 - f);
        bridgeIndices.push(pushVert(0, by, bz, bu, 0));
      }

      const leftTopIndices = [];
      for (let j = 0; j <= HALF; j++) leftTopIndices.push(splitRing[j]);
      for (let k = 0; k < K_BRIDGE; k++) leftTopIndices.push(bridgeIndices[k]);
      leftTopIndices.push(splitRing[0]);

      const rightTopIndices = [];
      for (let j = HALF; j <= R_TORSO; j++) rightTopIndices.push(splitRing[j]);
      for (let k = K_BRIDGE - 1; k >= 0; k--) rightTopIndices.push(bridgeIndices[k]);
      rightTopIndices.push(splitRing[HALF]);

      // Profil kaki wanita ramping & seimbang terhadap pinggul (outer thigh ~0.150)
      const legProfile = [
        { t: 0.00, y: 0.778, cx: 0.078, cz: -0.004, rx: 0.072, rz: 0.078 },
        { t: 0.10, y: 0.720, cx: 0.078, cz: -0.002, rx: 0.068, rz: 0.073 },
        { t: 0.24, y: 0.625, cx: 0.077, cz:  0.002, rx: 0.061, rz: 0.066 },
        { t: 0.38, y: 0.530, cx: 0.075, cz:  0.005, rx: 0.050, rz: 0.055 },
        { t: 0.49, y: 0.455, cx: 0.074, cz:  0.006, rx: 0.043, rz: 0.047 },
        { t: 0.60, y: 0.375, cx: 0.074, cz: -0.002, rx: 0.045, rz: 0.049 },
        { t: 0.71, y: 0.298, cx: 0.074, cz: -0.010, rx: 0.048, rz: 0.054 },
        { t: 0.83, y: 0.210, cx: 0.074, cz: -0.007, rx: 0.037, rz: 0.043 },
        { t: 0.93, y: 0.135, cx: 0.073, cz: -0.005, rx: 0.030, rz: 0.036 },
        { t: 1.00, y: 0.068, cx: 0.073, cz: -0.004, rx: 0.028, rz: 0.034 }
      ];

      function sampleLegProfile(tLeg) {
        for (let i = 0; i < legProfile.length - 1; i++) {
          const a = legProfile[i], b = legProfile[i + 1];
          if (tLeg <= b.t || i === legProfile.length - 2) {
            const f = Math.max(0, Math.min(1, (tLeg - a.t) / (b.t - a.t)));
            const sf = f * f * (3 - 2 * f);
            return {
              y: a.y + (b.y - a.y) * f,
              cx: a.cx + (b.cx - a.cx) * sf,
              cz: a.cz + (b.cz - a.cz) * sf,
              rx: a.rx + (b.rx - a.rx) * sf,
              rz: a.rz + (b.rz - a.rz) * sf
            };
          }
        }
      }

      [-1, 1].forEach((side) => {
        const topRing = side === -1 ? leftTopIndices : rightTopIndices;
        const topPos = topRing.map((idx) => [
          positions[idx * 3],
          positions[idx * 3 + 1],
          positions[idx * 3 + 2]
        ]);

        const legRings = [topRing];

        for (let il = 1; il <= LEG_H_SEGS; il++) {
          const tLeg = il / LEG_H_SEGS;
          const prof = sampleLegProfile(tLeg);
          const cx = side * prof.cx;
          const ring = [];

          const morphT = Math.min(1, tLeg / 0.22);
          const morphBlend = morphT * morphT * (3 - 2 * morphT);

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

            let tx = cx + cosA * prof.rx;
            let tz = prof.cz + sinA * prof.rz;
            let ty = prof.y;

            if (sinA > 0.2 && tLeg > 0.43 && tLeg < 0.55) {
              const patella = Math.sin(((tLeg - 0.43) / 0.12) * Math.PI);
              tz += patella * sinA * 0.0036;
            }

            if (sinA < -0.3 && tLeg > 0.45 && tLeg < 0.55) {
              const hollow = Math.sin(((tLeg - 0.45) / 0.10) * Math.PI);
              tz -= hollow * sinA * 0.0044;
            }

            if (sinA < -0.15 && cosA * side < -0.1 && tLeg > 0.62 && tLeg < 0.80) {
              const calfMed = Math.sin(((tLeg - 0.62) / 0.18) * Math.PI);
              tz -= calfMed * 0.0030;
              tx -= side * calfMed * 0.0020;
            }

            const [ox, oy, oz] = topPos[j];
            const x = ox + (tx - ox) * morphBlend;
            const y = oy + (ty - oy) * morphBlend;
            const z = oz + (tz - oz) * morphBlend;

            ring.push(pushVert(x, y, z, 0.05, side));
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

      const bodyGeo = new THREE.BufferGeometry();
      bodyGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      bodyGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      bodyGeo.setIndex(indices);
      bodyGeo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
      bodyGeo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
      bodyGeo.computeVertexNormals();
      weldSeamNormals(bodyGeo);

      const bodyMesh = new THREE.SkinnedMesh(bodyGeo, bodySkinMat);
      bodyMesh.frustumCulled = false;
      bodyMesh.bind(skeleton);
      character.add(bodyMesh);
    })();

    // =====================================================
    // 9. SKINNED MESH LENGAN RAMPING + TANGAN LENTIK WANITA
    // =====================================================
    function createSkinnedArm(side, idxUpper, idxFore, idxHand) {
      const sections = [
        { pos: [side * 0.166, 0.857,  0.022], rx: 0.018, rz: 0.024 },
        { pos: [side * 0.169, 0.912,  0.015], rx: 0.025, rz: 0.027 },
        { pos: [side * 0.172, 1.002,  0.002], rx: 0.032, rz: 0.034 },
        { pos: [side * 0.170, 1.082, -0.012], rx: 0.029, rz: 0.032 },
        { pos: [side * 0.164, 1.165, -0.010], rx: 0.033, rz: 0.036 },
        { pos: [side * 0.155, 1.235, -0.008], rx: 0.035, rz: 0.038, tiltZ: -side * 0.14 },
        { pos: [side * 0.141, 1.286, -0.006], rx: 0.033, rz: 0.038, tiltZ: -side * 0.34 },
        { pos: [side * 0.120, 1.320, -0.006], rx: 0.024, rz: 0.035, tiltZ: -side * 0.56 }
      ];

      const denseSections = [];
      for (let i = 0; i < sections.length - 1; i++) {
        const a = sections[i], b = sections[i + 1];
        const sub = 4;
        for (let k = 0; k < sub; k++) {
          const f = k / sub;
          denseSections.push({
            pos: [
              a.pos[0] + (b.pos[0] - a.pos[0]) * f,
              a.pos[1] + (b.pos[1] - a.pos[1]) * f,
              a.pos[2] + (b.pos[2] - a.pos[2]) * f
            ],
            rx: a.rx + (b.rx - a.rx) * f,
            rz: a.rz + (b.rz - a.rz) * f,
            tiltZ: (a.tiltZ || 0) + ((b.tiltZ || 0) - (a.tiltZ || 0)) * f
          });
        }
      }
      denseSections.push(sections[sections.length - 1]);

      const radialSegs = 36;
      const positions = [];
      const indices = [];
      const uvs = [];
      const skinIndices = [];
      const skinWeights = [];
      const rings = denseSections.length;

      for (let i = 0; i < rings; i++) {
        const s = denseSections[i];
        const v = i / (rings - 1);
        const cx = s.pos[0], cy = s.pos[1], cz = s.pos[2];
        const tiltZ = s.tiltZ || 0;
        const cosZ = Math.cos(tiltZ), sinZ = Math.sin(tiltZ);

        let wIdx = [idxUpper, 0, 0, 0];
        let wVal = [1, 0, 0, 0];
        if (cy > 1.265) {
          const wc = smoothstep(1.265, 1.320, cy) * 0.65;
          wIdx = [idxUpper, B.chest, 0, 0];
          wVal = [1 - wc, wc, 0, 0];
        } else if (cy > 1.135) {
          wIdx = [idxUpper, 0, 0, 0];
          wVal = [1, 0, 0, 0];
        } else if (cy > 1.025) {
          const wf = smoothstep(1.135, 1.025, cy);
          wIdx = [idxUpper, idxFore, 0, 0];
          wVal = [1 - wf, wf, 0, 0];
        } else if (cy > 0.910) {
          wIdx = [idxFore, 0, 0, 0];
          wVal = [1, 0, 0, 0];
        } else {
          const wh = smoothstep(0.910, 0.857, cy);
          wIdx = [idxFore, idxHand, 0, 0];
          wVal = [1 - wh, wh, 0, 0];
        }

        for (let j = 0; j <= radialSegs; j++) {
          const u = j / radialSegs;
          const angle = u * Math.PI * 2;
          const lx = Math.cos(angle) * s.rx;
          const lz = Math.sin(angle) * s.rz;

          const x2 = lx * cosZ;
          const y2 = lx * sinZ;

          positions.push(cx + x2, cy + y2, cz + lz);
          uvs.push(u, v);
          skinIndices.push(...wIdx);
          skinWeights.push(...wVal);
        }
      }

      const stride = radialSegs + 1;
      for (let i = 0; i < rings - 1; i++) {
        for (let j = 0; j < radialSegs; j++) {
          const a = i * stride + j;
          const b = a + 1;
          const c = (i + 1) * stride + j;
          const d = c + 1;
          indices.push(a, c, b);
          indices.push(b, c, d);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
      geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      weldSeamNormals(geo);

      const mesh = new THREE.SkinnedMesh(geo, limbSkinMat);
      mesh.frustumCulled = false;
      mesh.bind(skeleton);
      character.add(mesh);
    }

    createSkinnedArm(-1, B.lUpperArm, B.lForearm, B.lHand);
    createSkinnedArm( 1, B.rUpperArm, B.rForearm, B.rHand);

    function createLoftedStatic(sections, radialSegs = 28, material) {
      const positions = [];
      const indices = [];
      const uvs = [];
      const rings = sections.length;

      for (let i = 0; i < rings; i++) {
        const s = sections[i];
        const v = i / (rings - 1);
        const cx = s.pos[0], cy = s.pos[1], cz = s.pos[2];
        for (let j = 0; j <= radialSegs; j++) {
          const u = j / radialSegs;
          const angle = u * Math.PI * 2;
          positions.push(cx + Math.cos(angle) * s.rx, cy, cz + Math.sin(angle) * s.rz);
          uvs.push(u, v);
        }
      }

      const stride = radialSegs + 1;
      for (let i = 0; i < rings - 1; i++) {
        for (let j = 0; j < radialSegs; j++) {
          const a = i * stride + j;
          const b = a + 1;
          const c = (i + 1) * stride + j;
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

      const capPos = Array.from(geo.attributes.position.array);
      const capNorm = Array.from(geo.attributes.normal.array);
      const capUv = Array.from(geo.attributes.uv.array);
      const capIdx = Array.from(indices);

      const botStart = capPos.length / 3;
      capPos.push(sections[0].pos[0], sections[0].pos[1], sections[0].pos[2]);
      capNorm.push(0, -1, 0);
      capUv.push(0.5, 0);
      for (let j = 0; j <= radialSegs; j++) {
        capPos.push(positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
        capNorm.push(0, -1, 0);
        capUv.push(j / radialSegs, 0);
      }
      for (let j = 0; j < radialSegs; j++) {
        capIdx.push(botStart, botStart + 1 + j, botStart + 2 + j);
      }

      const topStart = capPos.length / 3;
      const last = sections[rings - 1];
      const lastOff = (rings - 1) * stride;
      capPos.push(last.pos[0], last.pos[1], last.pos[2]);
      capNorm.push(0, 1, 0);
      capUv.push(0.5, 1);
      for (let j = 0; j <= radialSegs; j++) {
        const vi = (lastOff + j) * 3;
        capPos.push(positions[vi], positions[vi + 1], positions[vi + 2]);
        capNorm.push(0, 1, 0);
        capUv.push(j / radialSegs, 1);
      }
      for (let j = 0; j < radialSegs; j++) {
        capIdx.push(topStart, topStart + 2 + j, topStart + 1 + j);
      }

      geo.setAttribute('position', new THREE.Float32BufferAttribute(capPos, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(capNorm, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(capUv, 2));
      geo.setIndex(capIdx);
      return new THREE.Mesh(geo, material);
    }

    const handRigs = { left: null, right: null };

    [-1, 1].forEach((side) => {
      const handBone = boneList[side === -1 ? B.lHand : B.rHand];
      const handGroup = new THREE.Group();
      handGroup.rotation.y = -side * 0.12;
      handGroup.rotation.z = -side * 0.05;
      handGroup.scale.set(0.90, 0.94, 0.91);
      handBone.add(handGroup);

      const palm = createLoftedStatic([
        { pos: [0, -0.072, 0.002], rx: 0.0110, rz: 0.029 },
        { pos: [0, -0.046, 0.003], rx: 0.0145, rz: 0.032 },
        { pos: [0, -0.016, 0.002], rx: 0.0175, rz: 0.030 },
        { pos: [0,  0.004, 0.000], rx: 0.0195, rz: 0.027 }
      ], 28, limbSkinMat);
      handGroup.add(palm);

      const thenar = new THREE.Mesh(new THREE.SphereGeometry(0.0125, 14, 14), limbSkinMat);
      thenar.scale.set(0.75, 1.45, 0.85);
      thenar.position.set(-side * 0.007, -0.027, 0.019);
      handGroup.add(thenar);

      const fingerSpecs = [
        { z:  0.022, splay:  0.04, len1: 0.029, len2: 0.020, len3: 0.015, r: 0.0070 },
        { z:  0.008, splay:  0.01, len1: 0.033, len2: 0.023, len3: 0.016, r: 0.0074 },
        { z: -0.008, splay: -0.01, len1: 0.030, len2: 0.021, len3: 0.015, r: 0.0070 },
        { z: -0.021, splay: -0.05, len1: 0.022, len2: 0.016, len3: 0.013, r: 0.0062 }
      ];

      const fingers = [];
      fingerSpecs.forEach((f) => {
        const j1 = new THREE.Group();
        j1.position.set(0, -0.069, f.z);
        j1.rotation.x = f.splay;
        handGroup.add(j1);

        j1.add(new THREE.Mesh(new THREE.SphereGeometry(f.r * 1.03, 10, 10), limbSkinMat));
        const s1 = new THREE.Mesh(new THREE.CapsuleGeometry(f.r, f.len1, 6, 12), limbSkinMat);
        s1.position.set(0, -f.len1 * 0.5, 0);
        j1.add(s1);

        const j2 = new THREE.Group();
        j2.position.set(0, -f.len1, 0);
        j1.add(j2);

        const s2 = new THREE.Mesh(new THREE.CapsuleGeometry(f.r * 0.88, f.len2, 6, 12), limbSkinMat);
        s2.position.set(0, -f.len2 * 0.5, 0);
        j2.add(s2);

        const j3 = new THREE.Group();
        j3.position.set(0, -f.len2, 0);
        j2.add(j3);

        const s3 = new THREE.Mesh(new THREE.CapsuleGeometry(f.r * 0.78, f.len3, 6, 12), limbSkinMat);
        s3.position.set(0, -f.len3 * 0.5, 0);
        j3.add(s3);

        const nail = new THREE.Mesh(new THREE.SphereGeometry(f.r * 0.65, 10, 8), nailMat);
        nail.scale.set(0.32, 1.12, 0.78);
        nail.position.set(side * f.r * 0.58, -f.len3 * 0.82, 0);
        j3.add(nail);

        fingers.push({ j1, j2, j3, splay: f.splay });
      });

      const thumbJ1 = new THREE.Group();
      thumbJ1.position.set(-side * 0.006, -0.023, 0.027);
      thumbJ1.rotation.x = 0.26;
      handGroup.add(thumbJ1);

      const tSeg1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.0086, 0.023, 6, 12), limbSkinMat);
      tSeg1.position.set(0, -0.0115, 0);
      thumbJ1.add(tSeg1);

      const thumbJ2 = new THREE.Group();
      thumbJ2.position.set(0, -0.023, 0);
      thumbJ1.add(thumbJ2);

      const tSeg2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.0075, 0.017, 6, 12), limbSkinMat);
      tSeg2.position.set(0, -0.0085, 0);
      thumbJ2.add(tSeg2);

      const thumbNail = new THREE.Mesh(new THREE.SphereGeometry(0.0052, 10, 8), nailMat);
      thumbNail.scale.set(0.35, 1.10, 0.85);
      thumbNail.position.set(side * 0.0044, -0.015, 0);
      thumbJ2.add(thumbNail);

      const rigKey = side === -1 ? 'left' : 'right';
      handRigs[rigKey] = { side, handGroup, fingers, thumbJ1, thumbJ2 };
    });

    // =====================================================
    // 10. TELAPAK KAKI & JARI KAKI WANITA (MENAPAK TEPAT DI Y = 0)
    // =====================================================
    function createAnatomicalFootMesh(side, material) {
      const zRings = 28;
      const radialSegs = 32;
      const positions = [];
      const uvs = [];
      const indices = [];

      for (let i = 0; i <= zRings; i++) {
        const t = i / zRings;
        const baseZ = -0.043 + t * 0.172;

        let halfW;
        let centerOffsetX = 0;
        if (t < 0.25) {
          const ht = t / 0.25;
          halfW = 0.012 + Math.sin(ht * Math.PI * 0.5) * 0.015;
        } else if (t < 0.62) {
          const mt = (t - 0.25) / 0.37;
          halfW = 0.027 + Math.pow(mt, 1.2) * 0.007;
          centerOffsetX = side * mt * 0.003;
        } else {
          const ft = (t - 0.62) / 0.38;
          halfW = 0.034 + Math.sin(ft * Math.PI * 0.65) * 0.007;
          centerOffsetX = side * (0.003 + ft * 0.004);
        }

        let yTop, yBottom;
        if (t < 0.18) {
          const ht = t / 0.18;
          yBottom = 0.022 * Math.pow(1 - ht, 1.8);
          yTop = 0.028 + Math.sin(ht * Math.PI * 0.5) * 0.042;
        } else if (t < 0.34) {
          const at = (t - 0.18) / 0.16;
          yBottom = 0.0;
          yTop = 0.070 + Math.sin(at * Math.PI * 0.5) * 0.006;
        } else {
          const dt = (t - 0.34) / 0.66;
          yBottom = 0.0;
          yTop = 0.076 - Math.pow(dt, 0.85) * 0.050;
        }

        for (let j = 0; j <= radialSegs; j++) {
          const u = j / radialSegs;
          const angle = u * Math.PI * 2;
          const cosA = Math.cos(angle);
          const sinA = Math.sin(angle);

          const isMedial = (cosA * side < 0);
          const medialWeight = isMedial ? Math.abs(cosA) : 0;

          let x = centerOffsetX + cosA * halfW;

          let localBottom = yBottom;
          if (sinA < 0 && t > 0.24 && t < 0.72 && medialWeight > 0) {
            const archH = Math.sin(((t - 0.24) / 0.48) * Math.PI);
            localBottom += archH * medialWeight * 0.013;
          }

          let y;
          if (sinA >= 0) {
            const topShape = Math.pow(sinA, 0.85);
            y = localBottom + (yTop - localBottom) * (0.28 + 0.72 * topShape);
          } else {
            const botShape = Math.pow(Math.abs(sinA), 0.42);
            y = localBottom + (yTop - localBottom) * 0.28 * (1 - botShape);
          }

          let z = baseZ;
          if (t > 0.55) {
            const diagFactor = (t - 0.55) / 0.45;
            z -= (cosA * side) * diagFactor * 0.011;
          }

          if (t < 0.14) {
            const backCurve = (1 - t / 0.14);
            z -= (1 - Math.abs(cosA)) * backCurve * 0.006;
          }

          positions.push(x, y, z);
          uvs.push(u, t);
        }
      }

      const stride = radialSegs + 1;
      for (let i = 0; i < zRings; i++) {
        for (let j = 0; j < radialSegs; j++) {
          const a = i * stride + j;
          const b = a + 1;
          const c = (i + 1) * stride + j;
          const d = c + 1;
          indices.push(a, b, c);
          indices.push(b, d, c);
        }
      }

      const backCenterIdx = positions.length / 3;
      positions.push(0, 0.025, -0.048);
      uvs.push(0.5, 0);
      for (let j = 0; j < radialSegs; j++) {
        indices.push(backCenterIdx, j + 1, j);
      }

      const frontRingStart = zRings * stride;
      const frontCenterIdx = positions.length / 3;
      positions.push(side * 0.007, 0.013, 0.129);
      uvs.push(0.5, 1);
      for (let j = 0; j < radialSegs; j++) {
        indices.push(frontCenterIdx, frontRingStart + j, frontRingStart + j + 1);
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      weldSeamNormals(geo);

      return new THREE.Mesh(geo, material);
    }

    const toePivots = { left: null, right: null };

    [-1, 1].forEach((side) => {
      const footBone = boneList[side === -1 ? B.lFoot : B.rFoot];
      const footGroup = new THREE.Group();
      footGroup.position.set(0, -0.068, 0.004);
      footGroup.rotation.y = side * 0.032;
      footGroup.scale.set(0.93, 1.0, 0.95);
      footBone.add(footGroup);

      const innerAnkle = new THREE.Mesh(new THREE.SphereGeometry(0.0095, 12, 12), limbSkinMat);
      innerAnkle.scale.set(0.48, 1.05, 0.95);
      innerAnkle.position.set(-side * 0.025, 0.078, -0.003);
      footGroup.add(innerAnkle);

      const outerAnkle = new THREE.Mesh(new THREE.SphereGeometry(0.0090, 12, 12), limbSkinMat);
      outerAnkle.scale.set(0.48, 1.05, 0.95);
      outerAnkle.position.set(side * 0.026, 0.068, -0.008);
      footGroup.add(outerAnkle);

      footGroup.add(createAnatomicalFootMesh(side, limbSkinMat));

      const toeRowPivot = new THREE.Group();
      toeRowPivot.position.set(0, 0.012, 0.128);
      footGroup.add(toeRowPivot);
      toePivots[side === -1 ? 'left' : 'right'] = toeRowPivot;

      const toes = [
        { x: -side * 0.022, z: 0.004, r: 0.0108, len: 0.024 },
        { x: -side * 0.005, z: 0.003, r: 0.0076, len: 0.023 },
        { x:  side * 0.011, z: -0.002, r: 0.0068, len: 0.020 },
        { x:  side * 0.024, z: -0.008, r: 0.0060, len: 0.016 },
        { x:  side * 0.036, z: -0.015, r: 0.0052, len: 0.013 }
      ];

      toes.forEach((toe) => {
        const toeGroup = new THREE.Group();
        toeGroup.position.set(toe.x, toe.r * 0.85 - 0.012, toe.z);
        toeGroup.rotation.x = 0.06;
        toeRowPivot.add(toeGroup);

        const toeMesh = new THREE.Mesh(new THREE.CapsuleGeometry(toe.r, toe.len, 8, 14), limbSkinMat);
        toeMesh.rotation.x = Math.PI / 2;
        toeMesh.scale.set(0.95, 1.0, 0.82);
        toeMesh.position.set(0, 0, toe.len * 0.42);
        toeGroup.add(toeMesh);

        const toeNail = new THREE.Mesh(new THREE.SphereGeometry(toe.r * 0.62, 10, 8), nailMat);
        toeNail.scale.set(1.0, 0.28, 0.82);
        toeNail.position.set(0, toe.r * 0.68, toe.len * 0.72);
        toeGroup.add(toeNail);
      });
    });

    // =====================================================
    // 11. KONTROL POSE TANGAN & STATE ANIMASI
    // =====================================================
    const state = {
      action: 'idle',
      expr: 'neutral',
      leftHandPose: 'relaxed',
      rightHandPose: 'relaxed'
    };

    const HAND_POSES = {
      relaxed: {
        curls: [
          [0.10, 0.14, 0.12],
          [0.14, 0.18, 0.16],
          [0.18, 0.22, 0.18],
          [0.22, 0.26, 0.20]
        ],
        thumb: [0.24, 0.14, 0.10]
      },
      open: {
        curls: [
          [0.02, 0.03, 0.02],
          [0.02, 0.03, 0.02],
          [0.02, 0.03, 0.02],
          [0.03, 0.04, 0.03]
        ],
        thumb: [0.10, -0.15, 0.02]
      },
      fist: {
        curls: [
          [1.05, 1.25, 0.95],
          [1.10, 1.30, 1.00],
          [1.12, 1.30, 1.00],
          [1.10, 1.25, 0.95]
        ],
        thumb: [0.65, 0.55, 0.65]
      },
      point: {
        curls: [
          [0.04, 0.04, 0.03],
          [1.08, 1.28, 0.95],
          [1.10, 1.28, 0.95],
          [1.08, 1.25, 0.95]
        ],
        thumb: [0.55, 0.45, 0.50]
      },
      peace: {
        curls: [
          [0.04, 0.04, 0.03],
          [0.04, 0.04, 0.03],
          [1.10, 1.28, 0.95],
          [1.08, 1.25, 0.95]
        ],
        thumb: [0.60, 0.45, 0.55]
      }
    };

    function applyHandPose(rig, poseName, dtLerp = 0.14) {
      const p = HAND_POSES[poseName] || HAND_POSES.relaxed;
      const side = rig.side;
      rig.fingers.forEach((f, idx) => {
        const target = p.curls[idx];
        f.j1.rotation.z += (-side * target[0] - f.j1.rotation.z) * dtLerp;
        f.j2.rotation.z += (-side * target[1] - f.j2.rotation.z) * dtLerp;
        f.j3.rotation.z += (-side * target[2] - f.j3.rotation.z) * dtLerp;
        const spread = poseName === 'peace' && idx < 2 ? (idx === 0 ? 0.14 : -0.10) : f.splay;
        f.j1.rotation.x += (spread - f.j1.rotation.x) * dtLerp;
      });
      rig.thumbJ1.rotation.x += (p.thumb[0] - rig.thumbJ1.rotation.x) * dtLerp;
      rig.thumbJ1.rotation.z += (-side * p.thumb[1] - rig.thumbJ1.rotation.z) * dtLerp;
      rig.thumbJ2.rotation.z += (-side * p.thumb[2] - rig.thumbJ2.rotation.z) * dtLerp;
    }

    // =====================================================
    // 12. LOOP ANIMASI FULL-BODY + EKSPRESI + API CERITA
    // =====================================================
    const clock = new THREE.Clock();
    let nextBlinkTime = 2.0;
    let nextGazeTime = 1.6;
    let gazeTargetX = 0.015;
    let gazeTargetY = 0;
    let gazeCurX = 0.015;
    let gazeCurY = 0;

    function lerpBoneRot(bone, tx, ty, tz, k = 0.12) {
      bone.rotation.x += (tx - bone.rotation.x) * k;
      bone.rotation.y += (ty - bone.rotation.y) * k;
      bone.rotation.z += (tz - bone.rotation.z) * k;
    }

    const lipSyncSeq = ['open_a', 'open_i', 'open_o', 'open_e', 'neutral', 'open_a', 'open_u', 'smile'];

    function update() {
      const t = clock.getElapsedTime();
      const breath = Math.sin(t * 1.45);

      let hipsY = 0.850;
      let hipsRot = [0, -0.04, 0];
      let spineRot = [0, 0, 0];
      let chestRot = [0, 0, 0];
      let neckRot = [0, 0, 0];
      let headRot = [0.012 + Math.sin(t * 0.68) * 0.009, 0.036 + Math.sin(t * 0.42) * 0.022, -0.020];

      let lArm = [0.018, 0, 0.015 - breath * 0.004];
      let lFore = [-0.06, 0, 0];
      let lHand = [0, 0, 0];

      let rArm = [-0.024, 0, -0.012 + breath * 0.004];
      let rFore = [-0.07, 0, 0];
      let rHand = [0, 0, 0];

      let lThigh = [0, 0, 0], lShin = [0, 0, 0], lFoot = [0, 0, 0], lToe = 0;
      let rThigh = [0, 0, 0], rShin = [0, 0, 0], rFoot = [0, 0, 0], rToe = 0;

      if (state.action === 'idle') {
        chestRot = [breath * 0.011, 0, 0];
        hipsRot = [0, -0.04 + Math.sin(t * 0.4) * 0.016, Math.sin(t * 0.4) * 0.012];
      } else if (state.action === 'walk') {
        const w = t * 4.4;
        const sw = Math.sin(w);
        const cw = Math.cos(w);

        hipsY = 0.844 + Math.abs(cw) * 0.015;
        hipsRot = [0.02, sw * 0.075, -sw * 0.032];
        spineRot = [0.02, -sw * 0.035, sw * 0.018];
        chestRot = [0.02, -sw * 0.05, 0];
        neckRot = [-0.01, sw * 0.02, 0];
        headRot = [0.01, sw * 0.02, 0];

        lThigh = [-sw * 0.42, 0, 0];
        lShin = [Math.max(0.05, cw * 0.58 + 0.25), 0, 0];
        lFoot = [Math.sin(w - 0.8) * 0.22, 0, 0];
        lToe = Math.max(0, -sw * 0.35);

        rThigh = [sw * 0.42, 0, 0];
        rShin = [Math.max(0.05, -cw * 0.58 + 0.25), 0, 0];
        rFoot = [-Math.sin(w - 0.8) * 0.22, 0, 0];
        rToe = Math.max(0, sw * 0.35);

        lArm = [sw * 0.34, 0, -0.02];
        lFore = [-0.18 - Math.max(0, -sw) * 0.25, 0, 0];
        rArm = [-sw * 0.34, 0, 0.02];
        rFore = [-0.18 - Math.max(0, sw) * 0.25, 0, 0];
      } else if (state.action === 'wave') {
        const waveOsc = Math.sin(t * 5.2);
        lArm = [-0.35, 0.10, -1.95];
        lFore = [-0.35, 0.15, -0.45 + waveOsc * 0.28];
        lHand = [0, 0, waveOsc * 0.22];
        headRot = [0.02, 0.08, -0.06];
        chestRot = [0, 0.04, 0.03];
      } else if (state.action === 'talk') {
        const g1 = Math.sin(t * 3.1);
        const g2 = Math.cos(t * 2.3);
        lArm = [-0.28 + g1 * 0.08, -0.15, -0.18];
        lFore = [-0.85 + g2 * 0.18, 0.22, 0];
        lHand = [0, 0.2, g1 * 0.12];

        rArm = [-0.22 - g2 * 0.07, 0.12, 0.16];
        rFore = [-0.72 + g1 * 0.16, -0.20, 0];
        rHand = [0, -0.2, -g2 * 0.10];

        headRot = [0.03 + Math.sin(t * 2.5) * 0.04, Math.sin(t * 1.3) * 0.08, Math.sin(t * 1.7) * 0.03];
        chestRot = [0.02, Math.sin(t * 1.1) * 0.03, 0];
      } else if (state.action === 'bow') {
        const bowAmt = 0.26 + Math.sin(t * 1.2) * 0.02;
        hipsRot = [0.12, -0.04, 0];
        spineRot = [bowAmt * 0.7, 0, 0];
        chestRot = [bowAmt * 0.8, 0, 0];
        neckRot = [0.10, 0, 0];
        headRot = [0.12, 0, 0];
        lArm = [0.10, 0, -0.03];
        rArm = [0.10, 0,  0.03];
      }

      hips.position.y += (hipsY - hips.position.y) * 0.14;
      lerpBoneRot(hips, ...hipsRot, 0.12);
      lerpBoneRot(spine, ...spineRot, 0.12);
      lerpBoneRot(chest, ...chestRot, 0.12);
      lerpBoneRot(neck, ...neckRot, 0.12);
      lerpBoneRot(headBone, ...headRot, 0.12);

      lerpBoneRot(boneList[B.lUpperArm], ...lArm, 0.14);
      lerpBoneRot(boneList[B.lForearm], ...lFore, 0.14);
      lerpBoneRot(boneList[B.lHand], ...lHand, 0.14);

      lerpBoneRot(boneList[B.rUpperArm], ...rArm, 0.14);
      lerpBoneRot(boneList[B.rForearm], ...rFore, 0.14);
      lerpBoneRot(boneList[B.rHand], ...rHand, 0.14);

      lerpBoneRot(boneList[B.lThigh], ...lThigh, 0.16);
      lerpBoneRot(boneList[B.lShin], ...lShin, 0.16);
      lerpBoneRot(boneList[B.lFoot], ...lFoot, 0.16);
      toePivots.left.rotation.x += (lToe - toePivots.left.rotation.x) * 0.16;

      lerpBoneRot(boneList[B.rThigh], ...rThigh, 0.16);
      lerpBoneRot(boneList[B.rShin], ...rShin, 0.16);
      lerpBoneRot(boneList[B.rFoot], ...rFoot, 0.16);
      toePivots.right.rotation.x += (rToe - toePivots.right.rotation.x) * 0.16;

      const activeLeftHand = state.action === 'wave' ? 'open' : state.leftHandPose;
      applyHandPose(handRigs.left, activeLeftHand, 0.14);
      applyHandPose(handRigs.right, state.rightHandPose, 0.14);

      let brow = 'neutral';
      let mouth = 'neutral';
      let blush = 0.18;

      if (state.action === 'talk') {
        brow = 'happy';
        mouth = lipSyncSeq[Math.floor(t * 7.5) % lipSyncSeq.length];
        blush = 0.20;
      } else if (state.action === 'wave' && state.expr === 'neutral') {
        brow = 'happy';
        mouth = 'smile';
        blush = 0.24;
      } else if (state.expr === 'happy') {
        brow = 'happy'; mouth = 'smile'; blush = 0.26;
      } else if (state.expr === 'talk_a') {
        brow = 'happy'; mouth = 'open_a';
      } else if (state.expr === 'talk_o') {
        brow = 'surprised'; mouth = 'open_o';
      } else if (state.expr === 'angry') {
        brow = 'angry'; mouth = 'sad'; blush = 0.12;
      } else if (state.expr === 'sad') {
        brow = 'sad'; mouth = 'sad'; blush = 0.14;
      } else if (state.expr === 'surprised') {
        brow = 'surprised'; mouth = 'open_o'; blush = 0.22;
      }
      if (state.expr !== 'custom') {
        faceCtrl.update(brow, mouth, blush);
      }

      let blinkAmount = 0;
      if (t >= nextBlinkTime) {
        const blinkElapsed = t - nextBlinkTime;
        const blinkDuration = 0.165;
        if (blinkElapsed < blinkDuration) {
          blinkAmount = Math.sin((blinkElapsed / blinkDuration) * Math.PI);
        } else {
          nextBlinkTime = t + 2.3 + Math.random() * 2.8;
        }
      }
      const lidBase = state.expr === 'surprised' ? -0.46 : (state.expr === 'happy' ? -0.34 : -0.39);
      const lidRotX = lidBase + blinkAmount * (0.26 - lidBase);
      eyelids.forEach((lid) => {
        lid.rotation.x = lidRotX;
      });

      if (t >= nextGazeTime) {
        gazeTargetX = (Math.random() - 0.5) * 0.08;
        gazeTargetY = (Math.random() - 0.5) * 0.030;
        nextGazeTime = t + 1.4 + Math.random() * 2.4;
      }
      gazeCurX += (gazeTargetX - gazeCurX) * 0.09;
      gazeCurY += (gazeTargetY - gazeCurY) * 0.09;
      eyeTargets.forEach((eye) => {
        eye.rotation.y = gazeCurX;
        eye.rotation.x = gazeCurY;
      });

    }

    // =====================================================
    // 13. PUBLIC API (`window.AnimeRig`) UNTUK SKRIP FILM
    // =====================================================
    const api = {
      gender: 'female',
      bones: {
        hips: boneList[B.hips],
        spine: boneList[B.spine],
        chest: boneList[B.chest],
        neck: boneList[B.neck],
        head: boneList[B.head],
        leftUpperArm: boneList[B.lUpperArm],
        leftForearm: boneList[B.lForearm],
        leftHand: boneList[B.lHand],
        rightUpperArm: boneList[B.rUpperArm],
        rightForearm: boneList[B.rForearm],
        rightHand: boneList[B.rHand],
        leftThigh: boneList[B.lThigh],
        leftShin: boneList[B.lShin],
        leftFoot: boneList[B.lFoot],
        rightThigh: boneList[B.rThigh],
        rightShin: boneList[B.rShin],
        rightFoot: boneList[B.rFoot]
      },
      setAction(actionName) { state.action = actionName; },
      setExpression(brow, mouth, blush = 0.18) {
        state.expr = 'custom';
        faceCtrl.update(brow, mouth, blush);
      },
      setHandPose(side, poseName) {
        if (side === 'left' || side === 'both') state.leftHandPose = poseName;
        if (side === 'right' || side === 'both') state.rightHandPose = poseName;
      }
    };

    // =====================================================
    // 14. RESPONSIVE RESIZE
    // =====================================================
  
    return Object.assign(api, { object: root, update });
}
export default () => buat_base(THREE_);
