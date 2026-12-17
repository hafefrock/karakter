// baju 1: tee_fitted
import { buatAlat } from '../_umum.js';
import { gambarDepan } from '../_sablon.js';

export default function buat(THREE) {
  const { topMat, createTorsoGarment, createSleevePair, topContainer, applyPngTexture } = buatAlat(THREE);
        // 1. Kaos Pas Badan Dasar
        topContainer.add(createTorsoGarment({
          yBot: 0.93, yTop: 1.352, offset: 0.011, vNeckDepth: 0.025, easeBust: 0.45, backDip: 0.005
        }));
        topContainer.add(createSleevePair({ yEnd: 1.19, offset: 0.012 }));


  return {
    object: topContainer,
    material: topMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(topMat, url, x, y),
    gambarDepan: (url, opsi) => gambarDepan(THREE, topContainer, url, opsi),
    setWarna: (warna) => topMat.color.set(warna)
  };
}
