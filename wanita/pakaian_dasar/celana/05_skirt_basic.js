// celana 5: skirt_basic
import { buatAlat } from '../_umum.js';

export default function buat(THREE) {
  const { bottomMat, bottomInnerMat, spatsMat, createPantsOrLeggings, createSkirtMesh, bottomContainer, applyPngTexture } = buatAlat(THREE);
        // 5. Rok Mini Polos Dasar + Spats Dalam (siap tempel motif PNG!)
        bottomContainer.add(createPantsOrLeggings({
          yWaist: 0.91, yEnd: 0.725, offset: 0.009, mat: spatsMat, innerMat: bottomInnerMat
        }));
        bottomContainer.add(createSkirtMesh({
          yTop: 1.01, yBot: 0.63, offsetTop: 0.013, rxBot: 0.245, rzBot: 0.195, minClearance: 0.016
        }));

  return {
    object: bottomContainer,
    material: bottomMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(bottomMat, url, x, y),
    setWarna: (warna) => bottomMat.color.set(warna)
  };
}
