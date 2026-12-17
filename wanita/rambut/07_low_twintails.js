// Rambut 7: low_twintails
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, getScalpPoint, hairContainer, dynamicHairPivots, createAnimeHairCap, createSculptedHairLock, addStandardFrontBangs, addSideFramingLocks, update } = buatAlat(THREE);
        // 7. KUNCIR BAWAH (lembut jatuh di samping bahu)
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.0085, offsetBack: 0.010, napeLine: -0.060 }));
        addStandardFrontBangs(hairContainer, 'curtain');
        addSideFramingLocks(hairContainer, -0.135, true);

        // Lapisan belakang pendek menutupi tengkuk sebelum kuncir bawah
        [-0.55, 0, 0.55].forEach((ang) => {
          const sx = Math.sin(ang);
          const c = Math.cos(ang);
          hairContainer.add(createSculptedHairLock([
            [sx * 0.048,  0.095, -0.046 - c * 0.025],
            [sx * 0.074,  0.005, -0.082 - c * 0.044],
            [sx * 0.064, -0.075, -0.066 - c * 0.038]
          ], {
            wStart: 0.024, wMid: 0.026, tStart: 0.008, tMid: 0.010,
            segs: 18, outHint: [sx * 0.6, 0, -c]
          }));
        });

        [-1, 1].forEach((side) => {
          const [tx, ty, tz] = getScalpPoint(side * 2.22, -0.026, 0.012);
          const tiePos = new THREE.Vector3(tx, ty, tz);
          const tieMesh = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.006, 14, 24), hairBandMat);
          tieMesh.position.copy(tiePos);
          tieMesh.rotation.y = side * 0.9;
          hairContainer.add(tieMesh);

          const tailPivot = new THREE.Group();
          tailPivot.position.copy(tiePos);
          hairContainer.add(tailPivot);
          if (side === -1) dynamicHairPivots.leftTail = tailPivot;
          else dynamicHairPivots.rightTail = tailPivot;

          [
            { ox: side * 0.028, oz: 0.068, len: -0.25, w: 0.022 },
            { ox: side * 0.045, oz: 0.040, len: -0.23, w: 0.019 }
          ].forEach((sl) => {
            tailPivot.add(createSculptedHairLock([
              [0, 0.002, 0],
              [sl.ox * 0.55, -0.060, sl.oz * 0.45],
              [sl.ox * 0.95, -0.155, sl.oz * 0.95],
              [sl.ox * 0.72,  sl.len, sl.oz * 0.85]
            ], {
              wStart: 0.013, wMid: sl.w, tStart: 0.007, tMid: 0.009,
              segs: 24, outHint: [side * 0.7, 0.1, 0.7]
            }));
          });
        });


  return {
    object: root,
    update,
    setWarna(warna) {
      hairMat.color.set(warna);
      hairInnerMat.color.set(warna).multiplyScalar(0.55);
    },
    setWarnaIkat: (warna) => hairBandMat.color.set(warna)
  };
}
