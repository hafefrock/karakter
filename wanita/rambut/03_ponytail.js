// Rambut 3: ponytail
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, getScalpPoint, hairContainer, dynamicHairPivots, createAnimeHairCap, createSculptedHairLock, addStandardFrontBangs, addSideFramingLocks, update } = buatAlat(THREE);
        // 3. KUNCIR KUDA TINGGI
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.0075, offsetBack: 0.0085, napeLine: -0.062 }));
        addStandardFrontBangs(hairContainer, 'swept');
        addSideFramingLocks(hairContainer, -0.135, true);

        const [tx, ty, tz] = getScalpPoint(Math.PI, 0.060, 0.012);
        const tiePos = new THREE.Vector3(tx, ty, tz);
        const tieMesh = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.007, 14, 28), hairBandMat);
        tieMesh.position.copy(tiePos);
        tieMesh.rotation.x = 0.65;
        hairContainer.add(tieMesh);

        const ponyPivot = new THREE.Group();
        ponyPivot.position.copy(tiePos);
        hairContainer.add(ponyPivot);
        dynamicHairPivots.ponytail = ponyPivot;

        const tailSpecs = [
          { dx:  0.000, dz: -0.065, len: -0.34, w: 0.027, t: 0.012 },
          { dx: -0.032, dz: -0.048, len: -0.31, w: 0.023, t: 0.010 },
          { dx:  0.032, dz: -0.048, len: -0.31, w: 0.023, t: 0.010 },
          { dx: -0.048, dz: -0.034, len: -0.26, w: 0.020, t: 0.009 },
          { dx:  0.048, dz: -0.034, len: -0.26, w: 0.020, t: 0.009 },
          { dx:  0.000, dz: -0.088, len: -0.28, w: 0.022, t: 0.010 }
        ];
        tailSpecs.forEach((s) => {
          ponyPivot.add(createSculptedHairLock([
            [s.dx * 0.12,  0.004,  0.000],
            [s.dx * 0.90,  0.022,  s.dz * 0.85],
            [s.dx * 1.30, -0.130,  s.dz * 1.05],
            [s.dx * 1.02,  s.len,  s.dz * 0.72]
          ], {
            wStart: 0.013, wMid: s.w, tStart: 0.008, tMid: s.t,
            segs: 26, outHint: [s.dx * 4, 0.2, -1]
          }));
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
