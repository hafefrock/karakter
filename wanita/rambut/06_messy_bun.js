// Rambut 6: messy_bun
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, getScalpPoint, hairContainer, createAnimeHairCap, createSculptedHairLock, addStandardFrontBangs, addSideFramingLocks, update } = buatAlat(THREE);
        // 6. CEPOL GANDA
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.008, offsetBack: 0.0095, napeLine: -0.060 }));
        addStandardFrontBangs(hairContainer, 'full');
        addSideFramingLocks(hairContainer, -0.155, true);

        [-1, 1].forEach((side) => {
          const [bx, by, bz] = getScalpPoint(side * 1.85, 0.090, 0.026);
          const bunPos = new THREE.Vector3(bx, by, bz);

          const bunCore = new THREE.Mesh(new THREE.SphereGeometry(0.035, 22, 18), hairMat);
          bunCore.position.copy(bunPos);
          bunCore.scale.set(0.95, 0.88, 0.95);
          hairContainer.add(bunCore);

          const wrapCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(bunPos.x - side * 0.026, bunPos.y - 0.016, bunPos.z + 0.016),
            new THREE.Vector3(bunPos.x,                bunPos.y + 0.022, bunPos.z + 0.026),
            new THREE.Vector3(bunPos.x + side * 0.028, bunPos.y - 0.002, bunPos.z - 0.010),
            new THREE.Vector3(bunPos.x,                bunPos.y - 0.020, bunPos.z - 0.026)
          ]);
          hairContainer.add(new THREE.Mesh(new THREE.TubeGeometry(wrapCurve, 22, 0.011, 10, false), hairMat));

          const [rx, ry, rz] = getScalpPoint(side * 1.85, 0.090, 0.010);
          const band = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.0052, 12, 24), hairBandMat);
          band.position.set(rx, ry, rz);
          band.rotation.x = Math.PI * 0.42;
          band.rotation.y = -side * 0.55;
          hairContainer.add(band);

          hairContainer.add(createSculptedHairLock([
            [side * 0.035, -0.020, -0.108],
            [side * 0.042, -0.072, -0.096],
            [side * 0.038, -0.120, -0.076]
          ], {
            wStart: 0.010, wMid: 0.012, tStart: 0.004, tMid: 0.005,
            segs: 14, outHint: [side * 0.3, 0, -1]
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
