// Style 14: trench_coat
export default function pakai(alat) {
  const { toonMat, innerLiningMat, createTorsoGarment, createSkirtMesh, createSleevePair, createPantsOrLeggings, createFootwear, addLapels, outfitContainer } = alat;
        const coatMat = toonMat(0xcfa97e);
        const beltMat = toonMat(0xb0895c);
        const innerMat = toonMat(0x282932);

        outfitContainer.add(createTorsoGarment({
          yBot: 1.00, yTop: 1.345, offset: 0.010, vNeckDepth: 0.05, easeBust: 0.45, backDip: 0.004, mat: innerMat
        }));
        outfitContainer.add(createTorsoGarment({
          yBot: 0.98, yTop: 1.355, offset: 0.019, easeBust: 0.98, openGap: 0.04, backDip: 0,
          mat: coatMat, innerMat: innerLiningMat(0xcfa97e)
        }));
        addLapels(outfitContainer, 1.16, 1.350, 0xcfa97e, 0.020);
        outfitContainer.add(createSleevePair({
          yEnd: 0.875, offset: 0.015, cuffBandMat: beltMat,
          mat: coatMat, innerMat: innerLiningMat(0xcfa97e)
        }));
        outfitContainer.add(createTorsoGarment({
          yBot: 0.99, yTop: 1.03, offset: 0.023, backDip: 0, mat: beltMat, hSegs: 4
        }));
        outfitContainer.add(createSkirtMesh({
          yTop: 1.00, yBot: 0.40, offsetTop: 0.019, rxBot: 0.255, rzBot: 0.205,
          curvePow: 0.68, wrapSlit: true, minClearance: 0.020,
          mat: coatMat, innerMat: innerLiningMat(0xcfa97e)
        }));
        outfitContainer.add(createPantsOrLeggings({
          yWaist: 0.98, yEnd: 0.12, offset: 0.010, mat: innerMat
        }));
        outfitContainer.add(createFootwear('boots_ankle', 0x3b241b, 0x261610));

}
