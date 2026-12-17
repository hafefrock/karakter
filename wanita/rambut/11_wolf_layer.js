// Rambut 11: wolf_layer
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, hairContainer, createAnimeHairCap, createSculptedHairLock, addStandardFrontBangs, update } = buatAlat(THREE);
        // 11. WOLF LAYER (bertingkat modern dengan ujung bawah mencuat ringan ke luar)
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.009, offsetBack: 0.011 }));
        addStandardFrontBangs(hairContainer, 'feathered');

        // Layer pipi pendek melengkung ke dalam
        [-1, 1].forEach((side) => {
          hairContainer.add(createSculptedHairLock([
            [side * 0.068,  0.082, 0.034],
            [side * 0.091,  0.015, 0.044],
            [side * 0.089, -0.050, 0.045],
            [side * 0.068, -0.105, 0.048]
          ], { wStart: 0.014, wMid: 0.017, tStart: 0.006, tMid: 0.007, outHint: [side, 0, 0.45] }));

          // Layer bahu mencuat keluar
          hairContainer.add(createSculptedHairLock([
            [side * 0.078,  0.055, -0.014],
            [side * 0.095, -0.025, -0.030],
            [side * 0.090, -0.115, -0.020],
            [side * 0.112, -0.185,  0.010]
          ], { wStart: 0.015, wMid: 0.018, tStart: 0.006, tMid: 0.007, outHint: [side, 0, 0.1] }));
        });

        // Layer belakang atas + layer tengkuk mencuat ke luar
        const angles = [-0.90, -0.58, -0.28, 0.0, 0.28, 0.58, 0.90];
        angles.forEach((ang, idx) => {
          const sx = Math.sin(ang);
          const c = Math.cos(ang);
          // Layer pendek atas
          hairContainer.add(createSculptedHairLock([
            [sx * 0.056,  0.100, -0.045 - c * 0.025],
            [sx * 0.092,  0.015, -0.085 - c * 0.045],
            [sx * 0.096, -0.085, -0.075 - c * 0.042],
            [sx * 0.104, -0.145, -0.082 - c * 0.046]
          ], {
            wStart: 0.021, wMid: 0.024, tStart: 0.008, tMid: 0.009,
            segs: 20, outHint: [sx * 0.7, 0, -c]
          }));

          // Layer bawah wolf-tail mencuat keluar
          const flickOut = (idx % 2 === 0) ? -0.032 : -0.018;
          hairContainer.add(createSculptedHairLock([
            [sx * 0.052,  0.045, -0.070 - c * 0.035],
            [sx * 0.085, -0.065, -0.080 - c * 0.042],
            [sx * 0.095, -0.165, -0.072 - c * 0.036],
            [sx * 0.118, -0.235, -0.085 - c * 0.045 + flickOut]
          ], {
            wStart: 0.019, wMid: 0.022, tStart: 0.007, tMid: 0.008,
            segs: 22, outHint: [sx * 0.7, -0.1, -c]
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
