// Rambut 9: single_bun
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, getScalpPoint, hairContainer, createAnimeHairCap, addStandardFrontBangs, addSideFramingLocks, update } = buatAlat(THREE);
        // 9. CEPOL TUNGGAL TINGGI
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.0075, offsetBack: 0.0085, napeLine: -0.060 }));
        addStandardFrontBangs(hairContainer, 'swept');
        addSideFramingLocks(hairContainer, -0.145, true);

        const [bx, by, bz] = getScalpPoint(Math.PI, 0.078, 0.028);
        const bunPos = new THREE.Vector3(bx, by, bz);

        const bunCore = new THREE.Mesh(new THREE.SphereGeometry(0.044, 24, 20), hairMat);
        bunCore.position.copy(bunPos);
        bunCore.scale.set(1.02, 0.90, 0.96);
        hairContainer.add(bunCore);

        const wrapCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(bunPos.x - 0.034, bunPos.y - 0.018, bunPos.z + 0.016),
          new THREE.Vector3(bunPos.x,         bunPos.y + 0.028, bunPos.z + 0.026),
          new THREE.Vector3(bunPos.x + 0.036, bunPos.y - 0.004, bunPos.z - 0.014),
          new THREE.Vector3(bunPos.x,         bunPos.y - 0.026, bunPos.z - 0.032)
        ]);
        hairContainer.add(new THREE.Mesh(new THREE.TubeGeometry(wrapCurve, 24, 0.013, 10, false), hairMat));

        const [rx, ry, rz] = getScalpPoint(Math.PI, 0.078, 0.010);
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.006, 12, 24), hairBandMat);
        band.position.set(rx, ry, rz);
        band.rotation.x = 0.68;
        hairContainer.add(band);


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
