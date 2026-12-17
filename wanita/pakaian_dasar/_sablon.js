// Sablon: gambar hanya di bagian depan baju
export function geoDepan(THREE, badan, lebar, tinggi, posisi) {
  badan.updateMatrixWorld(true);
  const kotak = new THREE.Box3().setFromObject(badan);
  const w = 0.30 * lebar, h = tinggi;
  const tengah = kotak.min.y + (kotak.max.y - kotak.min.y) * posisi;
  const meshes = [], sisi = [];
  badan.traverse((o) => { if (o.isMesh) { meshes.push(o); sisi.push(o.material.side); o.material.side = THREE.DoubleSide; } });
  const ray = new THREE.Raycaster(), arah = new THREE.Vector3(0, 0, -1), asal = new THREE.Vector3();
  const N = 48, pos = [], uv = [], idx = [], ada = [];
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const x = (i / N - 0.5) * w, y = tengah + (j / N - 0.5) * h;
    ray.set(asal.set(x, y, 1), arah);
    const kena = ray.intersectObjects(meshes, false)[0];
    const ok = !!kena && kena.point.z > 0;
    ada.push(ok);
    pos.push(x, y, ok ? kena.point.z + 0.003 : 0);
    uv.push(i / N, j / N);
  }
  meshes.forEach((m, i) => { m.material.side = sisi[i]; });
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1;
    if (ada[a] && ada[b] && ada[c]) idx.push(a, b, c);
    if (ada[b] && ada[d] && ada[c]) idx.push(b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function gambarDepan(THREE, wadah, url, { lebar = 0.75, posisi = 0.55 } = {}) {
  const lama = wadah.getObjectByName('sablon');
  if (lama) wadah.remove(lama);
  if (!url || !wadah.children.length) return;
  const badan = wadah.children[0];
  const sablon = new THREE.Group();
  sablon.name = 'sablon';
  wadah.add(sablon);
  new THREE.TextureLoader().load(url, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    const tinggi = 0.30 * lebar * tex.image.height / tex.image.width;
    const mat = new THREE.MeshToonMaterial({ map: tex, transparent: true, alphaTest: 0.02 });
    sablon.add(new THREE.Mesh(geoDepan(THREE, badan, lebar, tinggi, posisi), mat));
  });
}
