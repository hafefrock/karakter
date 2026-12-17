// baju 4: longsleeve_basic
import { buatAlat } from '../_umum.js';
import { gambarDepan } from '../_sablon.js';

export default function buat(THREE) {
  const { topMat, createTorsoGarment, createSleevePair, topContainer, applyPngTexture } = buatAlat(THREE);
        // 4. Kaos Lengan Panjang Dasar
        topContainer.add(createTorsoGarment({
          yBot: 0.93, yTop: 1.355, offset: 0.0115, vNeckDepth: 0.022, easeBust: 0.50, backDip: 0.004
        }));
        topContainer.add(createSleevePair({ yEnd: 0.870, offset: 0.013, cuffBand: true }));


  return {
    object: topContainer,
    material: topMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(topMat, url, x, y),
    gambarDepan: (url, opsi) => gambarDepan(THREE, topContainer, url, opsi),
    setWarna: (warna) => topMat.color.set(warna)
  };
}
