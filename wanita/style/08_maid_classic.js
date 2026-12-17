// Style 8: maid_classic
export default function pakai(alat) {
  const { toonMat, innerLiningMat, createTorsoGarment, createSkirtMesh, createSleevePair, createSafetyShorts, createSocksPair, createFootwear, createRibbonBow, outfitContainer, lapisi } = alat;
        const blackMat = toonMat(0x23222b);
        const whiteMat = toonMat(0xfaf8f6);
        outfitContainer.add(createTorsoGarment({
          yBot: 0.99, yTop: 1.348, offset: 0.0105, easeBust: 0.45, backDip: 0.004,
          mat: blackMat, innerMat: innerLiningMat(0x23222b)
        }));
        outfitContainer.add(createTorsoGarment({
          yBot: 1.315, yTop: 1.362, offset: 0.014, vNeckDepth: 0.015, backDip: 0, mat: whiteMat, hSegs: 6
        }));
        const neckBow = createRibbonBow(0xcf3856, 0.85);
        neckBow.position.set(0, 1.305, 0.096);
        outfitContainer.add(neckBow);

        outfitContainer.add(createSleevePair({
          yEnd: 1.18, offset: 0.013, puff: 0.012, cuffBandMat: whiteMat,
          mat: blackMat, innerMat: innerLiningMat(0x23222b)
        }));
        outfitContainer.add(createSafetyShorts(0xfaf8f6));
        const rok = (createSkirtMesh({
          yTop: 1.01, yBot: 0.56, offsetTop: 0.013, rxBot: 0.29, rzBot: 0.24,
          ruffles: 16, ruffleAmp: 0.011, curvePow: 0.72, minClearance: 0.016,
          mat: blackMat, innerMat: innerLiningMat(0x23222b)
        }));
        outfitContainer.add(rok);
        outfitContainer.add(createTorsoGarment({
          yBot: 0.99, yTop: 1.03, offset: 0.015, backDip: 0, mat: whiteMat, hSegs: 4
        }));
        const apronSkirt = createSkirtMesh({
          yTop: 1.00, yBot: 0.62, offsetTop: 0.017, rxBot: 0.28, rzBot: 0.24,
          ruffles: 14, ruffleAmp: 0.009, curvePow: 0.72, minClearance: 0.022,
          mat: whiteMat, innerMat: innerLiningMat(0xfaf8f6)
        });
        apronSkirt.position.z = 0.020;
        apronSkirt.scale.set(0.72, 1.0, 0.88);
        outfitContainer.add(lapisi(apronSkirt, rok, 0.009, true));

        const backBow = createRibbonBow(0xfaf8f6, 1.35);
        backBow.position.set(0, 1.005, -0.102);
        backBow.rotation.y = Math.PI;
        outfitContainer.add(backBow);

        outfitContainer.add(createSocksPair(0.56, whiteMat));
        outfitContainer.add(createFootwear('mary_jane', 0x1e1d24, 0x1e1d24));

}
