import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createBranch, type BranchNode } from './Branch';
import { createFlowerCluster, type FlowerClusterNode } from './FlowerCluster';
import { createLeaf, type LeafNode } from './Leaf';
import { createMainStem } from './MainStem';
import realPetalSrc from '../../assets/images/bougainvillea-petal-real.png';
import {
  createBractTextureSet,
  createLeafTextureSet,
  createRealBractTextureSets,
  createStemTexture,
  type BractShadeName,
  type BractTextureSet,
} from './textures';
import './BougainvilleaBranch3D.css';

interface BougainvilleaBranch3DProps {
  /** Begins the continuous growth sequence when true (synced with Scene 3 reveal) */
  startGrowth: boolean;
  /** Resets growth cleanly back to zero when the user explicitly clicks "Replay bloom" */
  growthRunId: number;
  /** Jumps immediately to full grown state (e.g. Skip intro or prefers-reduced-motion) */
  instantComplete: boolean;
}

interface BranchEntry {
  node: BranchNode;
  startSec: number;
  durationSec: number;
}

interface LeafEntry {
  node: LeafNode;
  startSec: number;
  durationSec: number;
}

interface ClusterEntry {
  node: FlowerClusterNode;
  startSec: number;
  durationSec: number;
}

export function BougainvilleaBranch3D({
  startGrowth,
  growthRunId,
  instantComplete,
}: BougainvilleaBranch3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const startGrowthRef = useRef(startGrowth);
  const instantRef = useRef(instantComplete);
<<<<<<< HEAD
  const wakeLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    startGrowthRef.current = startGrowth;
    if (startGrowth) {
      wakeLoopRef.current?.();
    }
=======

  useEffect(() => {
    startGrowthRef.current = startGrowth;
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
  }, [startGrowth]);

  useEffect(() => {
    instantRef.current = instantComplete;
<<<<<<< HEAD
    if (instantComplete) {
      wakeLoopRef.current?.();
    }
=======
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
  }, [instantComplete]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Renderer configured for crisp high-DPI transparent botanical overlay
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.className = 'bougainvillea-3d__canvas';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Telephoto botanical macro FOV avoids wide-angle distortion
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0.1, 0.25, 9.2);
    camera.lookAt(0.05, 0.15, 0);

    // Soft natural daylight studio rig with lifted bounce fill so shaded stems & undersides stay botanical
    const hemiLight = new THREE.HemisphereLight('#ffffff', '#f3e1e8', 1.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fffaf2', 1.9);
    keyLight.position.set(-3.4, 5.6, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 4.5;
    keyLight.shadow.camera.bottom = -4.5;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#ffdbe8', 1.0);
    rimLight.position.set(4.2, 1.8, -4.4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#f2f8f1', 0.65);
    fillLight.position.set(3.2, -1.4, 4.2);
    scene.add(fillLight);

    // Procedural botanical texture atlases
    const stemTex = createStemTexture();
    const leafTextures = [
      createLeafTextureSet(0, 501),
      createLeafTextureSet(1, 601),
      createLeafTextureSet(2, 701),
    ];

    const plantRoot = new THREE.Group();
    scene.add(plantRoot);

    // Subtle pivot around bottom-right base so wind sway radiates naturally from stem root
    const swayPivot = new THREE.Group();
    swayPivot.position.set(2.35, -3.15, -0.2);
    plantRoot.add(swayPivot);

    const localPlant = new THREE.Group();
    localPlant.position.set(-2.35, 3.15, 0.2);
    swayPivot.add(localPlant);

    // Slender, minimal main stem entering gracefully from bottom-right upward & inward
    const mainStemPoints = [
      new THREE.Vector3(2.85, -3.55, -0.35),
      new THREE.Vector3(2.1, -2.35, -0.05),
      new THREE.Vector3(1.25, -1.15, 0.28),
      new THREE.Vector3(0.35, 0.05, 0.42),
      new THREE.Vector3(-0.35, 1.15, 0.22),
      new THREE.Vector3(-0.82, 2.05, -0.05),
    ];

    const MAIN_STEM_DURATION = 2.65;
    const mainStem = createMainStem({
      points: mainStemPoints,
      baseRadius: 0.044,
      tipRadius: 0.011,
      tubularSegments: 96,
      radialSegments: 10,
      stemTexture: stemTex,
    });
    localPlant.add(mainStem.group);

    // 1b. Second slim, medium-height companion stem arching from bottom-right
    const SECONDARY_STEM_START = 0.3;
    const SECONDARY_STEM_DURATION = 2.15;
    const secondaryStemPoints = [
      new THREE.Vector3(3.08, -3.65, -0.2),
      new THREE.Vector3(2.76, -2.52, 0.06),
      new THREE.Vector3(2.44, -1.42, 0.24),
      new THREE.Vector3(2.14, -0.45, 0.22),
      new THREE.Vector3(1.86, 0.36, 0.08),
    ];

    const secondaryStem = createMainStem({
      points: secondaryStemPoints,
      baseRadius: 0.032,
      tipRadius: 0.0085,
      tubularSegments: 76,
      radialSegments: 9,
      stemTexture: stemTex,
    });
    localPlant.add(secondaryStem.group);

    // 2. Slim side shoots / branches attached directly on stem splines
    const branchSpecs: {
      curve: THREE.CatmullRomCurve3;
      stemStart: number;
      stemDuration: number;
      attachU: number;
      offsets: THREE.Vector3[];
      baseRadius: number;
      tipRadius: number;
      duration: number;
    }[] = [
      // Lower-mid compact sprig on main stem (kept inside right margin)
      {
        curve: mainStem.curve,
        stemStart: 0,
        stemDuration: MAIN_STEM_DURATION,
        attachU: 0.28,
        offsets: [
          new THREE.Vector3(0.0, 0.0, 0.0),
          new THREE.Vector3(0.04, 0.3, 0.32),
          new THREE.Vector3(0.1, 0.56, 0.42),
        ],
        baseRadius: 0.019,
        tipRadius: 0.007,
        duration: 1.35,
      },
      // Center-left reaching flowering branch (kept clear of main hero copy)
      {
        curve: mainStem.curve,
        stemStart: 0,
        stemDuration: MAIN_STEM_DURATION,
        attachU: 0.48,
        offsets: [
          new THREE.Vector3(0.0, 0.0, 0.0),
          new THREE.Vector3(-0.48, 0.32, 0.26),
          new THREE.Vector3(-1.05, 0.48, 0.38),
          new THREE.Vector3(-1.5, 0.44, 0.22),
        ],
        baseRadius: 0.022,
        tipRadius: 0.007,
        duration: 1.6,
      },
      // Mid-upper right spray branch
      {
        curve: mainStem.curve,
        stemStart: 0,
        stemDuration: MAIN_STEM_DURATION,
        attachU: 0.64,
        offsets: [
          new THREE.Vector3(0.0, 0.0, 0.0),
          new THREE.Vector3(0.32, 0.48, -0.14),
          new THREE.Vector3(0.7, 0.9, -0.28),
          new THREE.Vector3(0.96, 1.12, -0.35),
        ],
        baseRadius: 0.02,
        tipRadius: 0.006,
        duration: 1.55,
      },
      // Upper-mid soft arching spray
      {
        curve: mainStem.curve,
        stemStart: 0,
        stemDuration: MAIN_STEM_DURATION,
        attachU: 0.78,
        offsets: [
          new THREE.Vector3(0.0, 0.0, 0.0),
          new THREE.Vector3(-0.35, 0.42, -0.14),
          new THREE.Vector3(-0.82, 0.74, -0.25),
        ],
        baseRadius: 0.017,
        tipRadius: 0.006,
        duration: 1.35,
      },
      // Foreground mid-lower spray angled upward-left clear of bottom-right Replay pill
      {
        curve: mainStem.curve,
        stemStart: 0,
        stemDuration: MAIN_STEM_DURATION,
        attachU: 0.34,
        offsets: [
          new THREE.Vector3(0.0, 0.0, 0.0),
          new THREE.Vector3(-0.42, 0.14, 0.42),
          new THREE.Vector3(-0.92, 0.2, 0.65),
        ],
        baseRadius: 0.02,
        tipRadius: 0.007,
        duration: 1.4,
      },
      // Branch 5: Outer-right twig on medium companion stem (safe inside right viewport border)
      {
        curve: secondaryStem.curve,
        stemStart: SECONDARY_STEM_START,
        stemDuration: SECONDARY_STEM_DURATION,
        attachU: 0.42,
        offsets: [
          new THREE.Vector3(0.0, 0.0, 0.0),
          new THREE.Vector3(0.14, 0.32, 0.18),
          new THREE.Vector3(0.28, 0.62, 0.12),
        ],
        baseRadius: 0.016,
        tipRadius: 0.0055,
        duration: 1.25,
      },
      // Branch 6: Upper-left delicate twig on medium companion stem
      {
        curve: secondaryStem.curve,
        stemStart: SECONDARY_STEM_START,
        stemDuration: SECONDARY_STEM_DURATION,
        attachU: 0.7,
        offsets: [
          new THREE.Vector3(0.0, 0.0, 0.0),
          new THREE.Vector3(-0.26, 0.3, 0.22),
          new THREE.Vector3(-0.52, 0.54, 0.18),
        ],
        baseRadius: 0.015,
        tipRadius: 0.0055,
        duration: 1.2,
      },
    ];

    const branches: BranchEntry[] = [];
    branchSpecs.forEach((spec) => {
      const anchor = spec.curve.getPointAt(spec.attachU);
      const pts = spec.offsets.map((off) => anchor.clone().add(off));
      const bNode = createBranch({
        points: pts,
        baseRadius: spec.baseRadius,
        tipRadius: spec.tipRadius,
        stemTexture: stemTex,
        attachCurvePoint: spec.attachU,
      });
      localPlant.add(bNode.group);
      branches.push({
        node: bNode,
        startSec: Math.max(
          0.22,
          spec.stemStart + spec.attachU * spec.stemDuration - 0.15
        ),
        durationSec: spec.duration,
      });
    });

    // 3. Minimal, delicate green leaves accenting stem & twigs without overpowering pink blooms
    const leaves: LeafEntry[] = [];
    const addLeafOnCurve = (
      curve: THREE.CatmullRomCurve3,
      u: number,
      sideSign: number,
      tiltUpRad: number,
      size: number,
      startSec: number,
      toneIdx: number,
      phase: number
    ) => {
      const pos = curve.getPointAt(u);
      const tan = curve.getTangentAt(u).normalize();
      const outDir = new THREE.Vector3(
        sideSign * 0.72 + tan.x * 0.32,
        tiltUpRad + tan.y * 0.35,
        0.78
      ).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        outDir
      );
      const roll = new THREE.Quaternion().setFromAxisAngle(
        outDir,
        sideSign * 0.32
      );
      quat.premultiply(roll);
      const finalEuler = new THREE.Euler().setFromQuaternion(quat);

      const leaf = createLeaf({
        position: pos,
        rotation: finalEuler,
        size,
        textures: leafTextures[toneIdx % leafTextures.length],
        phase,
      });
      localPlant.add(leaf.group);
      leaves.push({ node: leaf, startSec, durationSec: 0.95 });
    };

    const mainLeafConfigs = [
      [0.24, -1, 0.45, 0.42, 0],
      [0.44, 1, 0.44, 0.38, 1],
      [0.64, -1, 0.46, 0.36, 2],
      [0.82, 1, 0.42, 0.32, 1],
    ];
    mainLeafConfigs.forEach(([u, side, tilt, size, tone], idx) => {
      addLeafOnCurve(
        mainStem.curve,
        u,
        side,
        tilt,
        size,
        u * MAIN_STEM_DURATION + 0.1,
        tone,
        idx * 1.1
      );
    });

    const branchLeafOffsets = [
      [0, 0.34, 1, 0.44, 0.33, 1],
      [1, 0.3, -1, 0.42, 0.38, 2],
      [2, 0.32, 1, 0.44, 0.35, 0],
      [3, 0.42, -1, 0.4, 0.32, 1],
      [4, 0.32, 1, 0.42, 0.36, 0],
      [5, 0.36, 1, 0.42, 0.28, 1],
      [6, 0.38, -1, 0.4, 0.27, 2],
    ];
    branchLeafOffsets.forEach(([bIdx, u, side, tilt, size, tone], idx) => {
      const b = branches[bIdx];
      addLeafOnCurve(
        b.node.curve,
        u,
        side,
        tilt,
        size,
        b.startSec + u * b.durationSec + 0.12,
        tone,
        idx * 0.95 + 3
      );
    });

    const secondaryLeafConfigs = [
      [0.26, 1, 0.44, 0.32, 0],
      [0.54, -1, 0.44, 0.29, 2],
      [0.82, 1, 0.4, 0.26, 1],
    ];
    secondaryLeafConfigs.forEach(([u, side, tilt, size, tone], idx) => {
      addLeafOnCurve(
        secondaryStem.curve,
        u,
        side,
        tilt,
        size,
        SECONDARY_STEM_START + u * SECONDARY_STEM_DURATION + 0.1,
        tone,
        idx * 1.15 + 7.5
      );
    });

    // 4. Bougainvillea Blossom Sprays (populated cleanly once real petal texture loads)
    let bractTextures: Record<BractShadeName, BractTextureSet> | null = null;
    const clusters: ClusterEntry[] = [];

    const populateClusters = (texSet: Record<BractShadeName, BractTextureSet>) => {
      const addCluster = (
        curve: THREE.CatmullRomCurve3,
        u: number,
        aimOffset: THREE.Vector3,
        scale: number,
        shade: BractShadeName,
        startSec: number,
        seed: number,
        includeInner: boolean
      ) => {
        const pos = curve.getPointAt(u);
        const tan = curve.getTangentAt(u).normalize();
        const dir = tan.clone().add(aimOffset).normalize();

        const cluster = createFlowerCluster({
          position: pos,
          direction: dir,
          scale,
          textures: texSet[shade],
          seed,
          includeInnerBract: includeInner,
        });
        localPlant.add(cluster.group);
        clusters.push({ node: cluster, startSec, durationSec: 1.45 });
      };

      // Main stem blossoms
      addCluster(
        mainStem.curve,
        0.72,
        new THREE.Vector3(0.4, 0.15, 0.95),
        0.94,
        'softMagenta',
        MAIN_STEM_DURATION * 0.72 + 0.25,
        23,
        true
      );
      addCluster(
        mainStem.curve,
        0.86,
        new THREE.Vector3(0.15, 0.2, 0.9),
        1.06,
        'bougainvilleaPink',
        MAIN_STEM_DURATION * 0.85 + 0.28,
        11,
        true
      );
      addCluster(
        mainStem.curve,
        0.98,
        new THREE.Vector3(-0.25, 0.35, 0.82),
        1.15,
        'fuchsia',
        MAIN_STEM_DURATION * 0.94 + 0.3,
        17,
        true
      );

      // Medium companion stem tip blossoms
      addCluster(
        secondaryStem.curve,
        0.84,
        new THREE.Vector3(0.18, 0.24, 0.92),
        0.88,
        'bougainvilleaPink',
        SECONDARY_STEM_START + SECONDARY_STEM_DURATION * 0.84 + 0.22,
        51,
        true
      );
      addCluster(
        secondaryStem.curve,
        0.98,
        new THREE.Vector3(-0.08, 0.3, 0.88),
        0.96,
        'fuchsia',
        SECONDARY_STEM_START + SECONDARY_STEM_DURATION * 0.94 + 0.25,
        63,
        true
      );

      // Minimalist yet lush pink bougainvillea blossom sprays across all slender twigs
      const branchClusterSpecs: [
        number,
        number,
        [number, number, number],
        number,
        BractShadeName,
        boolean,
      ][] = [
        // Branch 0 (compact foreground lower-mid sprig)
        [0, 0.72, [0.16, 0.24, 0.95], 0.94, 'fuchsia', true],
        // Branch 1 (center-left reaching hero cluster)
        [1, 0.5, [-0.18, 0.25, 0.98], 1.08, 'bougainvilleaPink', true],
        [1, 0.74, [-0.32, 0.3, 0.9], 1.24, 'softMagenta', true],
        [1, 0.96, [-0.5, 0.22, 0.72], 0.98, 'fuchsia', true],
        // Branch 2 (mid-upper right cluster)
        [2, 0.48, [0.28, 0.32, 0.76], 0.92, 'dustyRose', false],
        [2, 0.72, [0.42, 0.26, 0.82], 1.06, 'fuchsia', true],
        [2, 0.96, [0.55, 0.3, 0.65], 0.88, 'bougainvilleaPink', true],
        // Branch 3 (upper arching spray)
        [3, 0.54, [-0.18, 0.38, 0.84], 0.94, 'softMagenta', true],
        [3, 0.82, [-0.32, 0.32, 0.82], 1.08, 'fuchsia', true],
        [3, 0.98, [-0.46, 0.36, 0.7], 0.92, 'bougainvilleaPink', true],
        // Branch 4 (foreground focal blossom spray)
        [4, 0.54, [-0.15, -0.05, 0.98], 1.18, 'fuchsia', true],
        [4, 0.78, [-0.28, 0.08, 0.95], 1.28, 'bougainvilleaPink', true],
        [4, 0.98, [-0.42, 0.12, 0.88], 1.05, 'softMagenta', true],
        // Branch 5 (medium stem outer-right spray)
        [5, 0.64, [0.26, 0.24, 0.88], 0.84, 'dustyRose', false],
        [5, 0.96, [0.36, 0.22, 0.8], 0.94, 'bougainvilleaPink', true],
        // Branch 6 (medium stem upper-left spray)
        [6, 0.76, [-0.22, 0.26, 0.9], 0.88, 'softMagenta', true],
      ];

      branchClusterSpecs.forEach(
        ([bIdx, u, aim, scale, shade, includeInner], idx) => {
          const b = branches[bIdx];
          addCluster(
            b.node.curve,
            u,
            new THREE.Vector3(aim[0], aim[1], aim[2]),
            scale,
            shade,
            b.startSec + u * b.durationSec + 0.2,
            31 + idx * 7,
            includeInner
          );
        }
      );
    };

    let disposed = false;
    const petalImg = new Image();
    petalImg.src = realPetalSrc;

    const initRealTextures = () => {
      if (disposed) return;
      bractTextures = createRealBractTextureSets(petalImg);
      populateClusters(bractTextures);
<<<<<<< HEAD
      renderer.compile(scene, camera);
=======
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
    };

    if (petalImg.complete && petalImg.naturalWidth > 0) {
      initRealTextures();
    } else {
      petalImg.onload = initRealTextures;
      petalImg.onerror = () => {
        if (disposed) return;
        bractTextures = {
          bougainvilleaPink: createBractTextureSet('bougainvilleaPink', 101),
          fuchsia: createBractTextureSet('fuchsia', 211),
          dustyRose: createBractTextureSet('dustyRose', 307),
          softMagenta: createBractTextureSet('softMagenta', 419),
        };
        populateClusters(bractTextures);
      };
    }

    // Responsive camera framing for Desktop, Tablet, and Mobile
    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;

      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        camera.position.set(0.35, -0.15, 9.8);
        plantRoot.scale.setScalar(0.88);
        plantRoot.position.set(0.15, -0.15, 0);
      } else {
        camera.position.set(0.38, 0.05, 9.75);
        plantRoot.scale.setScalar(1.0);
        plantRoot.position.set(0.05, 0.0, 0);
      }
      camera.lookAt(camera.position.x * 0.45, camera.position.y, 0);
      camera.updateProjectionMatrix();
    };

    resize();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(container);
    } else {
      window.addEventListener('resize', resize);
    }

    // Subtle interactive pointer parallax
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      pointer.targetX = (e.clientX / vw - 0.5) * 2;
      pointer.targetY = (e.clientY / vh - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let growthSeconds = prefersReducedMotion || instantRef.current ? 10 : 0;
    let prevTs: number | null = null;
    let totalTime = 0;
    let rafId = 0;

<<<<<<< HEAD
    // Pre-compile WebGL shaders once upfront so reveal frames never stall
    renderer.compile(scene, camera);

    const animate = (ts: number) => {
      if (disposed) {
        rafId = 0;
        return;
      }

      const isVisible =
        prefersReducedMotion || instantRef.current || startGrowthRef.current;

      if (!isVisible) {
        rafId = 0;
        prevTs = null;
        return;
      }

      if (prevTs === null) prevTs = ts;
      const dt = Math.min(0.033, Math.max(0.001, (ts - prevTs) / 1000));
=======
    const animate = (ts: number) => {
      if (prevTs === null) prevTs = ts;
      const dt = Math.min(0.05, (ts - prevTs) / 1000);
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
      prevTs = ts;
      totalTime += dt;

      if (prefersReducedMotion || instantRef.current) {
        growthSeconds = 10;
      } else if (startGrowthRef.current && growthSeconds < 10) {
        // Growth advances smoothly once triggered and stays at full bloom without resetting
        growthSeconds = Math.min(10, growthSeconds + dt);
      }

      const g = growthSeconds;
      const windFactor = prefersReducedMotion
        ? 0
        : THREE.MathUtils.clamp((g - 0.5) / 3.5, 0.15, 1);

      // Update primary & companion stems and branches monotonically
      mainStem.update(g / MAIN_STEM_DURATION);
      secondaryStem.update((g - SECONDARY_STEM_START) / SECONDARY_STEM_DURATION);
      for (const b of branches) {
        b.node.update((g - b.startSec) / b.durationSec);
      }

      // Unfold leaves & add gentle ambient breeze
      for (const leaf of leaves) {
        leaf.node.update(
          (g - leaf.startSec) / leaf.durationSec,
          totalTime,
          windFactor
        );
      }

      // Bloom bougainvillea clusters sequentially
      for (const cluster of clusters) {
        cluster.node.update(
          (g - cluster.startSec) / cluster.durationSec,
          totalTime,
          windFactor
        );
      }

      // Gentle cursor response & ambient breeze sway on the full botanical branch
      pointer.x += (pointer.targetX - pointer.x) * Math.min(1, dt * 3.5);
      pointer.y += (pointer.targetY - pointer.y) * Math.min(1, dt * 3.5);

      const baseWindZ = prefersReducedMotion ? 0 : Math.sin(totalTime * 0.72) * 0.022 * windFactor;
      const baseWindX = prefersReducedMotion ? 0 : Math.cos(totalTime * 0.58) * 0.016 * windFactor;

      swayPivot.rotation.z = baseWindZ - pointer.x * 0.045;
      swayPivot.rotation.x = baseWindX + pointer.y * 0.032;
      swayPivot.rotation.y = pointer.x * 0.075;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

<<<<<<< HEAD
    wakeLoopRef.current = () => {
      if (!disposed && !rafId) {
        prevTs = null;
        rafId = requestAnimationFrame(animate);
      }
    };

    if (prefersReducedMotion || instantRef.current || startGrowthRef.current) {
      rafId = requestAnimationFrame(animate);
    } else {
      renderer.render(scene, camera);
    }

    return () => {
      disposed = true;
      wakeLoopRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
=======
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
      window.removeEventListener('pointermove', handlePointerMove);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);

      mainStem.dispose();
      secondaryStem.dispose();
      branches.forEach((b) => b.node.dispose());
      leaves.forEach((l) => l.node.dispose());
      clusters.forEach((c) => c.node.dispose());

      stemTex.dispose();
      if (bractTextures) {
        const disposedAlphaBump = new Set<THREE.Texture>();
        Object.values(bractTextures).forEach((t) => {
          t.map.dispose();
          if (!disposedAlphaBump.has(t.bumpMap)) {
            t.bumpMap.dispose();
            disposedAlphaBump.add(t.bumpMap);
          }
          if (!disposedAlphaBump.has(t.alphaMap)) {
            t.alphaMap.dispose();
            disposedAlphaBump.add(t.alphaMap);
          }
        });
      }
      leafTextures.forEach((t) => {
        t.map.dispose();
        t.bumpMap.dispose();
        t.alphaMap.dispose();
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [growthRunId]);

  return (
    <div
      ref={containerRef}
      className="bougainvillea-3d"
      aria-hidden="true"
    />
  );
}
