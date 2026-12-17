// sepatu 4: boots_basic
import { buatAlat } from '../_umum.js';

export default function buat(THREE) {
  const { shoeMat, shoeInnerMat, soleMat, createShoeLastMesh, shoeContainer, buildBootShaft, applyPngTexture } = buatAlat(THREE);
  [-1, 1].forEach((side) => {
    const shoe = new THREE.Group();
    shoe.position.set(side * 0.076, 0.0, 0.002);
    shoe.rotation.y = side * 0.032;
    shoeContainer.add(shoe);
          // 4. Boots Dasar
          shoe.add(createShoeLastMesh(side, shoeMat, shoeInnerMat, { openTop: false, heightAdd: 0.009, widthAdd: 0.0055 }));
          const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.044, 0.012, 22), soleMat);
          sole.scale.set(0.98, 1.0, 2.62);
          sole.position.set(side * 0.002, 0.006, 0.055);
          shoe.add(sole);
          const heel = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.022, 0.036), soleMat);
          heel.position.set(0, 0.011, -0.024);
          shoe.add(heel);
          shoe.add(buildBootShaft(side, 0.225, shoeMat, shoeInnerMat));

  });

  return {
    object: shoeContainer,
    material: shoeMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(shoeMat, url, x, y),
    setWarna: (warna) => shoeMat.color.set(warna)
  };
}
