// celana 3: pants_straight
import { buatAlat } from '../_umum.js';

export default function buat(THREE) {
  const { bottomMat, createPantsOrLeggings, bottomContainer, applyPngTexture } = buatAlat(THREE);
        // 3. Celana Panjang Lurus Dasar (Jeans / Chino)
        bottomContainer.add(createPantsOrLeggings({
          yWaist: 1.00, yEnd: 0.11, offset: 0.012, baggy: 0.012, straighten: 0.85
        }));

  return {
    object: bottomContainer,
    material: bottomMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(bottomMat, url, x, y),
    setWarna: (warna) => bottomMat.color.set(warna)
  };
}
