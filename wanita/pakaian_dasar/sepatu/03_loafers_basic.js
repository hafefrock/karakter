// sepatu 3: loafers_basic
import { buatAlat } from '../_umum.js';

export default function buat(THREE) {
  const { shoeMat, shoeInnerMat, soleMat, createShoeLastMesh, shoeContainer, applyPngTexture } = buatAlat(THREE);
  [-1, 1].forEach((side) => {
    const shoe = new THREE.Group();
    shoe.position.set(side * 0.076, 0.0, 0.002);
    shoe.rotation.y = side * 0.032;
    shoeContainer.add(shoe);
          // 3. Loafers / Slip-On Dasar
          shoe.add(createShoeLastMesh(side, shoeMat, shoeInnerMat, { openTop: true, heightAdd: 0.008, widthAdd: 0.0055 }));
          const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.044, 0.009, 22), soleMat);
          sole.scale.set(0.98, 1.0, 2.62);
          sole.position.set(side * 0.002, 0.0045, 0.055);
          shoe.add(sole);

  });

  return {
    object: shoeContainer,
    material: shoeMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(shoeMat, url, x, y),
    setWarna: (warna) => shoeMat.color.set(warna)
  };
}
