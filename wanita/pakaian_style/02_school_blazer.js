// Style 2: school_blazer
export default function pakai(alat) {
  const { THREE, plaidRedTex, toonMat, innerLiningMat, sampleTorsoAtY, createTorsoGarment, createSkirtMesh, createSleevePair, createSafetyShorts, createSocksPair, createFootwear, createRibbonBow, addLapels, outfitContainer, lapisi } = alat;
        const shirtMat = toonMat(0xffffff);
        const blazerMat = toonMat(0x28324c);
        const skirtMat = toonMat(0xffffff, { map: plaidRedTex });

        outfitContainer.add(createTorsoGarment({
          yBot: 0.98, yTop: 1.358, offset: 0.010, vNeckDepth: 0.025, easeBust: 0.45, backDip: 0.004,
          mat: shirtMat, innerMat: innerLiningMat(0xffffff)
        }));
        const jaket = (createTorsoGarment({
          yBot: 0.85, yTop: 1.348, offset: 0.017, flareBot: 0.014, easeBust: 0.95, openGap: 0.045, backDip: 0.004,
          mat: blazerMat, innerMat: innerLiningMat(0x28324c)
        }));
        addLapels(outfitContainer, 1.15, 1.345, 0x28324c, 0.018);
        outfitContainer.add(createSleevePair({
          yEnd: 0.875, offset: 0.014, mat: blazerMat, innerMat: innerLiningMat(0x28324c)
        }));
        const bow = createRibbonBow(0xb82946, 0.92);
        bow.position.set(0, 1.305, 0.094);
        outfitContainer.add(bow);

        [1.10, 1.03, 0.96].forEach((by) => {
          const prof = sampleTorsoAtY(by);
          const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.005, 12), toonMat(0xe6c15a));
          btn.rotation.x = Math.PI / 2;
          btn.position.set(0.022, by, prof.cz + prof.rz + 0.020);
          outfitContainer.add(btn);
        });

        outfitContainer.add(createSafetyShorts(0x222533));
        const rok = (createSkirtMesh({
          yTop: 1.005, yBot: 0.635, offsetTop: 0.013, rxBot: 0.25, rzBot: 0.20,
          pleats: 22, pleatDepth: 0.010, minClearance: 0.016,
          mat: skirtMat, innerMat: innerLiningMat(0x5a1a28)
        }));
        outfitContainer.add(createSocksPair(0.38, toonMat(0x222533)));
        outfitContainer.add(createFootwear('loafers', 0x4d2a1c, 0x2e1810));
        outfitContainer.add(rok);
        outfitContainer.add(lapisi(jaket, rok, 0.010));

}
