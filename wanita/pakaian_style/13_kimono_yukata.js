// Style 13: kimono_yukata
export default function pakai(alat) {
  const { THREE, yukataTex, toonMat, innerLiningMat, evalTorsoGarmentPoint, createTorsoGarment, createSkirtMesh, createSleevePair, createSafetyShorts, createFootwear, createRibbonBow, outfitContainer } = alat;
        const kimonoMat = toonMat(0xffffff, { map: yukataTex });
        const eriMat = toonMat(0xfaf4f6);
        const obiMat = toonMat(0xd94b6b);

        outfitContainer.add(createTorsoGarment({
          yBot: 0.96, yTop: 1.358, offset: 0.014, vNeckDepth: 0.085, easeBust: 0.90, backDip: 0,
          mat: kimonoMat, innerMat: innerLiningMat(0x1a2240)
        }));
        [-1, 1].forEach((side) => {
          const [p1x, p1y, p1z] = evalTorsoGarmentPoint(1.355, side * 0.95, 0.016, 0.85, false);
          const [p2x, p2y, p2z] = evalTorsoGarmentPoint(1.285, side * 1.25, 0.016, 0.85, false);
          const [p3x, p3y, p3z] = evalTorsoGarmentPoint(1.135, -side * 0.1 + Math.PI * 0.5, 0.016, 0.85, false);
          const eri = new THREE.CatmullRomCurve3([
            new THREE.Vector3(p1x, p1y, p1z),
            new THREE.Vector3(p2x, p2y, p2z),
            new THREE.Vector3(p3x, p3y, p3z)
          ]);
          const eriMesh = new THREE.Mesh(new THREE.TubeGeometry(eri, 16, 0.011, 8, false), eriMat);
          eriMesh.scale.set(1.1, 1.0, 0.4);
          outfitContainer.add(eriMesh);
        });

        outfitContainer.add(createSleevePair({
          yEnd: 1.00, offset: 0.015, flareEnd: 0.024, kimonoHang: 0.22,
          mat: kimonoMat, innerMat: innerLiningMat(0xe86c8a)
        }));

        outfitContainer.add(createTorsoGarment({
          yBot: 0.94, yTop: 1.115, offset: 0.021, easeBust: 0, backDip: 0,
          mat: obiMat, innerMat: innerLiningMat(0xb0304e), hSegs: 10
        }));
        const obiBow = createRibbonBow(0xe66582, 1.75);
        obiBow.position.set(0, 1.045, -0.114);
        obiBow.rotation.y = Math.PI;
        outfitContainer.add(obiBow);

        outfitContainer.add(createSafetyShorts(0xfaf4f6));
        outfitContainer.add(createSkirtMesh({
          yTop: 0.98, yBot: 0.135, offsetTop: 0.015, rxBot: 0.20, rzBot: 0.165,
          curvePow: 0.55, wrapSlit: true, minClearance: 0.016,
          mat: kimonoMat, innerMat: innerLiningMat(0x1a2240)
        }));
        outfitContainer.add(createFootwear('geta', 0x9c6d44, 0xd94b6b));

}
