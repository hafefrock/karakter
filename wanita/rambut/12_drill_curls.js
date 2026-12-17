// Rambut 12: drill_curls
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, smoothstep, getScalpPoint, hairContainer, dynamicHairPivots, createAnimeHairCap, createSculptedHairLock, addStandardFrontBangs, addSideFramingLocks, addBackCurtain, update } = buatAlat(THREE);
        // 12. OJOU SPIRAL (setengah ikat + dua gulungan spiral khas anime)
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.009, offsetBack: 0.011 }));
        addStandardFrontBangs(hairContainer, 'curtain');
        addSideFramingLocks(hairContainer, -0.125, true);
        addBackCurtain(hairContainer, -0.32, true);

        [-1, 1].forEach((side) => {
          const [tx, ty, tz] = getScalpPoint(side * 1.95, 0.028, 0.011);
          const tieMesh = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.0055, 12, 24), hairBandMat);
          tieMesh.position.set(tx, ty, tz);
          tieMesh.rotation.y = side * 1.1;
          hairContainer.add(tieMesh);

          const tailPivot = new THREE.Group();
          tailPivot.position.set(tx, ty, tz);
          hairContainer.add(tailPivot);
          if (side === -1) dynamicHairPivots.leftTail = tailPivot;
          else dynamicHairPivots.rightTail = tailPivot;

          // Bangun titik-titik spiral 3D (corkscrew drill)
          const axisX = side * 0.042;
          const axisZ = -0.008;
          const spiralPts = [];
          const steps = 38;
          const turns = 3.2;
          for (let i = 0; i <= steps; i++) {
            const f = i / steps;
            const ang = f * Math.PI * 2 * turns * side;
            const rad = 0.006 + Math.sin(Math.min(1, f * 1.15) * Math.PI) * 0.018;
            const px = axisX * smoothstep(0, 0.2, f) + Math.cos(ang) * rad;
            const py = -f * 0.29;
            const pz = axisZ * smoothstep(0, 0.2, f) + Math.sin(ang) * rad;
            spiralPts.push([px, py, pz]);
          }

          tailPivot.add(createSculptedHairLock(spiralPts, {
            wStart: 0.012,
            wMid: 0.020,
            wEnd: 0.001,
            tStart: 0.006,
            tMid: 0.009,
            tEnd: 0.001,
            segs: 56,
            axisCenter: [axisX, axisZ],
            cup: 0.15
          }));
        });

  return {
    object: root,
    update,
    setWarna(warna) {
      hairMat.color.set(warna);
      hairInnerMat.color.set(warna).multiplyScalar(0.55);
    },
    setWarnaIkat: (warna) => hairBandMat.color.set(warna)
  };
}
