// Rambut 10: hime_princess
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, hairContainer, createAnimeHairCap, createSculptedHairLock, addStandardFrontBangs, addBackCurtain, update } = buatAlat(THREE);
        // 10. HIME PUTRI (potongan pipi rata tegas + poni rata + rambut belakang sangat panjang)
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.009, offsetBack: 0.011 }));
        addStandardFrontBangs(hairContainer, 'hime');
        addBackCurtain(hairContainer, -0.52, false);

        // Potongan samping khas Hime Cut (lebar, lurus, ujung rata di garis dagu)
        [-1, 1].forEach((side) => {
          hairContainer.add(createSculptedHairLock([
            [side * 0.068,  0.084, 0.034],
            [side * 0.092,  0.018, 0.044],
            [side * 0.093, -0.048, 0.046],
            [side * 0.088, -0.108, 0.046]
          ], {
            wStart: 0.016, wMid: 0.022, wEnd: 0.018,
            tStart: 0.006, tMid: 0.008, tEnd: 0.005,
            capEnd: true, segs: 20, outHint: [side, 0, 0.45]
          }));

          hairContainer.add(createSculptedHairLock([
            [side * 0.078,  0.058, -0.014],
            [side * 0.096, -0.008, -0.032],
            [side * 0.093, -0.078, -0.038],
            [side * 0.084, -0.135, -0.028]
          ], {
            wStart: 0.015, wMid: 0.018, wEnd: 0.013,
            tStart: 0.005, tMid: 0.007, tEnd: 0.004,
            capEnd: true, segs: 18, outHint: [side, 0, -0.35]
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
