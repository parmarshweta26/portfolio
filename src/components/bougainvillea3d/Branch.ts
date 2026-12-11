import * as THREE from 'three';
import { createTaperedTubeGeometry } from './geometries';
import type { StemNode } from './MainStem';

export interface BranchOptions {
  points: THREE.Vector3[];
  baseRadius?: number;
  tipRadius?: number;
  tubularSegments?: number;
  radialSegments?: number;
  stemTexture: THREE.Texture;
}

export interface BranchNode extends StemNode {
  attachCurvePoint: number;
}

export function createBranch(
  options: BranchOptions & { attachCurvePoint?: number }
): BranchNode {
  const {
    points,
    baseRadius = 0.04,
    tipRadius = 0.011,
    tubularSegments = 48,
    radialSegments = 8,
    stemTexture,
    attachCurvePoint = 0,
  } = options;

  const group = new THREE.Group();
  group.name = 'Branch';

  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.45);
  const geometry = createTaperedTubeGeometry(
    curve,
    tubularSegments,
    baseRadius,
    tipRadius,
    radialSegments
  );

  const material = new THREE.MeshStandardMaterial({
    map: stemTexture,
    roughness: 0.68,
    metalness: 0.02,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  const tipGeo = new THREE.ConeGeometry(1, 2.8, 7);
  tipGeo.translate(0, 1.2, 0);
  const tipMat = new THREE.MeshStandardMaterial({
    color: '#639452',
    roughness: 0.58,
  });
  const tipCap = new THREE.Mesh(tipGeo, tipMat);
  group.add(tipCap);

  const posTmp = new THREE.Vector3();
  const tanTmp = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);

  geometry.setDrawRange(0, 0);
  tipCap.visible = false;

  const update = (rawProgress: number) => {
    const progress = THREE.MathUtils.clamp(rawProgress, 0, 1);
    const activeRings = Math.floor(progress * tubularSegments);
    geometry.setDrawRange(0, activeRings * radialSegments * 6);

    if (progress > 0.02 && progress < 0.995) {
      const exactU = activeRings / tubularSegments;
      curve.getPointAt(exactU, posTmp);
      curve.getTangentAt(exactU, tanTmp);
      const currentR = baseRadius + (tipRadius - baseRadius) * Math.pow(exactU, 0.78);
      tipCap.visible = true;
      tipCap.position.copy(posTmp);
      tipCap.quaternion.setFromUnitVectors(upVec, tanTmp.normalize());
      tipCap.scale.setScalar(Math.max(0.006, currentR * 0.94));
    } else {
      tipCap.visible = false;
    }
  };

  const dispose = () => {
    geometry.dispose();
    material.dispose();
    tipGeo.dispose();
    tipMat.dispose();
  };

  return {
    group,
    curve,
    geometry,
    material,
    tipCap,
    tubularSegments,
    radialSegments,
    attachCurvePoint,
    update,
    dispose,
  };
}
