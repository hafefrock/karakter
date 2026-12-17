// Rambut 8: side_ponytail
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, getScalpPoint, hairContainer, dynamicHairPivots, createAnimeHairCap, createSculptedHairLock, addStandardFrontBangs, addSideFramingLocks, update } = buatAlat(THREE);
        // 8. KUNCIR SAMPING (asimetris anggun di sebelah kiri karakter)
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.008, offsetBack: 0.009, napeLine: -0.060 }));
        addStandardFrontBangs(hairContainer, 'swept');
        addSideFramingLocks(hairContainer, -0.140, true);

        const [tx, ty, tz] = getScalpPoint(-2.08, 0.018, 0.012);
        const tiePos = new THREE.Vector3(tx, ty, tz);
        const tieMesh = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.0068, 14, 24), hairBandMat);
        tieMesh.position.copy(tiePos);
        tieMesh.rotation.y = -0.95;
        tieMesh.rotation.x = 0.30;
        hairContainer.add(tieMesh);

        const sidePivot = new THREE.Group();
        sidePivot.position.copy(tiePos);
        hairContainer.add(sidePivot);
        dynamicHairPivots.ponytail = sidePivot;

        [
          { ox: -0.045, oz:  0.078, len: -0.34, w: 0.026 },
          { ox: -0.068, oz:  0.042, len: -0.31, w: 0.023 },
          { ox: -0.028, oz:  0.032, len: -0.29, w: 0.021 }
        ].forEach((sl) => {
          sidePivot.add(createSculptedHairLock([
            [0, 0.004, 0],
            [sl.ox * 0.75, -0.040, sl.oz * 0.25],
            [sl.ox * 1.05, -0.185, sl.oz * 0.90],
            [sl.ox * 0.78,  sl.len, sl.oz * 0.78]
          ], {
            wStart: 0.014, wMid: sl.w, tStart: 0.008, tMid: 0.011,
            segs: 26, outHint: [-0.8, 0.15, 0.5]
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
