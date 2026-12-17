// Style 4: streetwear_bomber
export default function pakai(alat) {
  const { toonMat, innerLiningMat, createTorsoGarment, createSleevePair, createPantsOrLeggings, createFootwear, outfitContainer } = alat;
        const jacketMat = toonMat(0x262934);
        const sleeveMat = toonMat(0xe8e4dc);
        const innerCropMat = toonMat(0xf5f5f5);
        const cargoMat = toonMat(0x556248);

        outfitContainer.add(createTorsoGarment({
          yBot: 1.04, yTop: 1.345, offset: 0.010, easeBust: 0.4, mat: innerCropMat
        }));
        outfitContainer.add(createTorsoGarment({
          yBot: 0.95, yTop: 1.350, offset: 0.019, flareBot: 0.006, easeBust: 0.98, openGap: 0.06, backDip: 0.003,
          mat: jacketMat, innerMat: innerLiningMat(0x262934)
        }));
        outfitContainer.add(createSleevePair({
          yEnd: 0.875, offset: 0.016, cuffBandMat: jacketMat,
          mat: sleeveMat, innerMat: innerLiningMat(0xe8e4dc)
        }));
        outfitContainer.add(createTorsoGarment({
          yBot: 1.342, yTop: 1.372, offset: 0.014, openGap: 0.05, backDip: 0, mat: jacketMat, hSegs: 4
        }));

        outfitContainer.add(createPantsOrLeggings({
          yWaist: 1.01, yEnd: 0.125, offset: 0.011, baggy: 0.024,
          hasBelt: true, beltMat: toonMat(0x1b1c22), hasPocket: true,
          mat: cargoMat, innerMat: innerLiningMat(0x3a4430)
        }));
        outfitContainer.add(createFootwear('boots_ankle', 0x222228, 0x383842));

}
