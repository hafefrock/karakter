// Style 5: office_ol
export default function pakai(alat) {
  const { toonMat, innerLiningMat, createTorsoGarment, createSkirtMesh, createSleevePair, createSafetyShorts, createFootwear, outfitContainer } = alat;
        const blouseMat = toonMat(0xfaf4f0);
        const skirtMat = toonMat(0x323645);
        outfitContainer.add(createTorsoGarment({
          yBot: 0.98, yTop: 1.352, offset: 0.0105, vNeckDepth: 0.055, easeBust: 0.50, backDip: 0.004,
          mat: blouseMat, innerMat: innerLiningMat(0xfaf4f0)
        }));
        outfitContainer.add(createSleevePair({
          yEnd: 1.04, offset: 0.012, puff: 0.004,
          mat: blouseMat, innerMat: innerLiningMat(0xfaf4f0)
        }));
        outfitContainer.add(createSafetyShorts(0x282b38));
        outfitContainer.add(createSkirtMesh({
          yTop: 1.02, yBot: 0.52, offsetTop: 0.013, rxBot: 0.168, rzBot: 0.135,
          curvePow: 0.55, minClearance: 0.016,
          mat: skirtMat, innerMat: innerLiningMat(0x323645)
        }));
        outfitContainer.add(createTorsoGarment({
          yBot: 0.99, yTop: 1.022, offset: 0.015, backDip: 0, mat: toonMat(0x4f2b1f), hSegs: 4
        }));
        outfitContainer.add(createFootwear('pumps', 0x22222a, 0x4f2b1f));

}
