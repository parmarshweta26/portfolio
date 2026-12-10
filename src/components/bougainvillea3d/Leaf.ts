import * as THREE from 'three';
import { createBotanicalSheetGeometry } from './geometries';
import type { LeafTextureSet } from './textures';

export interface LeafNode {
  group: THREE.Group;
  update: (growth: number, time: number, windFactor: number) => void;
  dispose: () => void;
}

export interface LeafOptions {
  position: THREE.Vector3;
  rotation: THREE.Euler;
  size?: number;
  textures: LeafTextureSet;
  phase?: number;
}

export function createLeaf({
  position,
  rotation,
  size = 0.56,
  textures,
  phase = 0,
}: LeafOptions): LeafNode {
  const group = new THREE.Group();
  group.name = 'Leaf';
  group.position.copy(position);
  group.rotation.copy(rotation);

  // Small slender petiole stalk connecting cleanly to stem node
  const petioleGeo = new THREE.CylinderGeometry(0.008, 0.013, size * 0.22, 6);
  petioleGeo.translate(0, size * 0.1, 0);
  const petioleMat = new THREE.MeshStandardMaterial({
    color: '#486f3f',
    roughness: 0.7,
  });
  const petiole = new THREE.Mesh(petioleGeo, petioleMat);
  petiole.castShadow = true;
  group.add(petiole);

  const bladeAnchor = new THREE.Group();
  bladeAnchor.position.set(0, size * 0.18, 0);
  group.add(bladeAnchor);

  const bladeGeo = createBotanicalSheetGeometry(size * 0.74, size, 10, 12, {
    cupDepth: size * 0.09,
    tipDroop: size * 0.16,
    waveAmp: size * 0.025,
    phaseOffset: phase,
  });

  const bladeMat = new THREE.MeshPhysicalMaterial({
    map: textures.map,
    bumpMap: textures.bumpMap,
    bumpScale: 0.018,
    alphaMap: textures.alphaMap,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.56,
    metalness: 0.02,
    sheen: 0.28,
    sheenRoughness: 0.65,
    sheenColor: new THREE.Color('#8cb57d'),
  });

  const blade = new THREE.Mesh(bladeGeo, bladeMat);
  blade.castShadow = true;
  blade.receiveShadow = true;
  bladeAnchor.add(blade);

  group.scale.setScalar(0.001);
  group.visible = false;

  const update = (growth: number, time: number, windFactor: number) => {
    const g = THREE.MathUtils.clamp(growth, 0, 1);
    if (g <= 0.005) {
      group.visible = false;
      return;
    }
    group.visible = true;

    // Smooth ease-out unfold from curled bud along stem
    const ease = 1 - Math.pow(1 - g, 3);
    group.scale.setScalar(0.04 + 0.96 * ease);

    const swayX = Math.sin(time * 1.45 + phase) * 0.045 * windFactor * ease;
    const swayZ = Math.cos(time * 1.15 + phase * 1.3) * 0.038 * windFactor * ease;
    const unfoldPitch = (1 - ease) * 0.72;

    bladeAnchor.rotation.set(unfoldPitch + swayX, swayZ * 0.4, swayZ);
  };

  const dispose = () => {
    petioleGeo.dispose();
    petioleMat.dispose();
    bladeGeo.dispose();
    bladeMat.dispose();
  };

  return { group, update, dispose };
}
