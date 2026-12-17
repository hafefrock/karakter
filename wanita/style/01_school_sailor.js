// Style 1: school_sailor
export default function pakai(alat) {
  const { toonMat, innerLiningMat, createTorsoGarment, createSkirtMesh, createSleevePair, createSafetyShorts, createSocksPair, createFootwear, createRibbonBow, createSailorCollar, outfitContainer } = alat;
        const whiteMat = toonMat(0xfaf8f6);
        const navyMat = toonMat(0x233054);
        outfitContainer.add(createTorsoGarment({
          yBot: 0.96, yTop: 1.350, offset: 0.011, vNeckDepth: 0.06, easeBust: 0.45, backDip: 0.004,
          mat: whiteMat, innerMat: innerLiningMat(0xfaf8f6)
        }));
        outfitContainer.add(createSleevePair({
          yEnd: 1.19, offset: 0.012, puff: 0.005, cuffBandMat: navyMat,
          mat: whiteMat, innerMat: innerLiningMat(0xfaf8f6)
        }));
        outfitContainer.add(createSailorCollar(0x233054, 0xfaf8f6));
        const bow = createRibbonBow(0xd63c5a, 1.05);
        bow.position.set(0, 1.242, 0.120);
        outfitContainer.add(bow);

        outfitContainer.add(createSafetyShorts(0x1f2a48));
        outfitContainer.add(createSkirtMesh({
          yTop: 1.015, yBot: 0.64, offsetTop: 0.013, rxBot: 0.255, rzBot: 0.205,
          pleats: 22, pleatDepth: 0.011, minClearance: 0.016,
          mat: navyMat, innerMat: innerLiningMat(0x233054)
        }));
        outfitContainer.add(createSocksPair(0.39, toonMat(0xfaf8f6)));
        outfitContainer.add(createFootwear('loafers', 0x5c3322, 0x3b1e14));

}
