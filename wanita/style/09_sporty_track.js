// Style 9: sporty_track
export default function pakai(alat) {
  const { THREE, toonMat, innerLiningMat, createTorsoGarment, createSleevePair, createPantsOrLeggings, createSafetyShorts, createSocksPair, createFootwear, outfitContainer } = alat;
        const tealMat = toonMat(0x2b7a88);
        const whiteMat = toonMat(0xf7f8fa);
        const darkMat = toonMat(0x222630);

        outfitContainer.add(createTorsoGarment({
          yBot: 0.95, yTop: 1.365, offset: 0.013, easeBust: 0.80, backDip: 0,
          mat: tealMat, innerMat: innerLiningMat(0x2b7a88)
        }));
        const zip = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.36, 0.010), whiteMat);
        zip.position.set(0, 1.155, 0.120);
        outfitContainer.add(zip);

        outfitContainer.add(createSleevePair({
          yEnd: 0.875, offset: 0.013, cuffBandMat: whiteMat,
          mat: tealMat, innerMat: innerLiningMat(0x2b7a88)
        }));

        outfitContainer.add(createPantsOrLeggings({
          yWaist: 0.96, yEnd: 0.69, offset: 0.011, baggy: 0.010,
          mat: darkMat, innerMat: innerLiningMat(0x222630)
        }));
        outfitContainer.add(createSocksPair(0.20, whiteMat));
        outfitContainer.add(createFootwear('sneakers', 0x2b7a88, 0xffffff));
        outfitContainer.add(createSafetyShorts(0x222630));

}
