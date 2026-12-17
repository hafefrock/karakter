// celana 1: shorts_basic
import { buatAlat } from '../_umum.js';

export default function buat(THREE) {
  const { bottomMat, createPantsOrLeggings, bottomContainer, applyPngTexture } = buatAlat(THREE);
        // 1. Celana Pendek Dasar
        bottomContainer.add(createPantsOrLeggings({
          yWaist: 0.98, yEnd: 0.67, offset: 0.011, baggy: 0.008
        }));

  return {
    object: bottomContainer,
    material: bottomMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(bottomMat, url, x, y),
    setWarna: (warna) => bottomMat.color.set(warna)
  };
}
