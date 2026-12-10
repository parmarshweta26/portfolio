import * as THREE from 'three';
import { createTaperedTubeGeometry } from './geometries';

export interface StemNode {
  group: THREE.Group;
  curve: THREE.CatmullRomCurve3;
  geometry: THREE.BufferGeometry;
  material: THREE.MeshStandardMaterial;
  tipCap: THREE.Mesh;
  tubularSegments: number;
  radialSegments: number;
  update: (growthProgress: number) => void;
  dispose: () => void;
}

export interface MainStemOptions {
  points: THREE.Vector3[];
  baseRadius?: number;
  tipRadius?: number;
  tubularSegments?: number;
  radialSegments?: number;
  stemTexture: THREE.Texture;
}

export function createMainStem({
  points,
  baseRadius = 0.088,
  tipRadius = 0.02,
  tubularSegments = 96,
  radialSegments = 10,
  stemTexture,
}: MainStemOptions): StemNode {
  const group = new THREE.Group();
  group.name = 'MainStem';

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
    roughness: 0.72,
    metalness: 0.02,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  // Soft pointed green growing tip that travels smoothly along the stem apex
  const tipGeo = new THREE.ConeGeometry(1, 3.2, 8);
  tipGeo.translate(0, 1.4, 0);
  const tipMat = new THREE.MeshStandardMaterial({
    color: '#5b8a4c',
    roughness: 0.6,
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

    if (progress > 0.01 && progress < 0.995) {
      const exactU = activeRings / tubularSegments;
      curve.getPointAt(exactU, posTmp);
      curve.getTangentAt(exactU, tanTmp);
      const currentR = baseRadius + (tipRadius - baseRadius) * Math.pow(exactU, 0.78);
      tipCap.visible = true;
      tipCap.position.copy(posTmp);
      tipCap.quaternion.setFromUnitVectors(upVec, tanTmp.normalize());
      tipCap.scale.setScalar(Math.max(0.008, currentR * 0.96));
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
    update,
    dispose,
  };
}
