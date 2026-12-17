// Style 12: gothic_lolita
export default function pakai(alat) {
  const { toonMat, innerLiningMat, createTorsoGarment, createSkirtMesh, createSleevePair, createSafetyShorts, createSocksPair, createFootwear, createRibbonBow, outfitContainer, lapisi } = alat;
        const darkWineMat = toonMat(0x3b1320);
        const blackMat = toonMat(0x1a1820);
        const laceWhiteMat = toonMat(0xf3eef2);

        outfitContainer.add(createTorsoGarment({
          yBot: 0.99, yTop: 1.348, offset: 0.011, easeBust: 0.45, backDip: 0.003,
          mat: blackMat, innerMat: innerLiningMat(0x1a1820)
        }));
        outfitContainer.add(createTorsoGarment({
          yBot: 1.338, yTop: 1.388, offset: 0.013, backDip: 0, mat: laceWhiteMat, hSegs: 6
        }));
        outfitContainer.add(createSleevePair({
          yEnd: 0.87, offset: 0.013, puff: 0.010, flareEnd: 0.022, cuffBandMat: laceWhiteMat,
          mat: blackMat, innerMat: innerLiningMat(0x1a1820)
        }));

        outfitContainer.add(createSafetyShorts(0xf3eef2));
        const rokAtas = (createSkirtMesh({
          yTop: 1.01, yBot: 0.56, offsetTop: 0.013, rxBot: 0.31, rzBot: 0.27,
          ruffles: 16, ruffleAmp: 0.013, curvePow: 0.58, minClearance: 0.016,
          mat: darkWineMat, innerMat: innerLiningMat(0x260b14)
        }));
        const rokBawah = (createSkirtMesh({
          yTop: 0.62, yBot: 0.51, offsetTop: 0.16, rxBot: 0.325, rzBot: 0.285,
          ruffles: 24, ruffleAmp: 0.012, curvePow: 0.9, minClearance: 0.016,
          mat: laceWhiteMat, innerMat: innerLiningMat(0xd5cfd8)
        }));
        const waistBow = createRibbonBow(0x1a1820, 1.15);
        waistBow.position.set(0, 1.005, 0.106);
        outfitContainer.add(waistBow);

        outfitContainer.add(createSocksPair(0.55, blackMat));
        outfitContainer.add(createFootwear('mary_jane', 0x1a1820, 0x3b1320));
        outfitContainer.add(rokBawah);
        outfitContainer.add(lapisi(rokAtas, rokBawah, 0.008));

}
