// Rambut 1: long_straight
import { buatAlat } from './_umum.js';

export default function buat(THREE) {
  const { root, hairMat, hairInnerMat, hairBandMat, hairContainer, createAnimeHairCap, addStandardFrontBangs, addSideFramingLocks, addBackCurtain, update } = buatAlat(THREE);
        // 1. PANJANG LURUS
        hairContainer.add(createAnimeHairCap({ offsetCrown: 0.009, offsetBack: 0.011 }));
        addStandardFrontBangs(hairContainer, 'full');
        addSideFramingLocks(hairContainer, -0.175, true);
        addBackCurtain(hairContainer, -0.43, false);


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
