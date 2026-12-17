// baju 3: tank_top
import { buatAlat } from '../_umum.js';
import { gambarDepan } from '../_sablon.js';

export default function buat(THREE) {
  const { topMat, evalTorsoGarmentPoint, createTorsoGarment, topContainer, applyPngTexture } = buatAlat(THREE);
        // 3. Tank Top Dasar (tanpa lengan + tali bahu kontur)
        topContainer.add(createTorsoGarment({
          yBot: 0.93, yTop: 1.290, offset: 0.0105, vNeckDepth: 0.045, strapTop: true, easeBust: 0.38, backDip: 0
        }));
        [-1, 1].forEach((side) => {
          const strapPts = [];
          for (let k = 0; k <= 12; k++) {
            const f = k / 12;
            const ang = (Math.PI * 0.5 - side * 0.65) + f * (-side * (Math.PI - 1.3));
            const y = 1.268 + Math.sin(f * Math.PI) * 0.082;
            const [sx, sy, sz] = evalTorsoGarmentPoint(y, ang, 0.014, 0.4, false);
            strapPts.push(new THREE.Vector3(sx, sy, sz));
          }
          const strapCurve = new THREE.CatmullRomCurve3(strapPts);
          const strapMesh = new THREE.Mesh(new THREE.TubeGeometry(strapCurve, 20, 0.011, 10, false), topMat);
          strapMesh.scale.set(1.0, 1.0, 0.72);
          topContainer.add(strapMesh);
        });


  return {
    object: topContainer,
    material: topMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(topMat, url, x, y),
    gambarDepan: (url, opsi) => gambarDepan(THREE, topContainer, url, opsi),
    setWarna: (warna) => topMat.color.set(warna)
  };
}
