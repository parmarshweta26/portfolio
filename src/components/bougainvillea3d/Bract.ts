import * as THREE from 'three';
import { createBotanicalSheetGeometry } from './geometries';
import type { BractTextureSet } from './textures';

export interface BractNode {
  group: THREE.Group;
  update: (openAmount: number, time: number, windFactor: number) => void;
  dispose: () => void;
}

export interface BractOptions {
  angleAroundCluster: number;
  tiltOpenRad: number;
  width: number;
  length: number;
  textures: BractTextureSet;
  phase?: number;
}

export function createBract({
  angleAroundCluster,
  tiltOpenRad,
  width,
  length,
  textures,
  phase = 0,
}: BractOptions): BractNode {
  const group = new THREE.Group();
  group.name = 'Bract';
  group.rotation.y = angleAroundCluster;

  const bractPivot = new THREE.Group();
  group.add(bractPivot);

  const geometry = createBotanicalSheetGeometry(width, length, 12, 16, {
    cupDepth: length * 0.085,
    tipDroop: length * 0.14,
    waveAmp: length * 0.04,
    phaseOffset: phase,
  });

  // Thin papery semi-translucent bougainvillea bract material mapped with real cellular veins
  const material = new THREE.MeshPhysicalMaterial({
    map: textures.map,
    bumpMap: textures.bumpMap,
    bumpScale: 0.028,
    alphaMap: textures.alphaMap,
    alphaTest: 0.22,
    transparent: true,
    opacity: 0.96,
    side: THREE.DoubleSide,
    roughness: 0.58,
    metalness: 0.0,
    sheen: 0.35,
    sheenRoughness: 0.6,
    sheenColor: new THREE.Color('#ffdce8'),
    emissive: textures.emissiveTint,
    emissiveIntensity: 0.11,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  bractPivot.add(mesh);

  bractPivot.scale.setScalar(0.01);

  const update = (openAmount: number, time: number, windFactor: number) => {
    const t = THREE.MathUtils.clamp(openAmount, 0, 1);
    const ease = 1 - Math.pow(1 - t, 3);

    bractPivot.scale.setScalar(0.06 + 0.94 * ease);

    // Unfold outward smoothly from tight vertical bud (0.14 rad) to airy wide bract pose
    const closedPitch = 0.14;
    const flutter = Math.sin(time * 1.65 + phase) * 0.032 * windFactor * ease;
    const roll = Math.cos(time * 1.25 + phase * 1.2) * 0.024 * windFactor * ease;

    bractPivot.rotation.set(
      THREE.MathUtils.lerp(closedPitch, tiltOpenRad, ease) + flutter,
      0,
      roll
    );
  };

  const dispose = () => {
    geometry.dispose();
    material.dispose();
  };

  return { group, update, dispose };
}
