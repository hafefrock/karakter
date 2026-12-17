// Style 10: sweater_pleated
export default function pakai(alat) {
  const { plaidNavyTex, knitTex, toonMat, innerLiningMat, createTorsoGarment, createSkirtMesh, createSleevePair, createSafetyShorts, createSocksPair, createFootwear, outfitContainer } = alat;
        const sweaterMat = toonMat(0xffffff, { map: knitTex });
        const skirtMat = toonMat(0xffffff, { map: plaidNavyTex });

        outfitContainer.add(createTorsoGarment({
          yBot: 0.875, yTop: 1.370, offset: 0.018, flareBot: 0.010, easeBust: 0.95, backDip: 0,
          mat: sweaterMat, innerMat: innerLiningMat(0xbfa696)
        }));
        outfitContainer.add(createSleevePair({
          yEnd: 0.865, offset: 0.015, cuffBandMat: toonMat(0xdfcabd),
          mat: sweaterMat, innerMat: innerLiningMat(0xbfa696)
        }));
        outfitContainer.add(createSafetyShorts(0x222533));
        outfitContainer.add(createSkirtMesh({
          yTop: 0.93, yBot: 0.64, offsetTop: 0.013, rxBot: 0.25, rzBot: 0.20,
          pleats: 20, pleatDepth: 0.010, minClearance: 0.016,
          mat: skirtMat, innerMat: innerLiningMat(0x1f2840)
        }));
        outfitContainer.add(createSocksPair(0.45, toonMat(0x2a272d)));
        outfitContainer.add(createFootwear('boots_ankle', 0x6b3e2b, 0x4d2a1c));

}
