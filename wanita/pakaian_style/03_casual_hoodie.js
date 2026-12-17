// Style 3: casual_hoodie
export default function pakai(alat) {
  const { THREE, denimTex, toonMat, innerLiningMat, createTorsoGarment, createSleevePair, createPantsOrLeggings, createSafetyShorts, createSocksPair, createFootwear, outfitContainer } = alat;
        const hoodMat = toonMat(0xb8a2e3);
        const cordMat = toonMat(0xffffff);
        outfitContainer.add(createTorsoGarment({
          yBot: 0.86, yTop: 1.355, offset: 0.019, flareBot: 0.010, easeBust: 0.98, backDip: 0,
          mat: hoodMat, innerMat: innerLiningMat(0xb8a2e3)
        }));
        outfitContainer.add(createSleevePair({
          yEnd: 0.875, offset: 0.015, cuffBandMat: toonMat(0x9a82c9),
          mat: hoodMat, innerMat: innerLiningMat(0xb8a2e3)
        }));
        const hoodCurve = new THREE.Mesh(
          new THREE.TorusGeometry(0.070, 0.026, 14, 24, Math.PI * 1.15),
          hoodMat
        );
        hoodCurve.position.set(0, 1.345, -0.068);
        hoodCurve.rotation.x = Math.PI * 0.42;
        hoodCurve.rotation.z = -Math.PI * 0.075;
        outfitContainer.add(hoodCurve);

        const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.090, 0.018), toonMat(0xa58ed4));
        pocket.position.set(0, 0.955, 0.114);
        outfitContainer.add(pocket);
        [-0.022, 0.022].forEach((cx) => {
          const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.0032, 0.0032, 0.11, 8), cordMat);
          cord.position.set(cx, 1.26, 0.118);
          cord.rotation.x = -0.15;
          outfitContainer.add(cord);
        });

        outfitContainer.add(createPantsOrLeggings({
          yWaist: 0.94, yEnd: 0.68, offset: 0.011, baggy: 0.006,
          mat: toonMat(0xffffff, { map: denimTex }), innerMat: innerLiningMat(0x2a4060)
        }));
        outfitContainer.add(createSocksPair(0.16, toonMat(0xffffff)));
        outfitContainer.add(createFootwear('sneakers', 0xf27996, 0xffffff));
        outfitContainer.add(createSafetyShorts(0x2a4060));

}
