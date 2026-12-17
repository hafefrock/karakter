// baju 2: tee_oversize
import { buatAlat } from '../_umum.js';
import { gambarDepan } from '../_sablon.js';

export default function buat(THREE) {
  const { topMat, createTorsoGarment, createSleevePair, topContainer, applyPngTexture } = buatAlat(THREE);
        // 2. Kaos Oversize Dasar (longgar, bahu turun, lengan sampai siku)
        topContainer.add(createTorsoGarment({
          yBot: 0.80, yTop: 1.358, offset: 0.022, flareBot: 0.020, easeBust: 1.0, vNeckDepth: 0.018, backDip: 0.003
        }));
        topContainer.add(createSleevePair({ yEnd: 1.09, offset: 0.022, dropShoulder: 0.012 }));


  return {
    object: topContainer,
    material: topMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(topMat, url, x, y),
    gambarDepan: (url, opsi) => gambarDepan(THREE, topContainer, url, opsi),
    setWarna: (warna) => topMat.color.set(warna)
  };
}
