// Rambut 5: wavy_halfup
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, getScalpPoint, hairContainer, dynamicHairPivots, createAnimeHairCap, createSculptedHairLock, addStandardFrontBangs, addSideFramingLocks, addBackCurtain, update } = buatAlat(THREE);
        // 5. GELOMBANG SETENGAH IKAT
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.009, offsetBack: 0.011 }));
        addStandardFrontBangs(hairContainer, 'curtain');
        addSideFramingLocks(hairContainer, -0.150, true);

        const [cx, cy, cz] = getScalpPoint(Math.PI, 0.025, 0.014);
        const clipMesh = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.013, 0.012), hairBandMat);
        clipMesh.position.set(cx, cy, cz);
        hairContainer.add(clipMesh);

        addBackCurtain(hairContainer, -0.38, true);

        [-1, 1].forEach((side) => {
          const shPivot = new THREE.Group();
          shPivot.position.set(side * 0.082, 0.04, 0.005);
          hairContainer.add(shPivot);
          if (side === -1) dynamicHairPivots.leftShoulderLock = shPivot;
          else dynamicHairPivots.rightShoulderLock = shPivot;

          shPivot.add(createSculptedHairLock([
            [0, 0.03, 0.00],
            [side * 0.016, -0.06, 0.038],
            [side * 0.022, -0.17, 0.062],
            [side * 0.014, -0.28, 0.055]
          ], {
            wStart: 0.015, wMid: 0.020, tStart: 0.006, tMid: 0.0082,
            segs: 24, outHint: [side * 0.6, 0.1, 0.8]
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
