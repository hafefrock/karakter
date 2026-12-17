// Style 7: idol_stage
export default function pakai(alat) {
  const { toonMat, innerLiningMat, createTorsoGarment, createSkirtMesh, createSleevePair, createSafetyShorts, createFootwear, createRibbonBow, outfitContainer, lapisi } = alat;
        const pinkMat = toonMat(0xf47ca0);
        const whiteMat = toonMat(0xffffff);
        const goldMat = toonMat(0xf2cb5c);

        outfitContainer.add(createTorsoGarment({
          yBot: 0.99, yTop: 1.285, offset: 0.0105, vNeckDepth: 0.035, easeBust: 0.35, backDip: 0,
          mat: pinkMat, innerMat: innerLiningMat(0xf47ca0)
        }));
        outfitContainer.add(createTorsoGarment({
          yBot: 1.265, yTop: 1.348, offset: 0.013, vNeckDepth: 0.03, backDip: 0.003, mat: whiteMat, hSegs: 10
        }));
        outfitContainer.add(createSleevePair({
          yEnd: 1.19, offset: 0.013, puff: 0.011, cuffBandMat: goldMat,
          mat: whiteMat, innerMat: innerLiningMat(0xffffff)
        }));
        const bow = createRibbonBow(0xffe17d, 1.15);
        bow.position.set(0, 1.235, 0.120);
        outfitContainer.add(bow);

        outfitContainer.add(createSafetyShorts(0xffffff));
        const rokAtas = (createSkirtMesh({
          yTop: 1.005, yBot: 0.72, offsetTop: 0.015, rxBot: 0.27, rzBot: 0.23,
          ruffles: 18, ruffleAmp: 0.015, curvePow: 0.65, minClearance: 0.017,
          mat: pinkMat, innerMat: innerLiningMat(0xf47ca0)
        }));
        const rokBawah = (createSkirtMesh({
          yTop: 0.995, yBot: 0.65, offsetTop: 0.012, rxBot: 0.30, rzBot: 0.25,
          ruffles: 22, ruffleAmp: 0.016, curvePow: 0.68, minClearance: 0.016,
          mat: whiteMat, innerMat: innerLiningMat(0xffffff)
        }));
        outfitContainer.add(createFootwear('boots_high', 0xffffff, 0xf47ca0));
        outfitContainer.add(rokBawah);
        outfitContainer.add(lapisi(rokAtas, rokBawah, 0.008));

}
