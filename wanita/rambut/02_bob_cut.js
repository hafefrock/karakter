// Rambut 2: bob_cut
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, hairContainer, createAnimeHairCap, createSculptedHairLock, addStandardFrontBangs, addSideFramingLocks, update } = buatAlat(THREE);
        // 2. BOB PENDEK MODERN (tanpa jambul di atas)
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.009, offsetBack: 0.012 }));
        addStandardFrontBangs(hairContainer, 'swept');
        addSideFramingLocks(hairContainer, -0.125, true);

        const angles = [-0.92, -0.62, -0.32, 0.0, 0.32, 0.62, 0.92];
        angles.forEach((ang) => {
          const sx = Math.sin(ang);
          const c = Math.cos(ang);
          hairContainer.add(createSculptedHairLock([
            [sx * 0.056,  0.100, -0.045 - c * 0.025],
            [sx * 0.092,  0.015, -0.085 - c * 0.045],
            [sx * 0.094, -0.072, -0.080 - c * 0.045],
            [sx * 0.072, -0.128, -0.052 - c * 0.036]
          ], {
            wStart: 0.024, wMid: 0.028, tStart: 0.008, tMid: 0.011,
            segs: 22, outHint: [sx * 0.7, 0, -c]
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
