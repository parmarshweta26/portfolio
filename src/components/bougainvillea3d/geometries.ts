import * as THREE from 'three';

/**
 * Builds a smoothly tapered 3D tubular stem along a spline curve.
 * Vertex indices progress strictly monotonically from start (t=0) to tip (t=1)
 * so setDrawRange(0, segments * radialSegments * 6) animates growth smoothly.
 */
export function createTaperedTubeGeometry(
  curve: THREE.CatmullRomCurve3,
  tubularSegments: number,
  baseRadius: number,
  tipRadius: number,
  radialSegments = 10
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const P = new THREE.Vector3();
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();
  const vertex = new THREE.Vector3();
  const normal = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments;
    curve.getPointAt(u, P);
    N.copy(frames.normals[i]);
    B.copy(frames.binormals[i]);

    const radius = baseRadius + (tipRadius - baseRadius) * Math.pow(u, 0.78);

    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);

      normal.x = cos * N.x + sin * B.x;
      normal.y = cos * N.y + sin * B.y;
      normal.z = cos * N.z + sin * B.z;
      normal.normalize();

      vertex.x = P.x + radius * normal.x;
      vertex.y = P.y + radius * normal.y;
      vertex.z = P.z + radius * normal.z;

      positions.push(vertex.x, vertex.y, vertex.z);
      normals.push(normal.x, normal.y, normal.z);
      uvs.push(j / radialSegments, u);
    }
  }

  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = (radialSegments + 1) * i + j;
      const b = (radialSegments + 1) * (i + 1) + j;
      const c = (radialSegments + 1) * (i + 1) + (j + 1);
      const d = (radialSegments + 1) * i + (j + 1);

      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setIndex(indices);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setDrawRange(0, tubularSegments * radialSegments * 6);
  return geometry;
}

/**
 * Builds a 3D sculpted botanical sheet pivoted at its base petiole (y = 0 -> y = height),
 * featuring natural cup curvature, graceful downward arch toward tip, and organic edge waves.
 */
export function createBotanicalSheetGeometry(
  width: number,
  height: number,
  segX = 12,
  segY = 16,
  options: {
    cupDepth?: number;
    tipDroop?: number;
    waveAmp?: number;
    phaseOffset?: number;
  } = {}
): THREE.BufferGeometry {
  const {
    cupDepth = 0.08,
    tipDroop = 0.14,
    waveAmp = 0.035,
    phaseOffset = 0,
  } = options;

  const geo = new THREE.PlaneGeometry(width, height, segX, segY);
  // Shift pivot from center to bottom stem attachment (y = +height * 0.04 overlap)
  geo.translate(0, height * 0.46, 0);

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const nx = x / (width * 0.5); // [-1..1]
    const ny = Math.max(0, y / height); // [0..1] base to tip

    // Cup / midrib fold + tip bend + gentle organic undulation
    const midribV = Math.abs(nx) * cupDepth * Math.sin(ny * Math.PI);
    const droop = -tipDroop * Math.pow(ny, 1.85);
    const crinkle =
      waveAmp *
      Math.sin(ny * 7.5 + nx * 3.2 + phaseOffset) *
      Math.min(1, Math.abs(nx) * 1.4) *
      Math.sin(ny * Math.PI);

    pos.setZ(i, midribV + droop + crinkle);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}
