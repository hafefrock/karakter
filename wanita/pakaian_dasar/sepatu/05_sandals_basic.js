// sepatu 5: sandals_basic
import { buatAlat } from '../_umum.js';

export default function buat(THREE) {
  const { shoeMat, soleMat, shoeContainer, applyPngTexture } = buatAlat(THREE);
  [-1, 1].forEach((side) => {
    const shoe = new THREE.Group();
    shoe.position.set(side * 0.076, 0.0, 0.002);
    shoe.rotation.y = side * 0.032;
    shoeContainer.add(shoe);
          // 5. Sandal Dasar
          const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.044, 0.008, 22), soleMat);
          sole.scale.set(0.95, 1, 2.58);
          sole.position.set(0, 0.004, 0.055);
          shoe.add(sole);

          const frontStrap = new THREE.Mesh(new THREE.TorusGeometry(0.040, 0.006, 8, 20, Math.PI), shoeMat);
          frontStrap.position.set(0, 0.012, 0.102);
          shoe.add(frontStrap);

          const ankleStrap = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.005, 8, 22), shoeMat);
          ankleStrap.position.set(0, 0.082, -0.003);
          ankleStrap.rotation.x = Math.PI / 2;
          shoe.add(ankleStrap);
  });

  return {
    object: shoeContainer,
    material: shoeMat,
    pasangTekstur: (url, x = 1, y = 1) => applyPngTexture(shoeMat, url, x, y),
    setWarna: (warna) => shoeMat.color.set(warna)
  };
}
