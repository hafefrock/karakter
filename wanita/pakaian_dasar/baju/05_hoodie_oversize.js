// baju 5: hoodie_oversize
import { buatAlat } from '../_umum.js';
import { gambarDepan } from '../_sablon.js';

export default function buat(THREE) {
  const { topMat, createTorsoGarment, createSleevePair, topContainer, applyPngTexture } = buatAlat(THREE);
        // 5. Hoodie / Sweater Oversize Dasar (permukaan depan polos siap tempel PNG!)
        topContainer.add(createTorsoGarment({
          yBot: 0.83, yTop: 1.360, offset: 0.024, flareBot: 0.016, easeBust: 1.0, backDip: 0
        }));
        topContainer.add(createSleevePair({ yEnd: 0.865, offset: 0.020, dropShoulder: 0.008, cuffBand: true }));
        const hoodCurve = new THREE.Mesh(
          new THREE.TorusGeometry(0.072, 0.026, 14, 24, Math.PI * 1.15),
          topMat
        );
        hoodCurve.position.set(0, 1.348, -0.070);
        hoodCurve.rotation.x = Math.PI * 0.42;
        hoodCurve.rotation.z = -Math.PI * 0.075;
        topContainer.add(hoodCurve);

  return {
    object: topContainer,
    material: topMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(topMat, url, x, y),
    gambarDepan: (url, opsi) => gambarDepan(THREE, topContainer, url, opsi),
    setWarna: (warna) => topMat.color.set(warna)
  };
}
