import * as THREE from 'three';
import { createBract, type BractNode } from './Bract';
import type { BractTextureSet } from './textures';

export interface FlowerClusterNode {
  group: THREE.Group;
  update: (bloomProgress: number, time: number, windFactor: number) => void;
  dispose: () => void;
}

export interface FlowerClusterOptions {
  position: THREE.Vector3;
  direction: THREE.Vector3;
  scale?: number;
  textures: BractTextureSet;
  seed?: number;
  includeInnerBract?: boolean;
}

/**
 * Reusable 3D Bougainvillea Blossom Cluster:
 * - Slender greenish-pink pedicel stalk
 * - 3 overlapping papery veined bracts (plus optional 4th inner bract for lush clusters)
 * - 1–3 slender cream/warm-ivory tubular true flowers with 5-lobed star corollas inside
 */
export function createFlowerCluster({
  position,
  direction,
  scale = 1,
  textures,
  seed = 1,
  includeInnerBract = false,
}: FlowerClusterOptions): FlowerClusterNode {
  const group = new THREE.Group();
  group.name = 'FlowerCluster';
  group.position.copy(position);

  const dirNorm = direction.clone().normalize();
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirNorm);

  const pedicelLen = 0.14 * scale;
  const pedicelGeo = new THREE.CylinderGeometry(0.008 * scale, 0.014 * scale, pedicelLen, 6);
  pedicelGeo.translate(0, pedicelLen * 0.5, 0);
  const pedicelMat = new THREE.MeshStandardMaterial({
    color: '#537748',
    roughness: 0.65,
  });
  const pedicel = new THREE.Mesh(pedicelGeo, pedicelMat);
  pedicel.castShadow = true;
  group.add(pedicel);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, pedicelLen * 0.92, 0);
  group.add(headGroup);

  const bracts: BractNode[] = [];
  const baseAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
  const jitter = (seed % 7) * 0.35;

  baseAngles.forEach((baseAngle, idx) => {
    const bract = createBract({
      angleAroundCluster: baseAngle + jitter + (idx - 1) * 0.08,
      tiltOpenRad: 1.06 + (idx % 2) * 0.14,
      width: (0.49 + (idx % 2) * 0.04) * scale,
      length: (0.6 + ((idx + seed) % 3) * 0.04) * scale,
      textures,
      phase: seed * 1.1 + idx * 1.7,
    });
    headGroup.add(bract.group);
    bracts.push(bract);
  });

  if (includeInnerBract) {
    const innerBract = createBract({
      angleAroundCluster: jitter + Math.PI / 3,
      tiltOpenRad: 0.72,
      width: 0.38 * scale,
      length: 0.46 * scale,
      textures,
      phase: seed * 1.9 + 2.4,
    });
    headGroup.add(innerBract.group);
    bracts.push(innerBract);
  }

  // True central cream/ivory tubular florets nested inside the 3 colorful bracts
  const floretGroup = new THREE.Group();
  headGroup.add(floretGroup);

  const floretGeos: THREE.BufferGeometry[] = [];
  const tubeMat = new THREE.MeshStandardMaterial({
    color: '#f7efd8',
    roughness: 0.52,
    emissive: new THREE.Color('#fff5dc'),
    emissiveIntensity: 0.12,
  });
  const corollaMat = new THREE.MeshPhysicalMaterial({
    color: '#fffbf0',
    roughness: 0.42,
    side: THREE.DoubleSide,
    sheen: 0.25,
    emissive: new THREE.Color('#fff7e2'),
    emissiveIntensity: 0.14,
  });
  const stamenMat = new THREE.MeshStandardMaterial({
    color: '#e5bc64',
    roughness: 0.45,
  });

  const floretCount = scale > 0.72 ? 2 : 1;
  const tubeH = 0.17 * scale;
  const tubeGeo = new THREE.CylinderGeometry(0.015 * scale, 0.011 * scale, tubeH, 7);
  tubeGeo.translate(0, tubeH * 0.5, 0);
  floretGeos.push(tubeGeo);

  const petalGeo = new THREE.ConeGeometry(0.016 * scale, 0.048 * scale, 5);
  petalGeo.translate(0, 0.022 * scale, 0);
  floretGeos.push(petalGeo);

  const stamenGeo = new THREE.SphereGeometry(0.011 * scale, 6, 6);
  floretGeos.push(stamenGeo);

  for (let f = 0; f < floretCount; f++) {
    const singleFloret = new THREE.Group();
    if (floretCount === 2) {
      const ang = f * Math.PI + jitter;
      singleFloret.position.set(Math.cos(ang) * 0.022 * scale, 0, Math.sin(ang) * 0.022 * scale);
      singleFloret.rotation.set((f === 0 ? 1 : -1) * 0.14, ang, 0.08);
    }

    const tube = new THREE.Mesh(tubeGeo, tubeMat);
    singleFloret.add(tube);

    const starRim = new THREE.Group();
    starRim.position.set(0, tubeH, 0);
    for (let p = 0; p < 5; p++) {
      const lobe = new THREE.Mesh(petalGeo, corollaMat);
      lobe.rotation.y = (p / 5) * Math.PI * 2;
      lobe.rotation.x = Math.PI * 0.36;
      starRim.add(lobe);
    }

    const stamen = new THREE.Mesh(stamenGeo, stamenMat);
    stamen.position.set(0, 0.008 * scale, 0);
    starRim.add(stamen);

    singleFloret.add(starRim);
    floretGroup.add(singleFloret);
  }

  group.scale.setScalar(0.001);
  group.visible = false;

  const update = (bloomProgress: number, time: number, windFactor: number) => {
    const p = THREE.MathUtils.clamp(bloomProgress, 0, 1);
    if (p <= 0.005) {
      group.visible = false;
      return;
    }
    group.visible = true;

    const pedicelGrow = THREE.MathUtils.clamp(p / 0.28, 0, 1);
    group.scale.setScalar(0.12 + 0.88 * pedicelGrow);

    // Individual bracts stagger slightly so flowers unfurl organically
    bracts.forEach((b, idx) => {
      const delay = idx * 0.09;
      const localP = THREE.MathUtils.clamp((p - delay) / (1 - delay), 0, 1);
      b.update(localP, time, windFactor);
    });

    // Cream central tubular true flowers emerge as the bracts begin parting
    const floretP = THREE.MathUtils.clamp((p - 0.32) / 0.68, 0, 1);
    const floretEase = 1 - Math.pow(1 - floretP, 3);
    floretGroup.scale.setScalar(Math.max(0.01, floretEase));
    floretGroup.visible = floretEase > 0.02;

    // Gentle breeze sway on the blossom head
    headGroup.rotation.x = Math.sin(time * 1.1 + seed) * 0.04 * windFactor;
    headGroup.rotation.z = Math.cos(time * 0.95 + seed * 1.4) * 0.04 * windFactor;
  };

  const dispose = () => {
    pedicelGeo.dispose();
    pedicelMat.dispose();
    bracts.forEach((b) => b.dispose());
    floretGeos.forEach((g) => g.dispose());
    tubeMat.dispose();
    corollaMat.dispose();
    stamenMat.dispose();
  };

  return { group, update, dispose };
}
