// celana 4: pants_wide
import { buatAlat } from '../_umum.js';

export default function buat(THREE) {
  const { bottomMat, createPantsOrLeggings, bottomContainer, applyPngTexture } = buatAlat(THREE);
        // 4. Celana Kulot / Wide-Leg Dasar
        bottomContainer.add(createPantsOrLeggings({
          yWaist: 1.01, yEnd: 0.10, offset: 0.013, baggy: 0.022, straighten: 1.0, flareHem: 0.018
        }));

  return {
    object: bottomContainer,
    material: bottomMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(bottomMat, url, x, y),
    setWarna: (warna) => bottomMat.color.set(warna)
  };
}
