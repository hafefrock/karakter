// Style 15: winter_parka
export default function pakai(alat) {
  const { THREE, toonMat, innerLiningMat, createTorsoGarment, createSleevePair, createPantsOrLeggings, createFootwear, outfitContainer } = alat;
        const parkaMat = toonMat(0x8c2f39);
        const furMat = toonMat(0xf5eee6);
        const scarfMat = toonMat(0xeadfd2);
        const leggingMat = toonMat(0x23242c);

        outfitContainer.add(createTorsoGarment({
          yBot: 0.82, yTop: 1.355, offset: 0.025, flareBot: 0.014, easeBust: 1.0, backDip: 0,
          mat: parkaMat, innerMat: innerLiningMat(0x8c2f39)
        }));
        outfitContainer.add(createSleevePair({
          yEnd: 0.87, offset: 0.018, cuffBandMat: furMat,
          mat: parkaMat, innerMat: innerLiningMat(0x8c2f39)
        }));
        const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.076, 0.026, 16, 28), scarfMat);
        scarfRing.position.set(0, 1.365, 0.004);
        scarfRing.rotation.x = Math.PI * 0.48;
        outfitContainer.add(scarfRing);

        const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.19, 0.020), scarfMat);
        scarfTail.position.set(0.034, 1.248, 0.128);
        scarfTail.rotation.z = -0.08;
        scarfTail.rotation.x = -0.24;
        outfitContainer.add(scarfTail);

        outfitContainer.add(createPantsOrLeggings({
          yWaist: 0.96, yEnd: 0.36, offset: 0.010, mat: leggingMat
        }));
        outfitContainer.add(createFootwear('boots_high', 0x4e2d20, 0xf5eee6));
}
