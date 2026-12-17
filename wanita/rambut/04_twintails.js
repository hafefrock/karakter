// Rambut 4: twintails
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, getScalpPoint, hairContainer, dynamicHairPivots, createAnimeHairCap, createSculptedHairLock, addStandardFrontBangs, addSideFramingLocks, update } = buatAlat(THREE);
        // 4. KUNCIR DUA (tanpa jambul di atas)
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.008, offsetBack: 0.009 }));
        addStandardFrontBangs(hairContainer, 'full');
        addSideFramingLocks(hairContainer, -0.145, true);

        [-1, 1].forEach((side) => {
          const [tx, ty, tz] = getScalpPoint(side * 2.10, 0.046, 0.010);
          const tiePos = new THREE.Vector3(tx, ty, tz);
          const tieMesh = new THREE.Mesh(new THREE.TorusGeometry(0.015, 0.0062, 14, 24), hairBandMat);
          tieMesh.position.copy(tiePos);
          tieMesh.rotation.y = side * 1.05;
          tieMesh.rotation.x = 0.25;
          hairContainer.add(tieMesh);

          const tailPivot = new THREE.Group();
          tailPivot.position.copy(tiePos);
          hairContainer.add(tailPivot);
          if (side === -1) dynamicHairPivots.leftTail = tailPivot;
          else dynamicHairPivots.rightTail = tailPivot;

          const subLocks = [
            { ox: side * 0.074, oz: -0.032, len: -0.36, w: 0.025 },
            { ox: side * 0.096, oz: -0.014, len: -0.33, w: 0.021 },
            { ox: side * 0.056, oz: -0.056, len: -0.34, w: 0.021 }
          ];
          subLocks.forEach((sl) => {
            tailPivot.add(createSculptedHairLock([
              [0, 0.004, 0],
              [sl.ox * 0.72,  0.012, sl.oz * 0.7],
              [sl.ox * 1.12, -0.145, sl.oz * 0.9],
              [sl.ox * 0.95,  sl.len, sl.oz * 0.5]
            ], {
              wStart: 0.013, wMid: sl.w, tStart: 0.007, tMid: 0.010,
              segs: 26, outHint: [side, 0.15, -0.45]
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
