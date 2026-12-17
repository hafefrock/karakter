// Style 6: summer_sundress
export default function pakai(alat) {
  const { THREE, sundressStripeTex, toonMat, innerLiningMat, evalTorsoGarmentPoint, createTorsoGarment, createSkirtMesh, createSafetyShorts, createFootwear, createRibbonBow, outfitContainer } = alat;
        const dressMat = toonMat(0xffffff, { map: sundressStripeTex });
        const sashMat = toonMat(0xe87b92);
        outfitContainer.add(createTorsoGarment({
          yBot: 1.00, yTop: 1.275, offset: 0.0105, vNeckDepth: 0.03, strapTop: true, easeBust: 0.35, backDip: 0,
          mat: dressMat, innerMat: innerLiningMat(0xffe6e2)
        }));
        [-1, 1].forEach((side) => {
          const strapPts = [];
          const arcSteps = 12;
          for (let k = 0; k <= arcSteps; k++) {
            const f = k / arcSteps;
            const ang = (Math.PI * 0.5 - side * 0.65) + f * (-side * (Math.PI - 1.3));
            const y = 1.262 + Math.sin(f * Math.PI) * 0.086;
            const [sx, sy, sz] = evalTorsoGarmentPoint(y, ang, 0.014, 0.4, false);
            strapPts.push(new THREE.Vector3(sx, sy, sz));
          }
          const strapCurve = new THREE.CatmullRomCurve3(strapPts);
          const strapMesh = new THREE.Mesh(new THREE.TubeGeometry(strapCurve, 20, 0.0065, 8, false), dressMat);
          outfitContainer.add(strapMesh);
        });
        outfitContainer.add(createTorsoGarment({
          yBot: 0.995, yTop: 1.032, offset: 0.014, backDip: 0, mat: sashMat, hSegs: 4
        }));
        const bow = createRibbonBow(0xe87b92, 0.95);
        bow.position.set(0, 1.012, 0.104);
        outfitContainer.add(bow);

        outfitContainer.add(createSafetyShorts(0xfff5f0));
        outfitContainer.add(createSkirtMesh({
          yTop: 1.005, yBot: 0.50, offsetTop: 0.013, rxBot: 0.285, rzBot: 0.235,
          ruffles: 12, ruffleAmp: 0.010, minClearance: 0.016,
          mat: dressMat, innerMat: innerLiningMat(0xffe6e2)
        }));
        outfitContainer.add(createFootwear('sandals', 0x9c6244, 0x9c6244));

}
