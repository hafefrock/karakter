// Style 11: denim_dress
export default function pakai(alat) {
  const { denimTex, toonMat, innerLiningMat, createTorsoGarment, createSkirtMesh, createSleevePair, createSafetyShorts, createFootwear, addLapels, outfitContainer } = alat;
        const dressMat = toonMat(0xfbf8f4);
        const denimMat = toonMat(0xffffff, { map: denimTex });

        outfitContainer.add(createTorsoGarment({
          yBot: 0.98, yTop: 1.29, offset: 0.010, easeBust: 0.45, backDip: 0, mat: dressMat
        }));
        outfitContainer.add(createSafetyShorts(0xfaf5ef));
        outfitContainer.add(createSkirtMesh({
          yTop: 1.00, yBot: 0.56, offsetTop: 0.012, rxBot: 0.27, rzBot: 0.22,
          ruffles: 10, ruffleAmp: 0.007, minClearance: 0.016,
          mat: dressMat, innerMat: innerLiningMat(0xfbf8f4)
        }));

        outfitContainer.add(createTorsoGarment({
          yBot: 1.02, yTop: 1.352, offset: 0.017, easeBust: 0.95, openGap: 0.065, backDip: 0.003,
          mat: denimMat, innerMat: innerLiningMat(0x263b5c)
        }));
        addLapels(outfitContainer, 1.18, 1.348, 0x3b5c8a, 0.018);
        outfitContainer.add(createSleevePair({
          yEnd: 0.89, offset: 0.015, cuffBandMat: denimMat,
          mat: denimMat, innerMat: innerLiningMat(0x263b5c)
        }));
        outfitContainer.add(createFootwear('sneakers', 0xfafafa, 0x3b5c8a));

}
