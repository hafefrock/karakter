// celana 2: pants_slim
import { buatAlat } from '../_umum.js';

export default function buat(THREE) {
  const { bottomMat, createPantsOrLeggings, bottomContainer, applyPngTexture } = buatAlat(THREE);
        // 2. Celana Panjang Slim / Legging Dasar
        bottomContainer.add(createPantsOrLeggings({
          yWaist: 1.00, yEnd: 0.12, offset: 0.010, baggy: 0.0, straighten: 0.0
        }));

  return {
    object: bottomContainer,
    material: bottomMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(bottomMat, url, x, y),
    setWarna: (warna) => bottomMat.color.set(warna)
  };
}
