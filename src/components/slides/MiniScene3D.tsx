import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ArrowLeftRight, Eye, EyeOff, ExternalLink, RotateCcw } from 'lucide-react';
import type {
  Ch1DashboardTarget,
  Ch2DashboardTarget,
  DashboardTarget,
  SlideEmbed3DKind,
  SlideExampleCh2Scene3D,
  SlideExampleCh2Variant,
  SlideExampleScene3D,
} from '../../slides/slideTypes';
import type { SlideLang } from '../../slides/inkUtils';
import type {
  AxisName,
  CylindersState,
  PlanesState,
  QuadricsState,
  TranslationState,
  Vec3Tuple,
} from '../../types';
import { BOX_LIMIT, mathVecToThree } from '../../math/coords';
import { fmtNum } from '../../math/latex';
import { computeQuadricTrace } from '../../math/traces';
import {
  addAngleSector,
  addAxesSet,
  addLabeledSphere,
  addParallelepiped,
  addPolyline,
  addRightAngleMarker,
  addSolidVectorArrow,
  addThickCurve,
  disposeObject3D,
  makeTextSprite,
} from '../sceneHelpers';
import { renderChapter1Scene } from '../sceneCh1';
import { renderChapter2Scene } from '../sceneCh2';
import { getCh2ConceptDashboardTarget } from '../../slides/ch2SlidesData';

export type MiniSceneFrameSize = 'sm' | 'md' | 'lg';

interface MiniScene3DProps {
  embed?: SlideEmbed3DKind;
  customScene?: SlideExampleScene3D;
  customCh2?: SlideExampleCh2Scene3D;
  hintTh?: string;
  compact?: boolean;
  aboveInk?: boolean;
  lang?: SlideLang;
  frameSize?: MiniSceneFrameSize;
  onChangeFrameSize?: (next: MiniSceneFrameSize) => void;
  onOpenDashboard?: () => void;
  onOpenDashboardTarget?: (target: DashboardTarget) => void;
}

const DEFAULT_ISO: Vec3Tuple = [8.2, 8.2, 6.2];
const COMPACT_ISO: Vec3Tuple = [9.8, 9.8, 7.4];

interface ConceptBaseOptions {
  plotStep: 1 | 2 | 3;
  plotOctNeg: boolean;
  slideProgress: number;
  arithOp: 'add' | 'sub';
  projObtuse: boolean;
  crossFlip: boolean;
  coplanar: boolean;
  lineT: number;
}

type Ch1EmbedKind =
  | 'plot_point'
  | 'arithmetic'
  | 'dir_angles'
  | 'projection'
  | 'cross'
  | 'triple'
  | 'line3d';

function isCh1Embed(embed?: SlideEmbed3DKind): embed is Ch1EmbedKind {
  return (
    embed === 'plot_point' ||
    embed === 'arithmetic' ||
    embed === 'dir_angles' ||
    embed === 'projection' ||
    embed === 'cross' ||
    embed === 'triple' ||
    embed === 'line3d'
  );
}

const DEFAULT_PLANES: PlanesState = {
  a: 2,
  b: 3,
  c: 2,
  d: 6,
  showRefPlane: true,
  showNormal: true,
  showIntercepts: true,
  showCoordTraces: true,
};

const DEFAULT_CYLINDERS: CylindersState = {
  type: 'elliptic',
  missingAxis: 'z',
  hyperbolicSign: 1,
  a: 2,
  b: 1.2,
  c: 0,
  extrusionLength: 7,
  isAnimatingExtrusion: false,
  showGeneratingCurve: true,
  showRulings: true,
  quizMode: false,
  quizRevealed: false,
};

const DEFAULT_QUADRICS: QuadricsState = {
  mode: 'ellipsoid',
  symmetryAxis: 'z',
  paraboloidSign: 1,
  a: 2,
  b: 1.5,
  c: 2.5,
  morphD: 1,
  slicingEnabled: true,
  slicePlane: 'z',
  sliceK: 1.2,
  quizMode: false,
  quizRevealed: false,
};

const DEFAULT_TRANSLATION: TranslationState = {
  surfaceType: 'elliptic_cylinder',
  symmetryAxis: 'y',
  paraboloidSign: 1,
  x0: 2,
  y0: 0,
  z0: -3,
  a: 1.8,
  b: 1.8,
  c: 1.8,
  showGhost: true,
  showShiftedAxes: true,
  quizMode: false,
  quizRevealed: false,
};

function buildCh2VariantTarget(variant: SlideExampleCh2Variant): Ch2DashboardTarget {
  if (variant.kind === 'planes') {
    return { tab: 'planes', patch: { ...DEFAULT_PLANES, ...variant.planes } };
  }
  if (variant.kind === 'cylinders') {
    return { tab: 'cylinders', patch: { ...DEFAULT_CYLINDERS, ...variant.cylinders } };
  }
  if (variant.kind === 'quadrics') {
    return { tab: 'quadrics', patch: { ...DEFAULT_QUADRICS, ...variant.quadrics } };
  }
  return { tab: 'translation', patch: { ...DEFAULT_TRANSLATION, ...variant.translation } };
}

const EMBED_TAB_MAP: Record<
  Ch1EmbedKind,
  'coords_vec' | 'arithmetic' | 'dot_proj' | 'cross_triple' | 'lines3d'
> = {
  plot_point: 'coords_vec',
  arithmetic: 'arithmetic',
  dir_angles: 'dot_proj',
  projection: 'dot_proj',
  cross: 'cross_triple',
  triple: 'cross_triple',
  line3d: 'lines3d',
};

function buildConceptInputs(embed: Ch1EmbedKind, opts: ConceptBaseOptions) {
  return {
    coordsVec: {
      subMode: 'single_point' as const,
      plotStep: opts.plotStep,
      showPlaneProjections: false,
      showPlaneXY: false,
      showPlaneXZ: false,
      showPlaneYZ: false,
      highlightOctant: false,
      p1: [0, 0, 0] as Vec3Tuple,
      p2: (opts.plotOctNeg ? [-2, 3, 2] : [2, 3, 2]) as Vec3Tuple,
      showCoordBox: true,
      showPositionVec: false,
      showUnitVec: false,
    },
    arithmetic: {
      u: [2, 0.5, 1] as Vec3Tuple,
      v: [0.5, 2.5, 1.5] as Vec3Tuple,
      scalarK: 1.5,
      operation: opts.arithOp,
      slideProgress: opts.slideProgress,
      showParallelogram: true,
    },
    dotProj: {
      subMode: (embed === 'dir_angles' ? 'dir_angles' : 'dot_proj') as 'dot_proj' | 'dir_angles',
      u: (opts.projObtuse ? [-1.5, 2, 2] : [2, 3, 2]) as Vec3Tuple,
      v: [3, 1, 0] as Vec3Tuple,
      showProjection: true,
      showAngleArc: true,
    },
    crossTriple: {
      subMode: (embed === 'triple' ? 'triple' : 'cross') as 'cross' | 'triple',
      u: (embed === 'triple' ? [2, 0, 0] : [2, 1, 0]) as Vec3Tuple,
      v: (embed === 'triple' ? [0, 2, 0] : [0, 2, 1.5]) as Vec3Tuple,
      w: (opts.coplanar ? [1.5, 1.5, 0] : [0.5, 0.5, 2.5]) as Vec3Tuple,
      reverseOrder: opts.crossFlip,
      showAreaOrVolume: true,
      showTriangle: false,
    },
    lines3d: {
      inputMode: 'point_dir' as const,
      p0: [1, -1, 1] as Vec3Tuple,
      dir: [1, 2, 0.5] as Vec3Tuple,
      p2: [2, 2, 2] as Vec3Tuple,
      t: opts.lineT,
      isAnimatingT: false,
      showPositionVectors: true,
    },
  };
}

function buildConceptTarget(embed: Ch1EmbedKind, opts: ConceptBaseOptions): Ch1DashboardTarget {
  const inputs = buildConceptInputs(embed, opts);
  const tab = EMBED_TAB_MAP[embed];
  if (tab === 'coords_vec') return { tab, patch: inputs.coordsVec };
  if (tab === 'arithmetic') return { tab, patch: inputs.arithmetic };
  if (tab === 'dot_proj') return { tab, patch: inputs.dotProj };
  if (tab === 'cross_triple') return { tab, patch: inputs.crossTriple };
  return { tab: 'lines3d', patch: inputs.lines3d };
}

export function MiniScene3D({
  embed,
  customScene,
  customCh2,
  hintTh,
  compact = false,
  aboveInk = false,
  lang = 'th',
  frameSize,
  onChangeFrameSize,
  onOpenDashboard,
  onOpenDashboardTarget,
}: MiniScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const contentGroupRef = useRef<THREE.Group | null>(null);

  // Interactive mini-controls tailored per Ch.1 embed
  const [plotStep, setPlotStep] = useState<1 | 2 | 3>(3);
  const [plotOctNeg, setPlotOctNeg] = useState(false);
  const [slideProgress, setSlideProgress] = useState(1);
  const [arithOp, setArithOp] = useState<'add' | 'sub'>('add');
  const [projObtuse, setProjObtuse] = useState(false);
  const [crossFlip, setCrossFlip] = useState(false);
  const [coplanar, setCoplanar] = useState(false);
  const [lineT, setLineT] = useState(1);

  // Interactive mini-controls for Ch.2 concept & example scenes
  const [ch2Revealed, setCh2Revealed] = useState(() => !(customCh2?.defaultHidden ?? false));
  const [ch2VariantIdx, setCh2VariantIdx] = useState(0);
  const [ch2PlaneIdx, setCh2PlaneIdx] = useState(0);
  const [ch2GalleryMode, setCh2GalleryMode] = useState<QuadricsState['mode']>('ellipsoid');
  const [ch2Axis, setCh2Axis] = useState<AxisName>('z');
  const [ch2SliceK, setCh2SliceK] = useState<number>(() =>
    embed === 'ch2_hyperboloid2' ? 2.2 : embed === 'ch2_paraboloid' ? 2.0 : 1.2,
  );
  const [ch2ParaboloidSign, setCh2ParaboloidSign] = useState<1 | -1>(1);
  const [ch2CylType, setCh2CylType] = useState<'elliptic' | 'parabolic' | 'hyperbolic'>('elliptic');
  const [ch2ShowGhost, setCh2ShowGhost] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8fafc);

    const w = container.clientWidth || 400;
    const h = container.clientHeight || 300;
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 150);
    camera.position.copy(mathVecToThree(DEFAULT_ISO));
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 4;
    controls.maxDistance = 24;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    controls.target.set(0, 0, 0);
    controls.update();
    controlsRef.current = controls;

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x334155, 0.6));
    const dir = new THREE.DirectionalLight(0xffffff, 0.9);
    dir.position.set(10, 14, 10);
    scene.add(dir);

    const grid = new THREE.GridHelper(8, 8, 0xcbd5e1, 0xe2e8f0);
    grid.position.y = -0.002;
    scene.add(grid);

    const axesGroup = new THREE.Group();
    addAxesSet(axesGroup, [0, 0, 0], 4.5, 3.8, false, false);
    scene.add(axesGroup);

    const contentGroup = new THREE.Group();
    scene.add(contentGroup);
    contentGroupRef.current = contentGroup;

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nw = Math.max(80, entry.contentRect.width);
        const nh = Math.max(80, entry.contentRect.height);
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.copy(mathVecToThree(compact ? COMPACT_ISO : DEFAULT_ISO));
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  }, [compact]);

  useEffect(() => {
    const group = contentGroupRef.current;
    if (!group) return;
    while (group.children.length > 0) {
      const ch = group.children[0];
      group.remove(ch);
      disposeObject3D(ch);
    }

    if (customScene) {
      let maxAbs = 0;
      const vecs = customScene.vectors ?? [];
      const pts = customScene.points ?? [];
      const lines = customScene.lines ?? [];
      const tri = customScene.triangle;

      for (const item of vecs) {
        const o = item.origin ?? [0, 0, 0];
        for (let k = 0; k < 3; k += 1) {
          maxAbs = Math.max(maxAbs, Math.abs(o[k]), Math.abs(o[k] + item.vec[k]));
        }
      }
      for (const p of pts) {
        for (let k = 0; k < 3; k += 1) {
          maxAbs = Math.max(maxAbs, Math.abs(p.pos[k]));
        }
      }
      for (const l of lines) {
        for (let k = 0; k < 3; k += 1) {
          maxAbs = Math.max(maxAbs, Math.abs(l.point[k]));
        }
      }
      if (tri) {
        for (const v of tri) {
          for (let k = 0; k < 3; k += 1) {
            maxAbs = Math.max(maxAbs, Math.abs(v[k]));
          }
        }
      }

      const scale = maxAbs > 4.0 ? 3.8 / maxAbs : 1;
      const sv = (t: [number, number, number]): Vec3Tuple => [t[0] * scale, t[1] * scale, t[2] * scale];

      const scaledVecs: Vec3Tuple[] = vecs.map((item) => {
        const o: Vec3Tuple = item.origin ? sv(item.origin) : [0, 0, 0];
        const v: Vec3Tuple = sv(item.vec);
        addSolidVectorArrow(group, o, v, item.color, item.label, false, {
          opacity: item.opacity ?? 1,
          shaftRadius: compact ? 0.056 : 0.048,
          labelScale: compact ? 0.52 : 0.46,
          labelMidpoint: true,
        });
        return v;
      });

      for (const p of pts) {
        addLabeledSphere(group, sv(p.pos), p.color, p.label, false, 0.12, compact ? 0.42 : 0.36);
      }

      for (const l of lines) {
        const p0 = sv(l.point);
        const len = Math.hypot(l.dir[0], l.dir[1], l.dir[2]) || 1;
        const u: Vec3Tuple = [l.dir[0] / len, l.dir[1] / len, l.dir[2] / len];
        const span = 4.0;
        const a: Vec3Tuple = [p0[0] - span * u[0], p0[1] - span * u[1], p0[2] - span * u[2]];
        const b: Vec3Tuple = [p0[0] + span * u[0], p0[1] + span * u[1], p0[2] + span * u[2]];
        addThickCurve(group, [a, b], l.color, 0.032);
        addLabeledSphere(group, p0, l.color, undefined, false, 0.09);
        const lineLabel = lang === 'en' ? (l.labelEn ?? l.label) : l.label;
        if (lineLabel) {
          const sp = makeTextSprite(lineLabel, l.color, 'halo', compact ? 0.48 : 0.42);
          const lp = mathVecToThree([p0[0] + 2.2 * u[0], p0[1] + 2.2 * u[1], p0[2] + 2.2 * u[2]]);
          sp.position.copy(lp).add(new THREE.Vector3(0.24, 0.28, 0));
          group.add(sp);
        }
      }

      if (tri) {
        const [ta, tb, tc] = tri.map((v) => mathVecToThree(sv(v)));
        const geom = new THREE.BufferGeometry().setFromPoints([ta, tb, tc]);
        geom.computeVertexNormals();
        const mat = new THREE.MeshBasicMaterial({
          color: '#10b981',
          transparent: true,
          opacity: 0.24,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        group.add(new THREE.Mesh(geom, mat));
        const sTri = tri.map(sv);
        addPolyline(group, [sTri[0], sTri[1], sTri[2], sTri[0]], '#059669', 0.9);
      }

      if (customScene.showParallelepiped && scaledVecs.length >= 3) {
        addParallelepiped(group, scaledVecs[0], scaledVecs[1], scaledVecs[2], '#0ea5e9');
      }
      if (customScene.showAngle && scaledVecs.length >= 2) {
        addAngleSector(
          group,
          [0, 0, 0],
          scaledVecs[0],
          scaledVecs[1],
          1.35,
          '#f59e0b',
          customScene.angleLabel ?? 'θ',
          false,
        );
      }
      if (customScene.showRightAngle && scaledVecs.length >= 2) {
        addRightAngleMarker(group, [0, 0, 0], scaledVecs[0], scaledVecs[1], 0.85, '#e11d48');
      }
      return;
    }

    if (customCh2) {
      if (!ch2Revealed) {
        return;
      }
      const variants = customCh2.variants;
      const activeVar = variants[Math.min(ch2VariantIdx, Math.max(0, variants.length - 1))];
      if (!activeVar) return;
      renderChapter2Scene(group, {
        activeTab: activeVar.kind,
        planes: { ...DEFAULT_PLANES, ...activeVar.planes },
        cylinders: { ...DEFAULT_CYLINDERS, ...activeVar.cylinders },
        quadrics: { ...DEFAULT_QUADRICS, ...activeVar.quadrics },
        translation: { ...DEFAULT_TRANSLATION, ...activeVar.translation },
        darkMode: false,
        limit: Math.min(BOX_LIMIT, 4.2),
      });
      return;
    }

    if (!embed) return;

    if (isCh1Embed(embed)) {
      const baseInputs = buildConceptInputs(embed, {
        plotStep,
        plotOctNeg,
        slideProgress,
        arithOp,
        projObtuse,
        crossFlip,
        coplanar,
        lineT,
      });

      renderChapter1Scene(group, {
        ch1Tab: EMBED_TAB_MAP[embed],
        ...baseInputs,
        darkMode: false,
      });
      return;
    }

    const ch2PlanePresets: PlanesState[] = [
      { ...DEFAULT_PLANES, a: 6, b: 3, c: 2, d: 6, showRefPlane: false },
      { ...DEFAULT_PLANES, a: 1, b: 0, c: 0, d: 2, showRefPlane: true },
      { ...DEFAULT_PLANES, a: 0, b: 1, c: 0, d: 2, showRefPlane: true },
      { ...DEFAULT_PLANES, a: 0, b: 0, c: 1, d: 2, showRefPlane: true },
      { ...DEFAULT_PLANES, a: 1, b: -1, c: 0, d: 0, showRefPlane: false },
    ];

    if (embed === 'ch2_planes') {
      renderChapter2Scene(group, {
        activeTab: 'planes',
        planes: ch2PlanePresets[ch2PlaneIdx] ?? ch2PlanePresets[0],
        cylinders: DEFAULT_CYLINDERS,
        quadrics: DEFAULT_QUADRICS,
        translation: DEFAULT_TRANSLATION,
        darkMode: false,
        limit: 4.0,
      });
    } else if (embed === 'ch2_cylinder') {
      renderChapter2Scene(group, {
        activeTab: 'cylinders',
        planes: DEFAULT_PLANES,
        cylinders: {
          ...DEFAULT_CYLINDERS,
          type: ch2CylType,
          missingAxis: ch2Axis,
          a: ch2CylType === 'parabolic' ? 0.5 : 1.8,
          b: 1.2,
          c: ch2CylType === 'parabolic' ? -0.5 : 0,
        },
        quadrics: DEFAULT_QUADRICS,
        translation: DEFAULT_TRANSLATION,
        darkMode: false,
        limit: 4.0,
      });
    } else if (embed === 'ch2_translation') {
      renderChapter2Scene(group, {
        activeTab: 'translation',
        planes: DEFAULT_PLANES,
        cylinders: DEFAULT_CYLINDERS,
        quadrics: DEFAULT_QUADRICS,
        translation: { ...DEFAULT_TRANSLATION, showGhost: ch2ShowGhost },
        darkMode: false,
        limit: 3.6,
      });
    } else {
      const mode: QuadricsState['mode'] =
        embed === 'ch2_quadric_gallery'
          ? ch2GalleryMode
          : embed === 'ch2_ellipsoid'
            ? 'ellipsoid'
            : embed === 'ch2_hyperboloid1'
              ? 'hyperboloid_1'
              : embed === 'ch2_hyperboloid2'
                ? 'hyperboloid_2'
                : embed === 'ch2_cone'
                  ? 'cone'
                  : embed === 'ch2_paraboloid'
                    ? 'elliptic_paraboloid'
                    : 'hyperbolic_paraboloid';
      const quadState: QuadricsState = {
        ...DEFAULT_QUADRICS,
        mode,
        symmetryAxis: ch2Axis,
        paraboloidSign: mode === 'hyperbolic_paraboloid' ? -1 : ch2ParaboloidSign,
        a: 1.8,
        b: 1.4,
        c: mode === 'ellipsoid' ? 2.4 : 1.7,
        slicingEnabled: embed !== 'ch2_quadric_gallery',
        slicePlane: ch2Axis,
        sliceK: ch2SliceK,
      };
      renderChapter2Scene(group, {
        activeTab: 'quadrics',
        planes: DEFAULT_PLANES,
        cylinders: DEFAULT_CYLINDERS,
        quadrics: quadState,
        translation: DEFAULT_TRANSLATION,
        traceResult: computeQuadricTrace(quadState),
        darkMode: false,
        limit: 4.0,
      });
    }
  }, [
    embed,
    customScene,
    customCh2,
    compact,
    lang,
    plotStep,
    plotOctNeg,
    slideProgress,
    arithOp,
    projObtuse,
    crossFlip,
    coplanar,
    lineT,
    ch2Revealed,
    ch2VariantIdx,
    ch2PlaneIdx,
    ch2GalleryMode,
    ch2Axis,
    ch2SliceK,
    ch2ParaboloidSign,
    ch2CylType,
    ch2ShowGhost,
  ]);

  const activeCh2Variant = customCh2
    ? customCh2.variants[Math.min(ch2VariantIdx, Math.max(0, customCh2.variants.length - 1))]
    : undefined;

  const canOpenDashboard = Boolean(
    onOpenDashboard || (onOpenDashboardTarget && (embed || activeCh2Variant)),
  );
  const handleOpenClick = () => {
    if (onOpenDashboardTarget) {
      if (activeCh2Variant) {
        onOpenDashboardTarget(buildCh2VariantTarget(activeCh2Variant));
        return;
      }
      if (embed && isCh1Embed(embed)) {
        onOpenDashboardTarget(
          buildConceptTarget(embed, {
            plotStep,
            plotOctNeg,
            slideProgress,
            arithOp,
            projObtuse,
            crossFlip,
            coplanar,
            lineT,
          }),
        );
        return;
      }
      if (embed) {
        const ch2Target = getCh2ConceptDashboardTarget(embed);
        if (ch2Target) {
          onOpenDashboardTarget(ch2Target);
          return;
        }
      }
    }
    onOpenDashboard?.();
  };

  const isEn = lang === 'en';
  const resetCam = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.copy(mathVecToThree(compact ? COMPACT_ISO : DEFAULT_ISO));
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  };

  return (
    <div
      data-scene-3d="true"
      className={`relative h-full flex flex-col rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden shadow-inner ${
        aboveInk ? 'z-[25]' : 'z-10'
      }`}
    >
      {/* 3D Canvas */}
      <div className={`relative flex-1 ${compact ? 'min-h-[64px]' : 'min-h-[210px]'}`}>
        <div
          ref={containerRef}
          className="w-full h-full touch-none cursor-grab active:cursor-grabbing"
        />
        <div className="absolute top-2 right-2 flex items-center gap-1 z-10">
          {customCh2 && (
            <button
              type="button"
              onClick={() => setCh2Revealed((v) => !v)}
              title={
                isEn
                  ? ch2Revealed
                    ? 'Hide 3D surface (show blank axes)'
                    : 'Reveal 3D answer surface'
                  : ch2Revealed
                    ? 'ซ่อนรูป 3D (แสดงเฉพาะแกนเปล่า)'
                    : 'แสดงพื้นผิว 3D เฉลย'
              }
              className={`inline-flex items-center gap-1 rounded-lg font-semibold shadow-sm transition ${
                ch2Revealed
                  ? 'bg-emerald-600/95 hover:bg-emerald-700 text-white'
                  : 'bg-amber-500 hover:bg-amber-600 text-white'
              } ${compact ? 'px-1.5 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs sm:text-sm'}`}
            >
              {ch2Revealed ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
              <span>
                {ch2Revealed ? (isEn ? 'Hide 3D' : 'ซ่อน 3D') : isEn ? 'Reveal 3D' : 'แสดงรูป 3D'}
              </span>
            </button>
          )}
          {canOpenDashboard && (
            <button
              type="button"
              onClick={handleOpenClick}
              title={
                isEn
                  ? 'Open this topic & values in full 3D Dashboard'
                  : 'เปิดหัวข้อและค่าตัวอย่างนี้ในหน้า 3D Dashboard เต็มจอ'
              }
              className={`inline-flex items-center gap-1 rounded-lg bg-indigo-600/95 hover:bg-indigo-700 text-white font-semibold shadow-sm transition ${
                compact ? 'px-1.5 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs sm:text-sm'
              }`}
            >
              <ExternalLink className="w-3 h-3" />
              <span>{compact ? 'Dashboard' : isEn ? '3D Dashboard' : 'เปิดใน Dashboard'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={resetCam}
            title={isEn ? 'Reset 3D camera view' : 'รีเซ็ตมุมกล้อง 3 มิติ'}
            className={`inline-flex items-center gap-1 rounded-lg bg-white/90 border border-slate-200 font-semibold text-slate-700 hover:bg-sky-50 shadow-sm ${
              compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs sm:text-sm'
            }`}
          >
            <RotateCcw className="w-3 h-3" /> {isEn ? 'Reset' : 'รีเซ็ตมุม'}
          </button>
        </div>
        <div
          className={`pointer-events-none absolute top-2 left-2 flex items-center gap-2 rounded-lg bg-white/90 border border-slate-200/80 font-bold ${
            compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs sm:text-sm'
          }`}
        >
          <span className="text-rose-600">+x</span>
          <span className="text-emerald-600">+y</span>
          <span className="text-sky-600">+z</span>
        </div>
        {onChangeFrameSize && frameSize && (
          <div
            data-floating-toolbar="true"
            title={isEn ? 'Resize 3D frame (S / M / L)' : 'ย่อ / ขยายขนาดกรอบ 3 มิติ (S / M / L)'}
            className="absolute top-9 left-2 z-10 inline-flex items-center rounded-lg bg-white/90 border border-slate-200/80 p-0.5 shadow-sm"
          >
            {(['sm', 'md', 'lg'] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => onChangeFrameSize(sz)}
                aria-label={isEn ? `3D frame size ${sz.toUpperCase()}` : `ขนาดกรอบ 3D ${sz.toUpperCase()}`}
                className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold transition ${
                  frameSize === sz
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {sz === 'sm' ? 'S' : sz === 'md' ? 'M' : 'L'}
              </button>
            ))}
          </div>
        )}
        {customCh2 && !ch2Revealed && (
          <div className="pointer-events-none absolute inset-x-2 bottom-2 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setCh2Revealed(true)}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/95 hover:bg-amber-600 text-white font-bold text-xs shadow-md transition"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>
                {isEn
                  ? 'Sketch on axes first • Tap to Reveal 3D'
                  : 'ลองสเก็ตช์ก่อน • กดเพื่อแสดงรูป 3D'}
              </span>
            </button>
          </div>
        )}
        {compact && customScene && (
          <div className="pointer-events-none absolute bottom-1.5 left-1.5 right-1.5 flex justify-start">
            <span className="px-2 py-0.5 rounded-md bg-white/85 border border-slate-200/80 text-[10px] text-slate-600 leading-tight truncate max-w-full">
              {hintTh ?? (isEn ? customScene.hintEn : customScene.hintTh) ?? (isEn ? 'Drag to orbit 3D view' : 'ลากหมุนดูรูป 3 มิติ')}
            </span>
          </div>
        )}
      </div>

      {compact && customCh2 && ch2Revealed && customCh2.variants.length > 1 && (
        <div className="shrink-0 border-t border-slate-200 bg-white px-2 py-1.5 flex flex-wrap items-center gap-1 text-[11px]">
          {customCh2.variants.map((v, idx) => (
            <button
              key={v.label}
              type="button"
              onClick={() => setCh2VariantIdx(idx)}
              className={`px-2 py-0.5 rounded-md font-semibold border transition ${
                ch2VariantIdx === idx
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-sky-300'
              }`}
            >
              {isEn ? (v.labelEn ?? v.label) : v.label}
            </button>
          ))}
        </div>
      )}

      {/* Compact Interactive Controls Strip (omitted in compact example mode to save vertical space) */}
      {!compact && (
        <div className="shrink-0 border-t border-slate-200 bg-white px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
        {embed === 'plot_point' && (
          <div className="flex flex-wrap items-center gap-1.5 w-full justify-between">
            <div className="flex items-center gap-1">
              {([1, 2, 3] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setPlotStep(s)}
                  className={`px-2.5 py-1 rounded-lg font-semibold border ${
                    plotStep === s
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {isEn ? `Step ${s}` : `ขั้น ${s}`}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlotOctNeg((v) => !v)}
              className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 font-semibold text-slate-700 hover:border-sky-400"
            >
              {isEn
                ? plotOctNeg
                  ? '(-2,3,2) Octant II'
                  : '(2,3,2) Octant I'
                : plotOctNeg
                  ? '(-2,3,2) อัฐภาค II'
                  : '(2,3,2) อัฐภาค I'}
            </button>
          </div>
        )}

        {embed === 'arithmetic' && (
          <div className="flex items-center gap-2 w-full">
            <div className="flex gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setArithOp('add')}
                className={`px-2.5 py-1 rounded-lg font-semibold border ${
                  arithOp === 'add' ? 'bg-sky-600 text-white border-sky-600' : 'bg-slate-50 border-slate-200'
                }`}
              >
                u + v
              </button>
              <button
                type="button"
                onClick={() => setArithOp('sub')}
                className={`px-2.5 py-1 rounded-lg font-semibold border ${
                  arithOp === 'sub' ? 'bg-sky-600 text-white border-sky-600' : 'bg-slate-50 border-slate-200'
                }`}
              >
                u - v
              </button>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={slideProgress}
              onChange={(e) => setSlideProgress(parseFloat(e.target.value))}
              className="flex-1 h-1.5"
            />
            <span className="font-mono text-xs sm:text-sm font-semibold text-slate-600 shrink-0">
              {isEn ? 'Head-to-Tail' : 'ต่อหาง'} {Math.round(slideProgress * 100)}%
            </span>
          </div>
        )}

        {embed === 'projection' && (
          <div className="flex items-center justify-between w-full gap-2">
            <span className="text-xs sm:text-sm text-slate-500">
              {isEn ? 'Test Angle:' : 'ทดลองมุมฉาย:'}
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setProjObtuse(false)}
                className={`px-2.5 py-1 rounded-lg font-semibold border ${
                  !projObtuse ? 'bg-amber-500 text-white border-amber-500' : 'bg-slate-50 border-slate-200'
                }`}
              >
                {isEn ? 'Acute (u·v > 0)' : 'มุมแหลม (u·v > 0)'}
              </button>
              <button
                type="button"
                onClick={() => setProjObtuse(true)}
                className={`px-2.5 py-1 rounded-lg font-semibold border ${
                  projObtuse ? 'bg-amber-500 text-white border-amber-500' : 'bg-slate-50 border-slate-200'
                }`}
              >
                {isEn ? 'Obtuse (u·v < 0)' : 'มุมป้าน (u·v < 0)'}
              </button>
            </div>
          </div>
        )}

        {embed === 'cross' && (
          <div className="flex items-center justify-between w-full gap-2">
            <span className="text-xs sm:text-sm font-semibold text-rose-700">
              {isEn ? 'Showing:' : 'แสดง:'} {crossFlip ? 'v × u' : 'u × v'}
            </span>
            <button
              type="button"
              onClick={() => setCrossFlip((f) => !f)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              {isEn ? 'Swap' : 'สลับ'} {crossFlip ? 'v × u → u × v' : 'u × v → v × u'}
            </button>
          </div>
        )}

        {embed === 'triple' && (
          <div className="flex items-center justify-between w-full gap-2">
            <span className="text-xs sm:text-sm text-slate-600 font-semibold">
              {isEn
                ? coplanar
                  ? 'Coplanar (V = 0)'
                  : 'Parallelepiped (V = 10)'
                : coplanar
                  ? 'ระนาบเดียวกัน (V = 0)'
                  : 'กล่อง 3 มิติ (V = 10)'}
            </span>
            <button
              type="button"
              onClick={() => setCoplanar((c) => !c)}
              className="px-2.5 py-1 rounded-lg border border-violet-300 bg-violet-50 text-violet-800 font-semibold hover:bg-violet-100"
            >
              {isEn
                ? coplanar
                  ? 'Restore Box V ≠ 0'
                  : 'Test V = 0 (Coplanar)'
                : coplanar
                  ? 'กลับเป็นกล่อง V ≠ 0'
                  : 'ทดสอบ V = 0 (Coplanar)'}
            </button>
          </div>
        )}

        {embed === 'line3d' && (
          <div className="flex items-center gap-2 w-full">
            <span className="font-semibold text-amber-700 shrink-0">t = {fmtNum(lineT)}</span>
            <input
              type="range"
              min={-2}
              max={2}
              step={0.1}
              value={lineT}
              onChange={(e) => setLineT(parseFloat(e.target.value))}
              className="flex-1 h-1.5"
            />
            <button
              type="button"
              onClick={() => setLineT(0)}
              className="px-2.5 py-0.5 rounded-lg border border-slate-200 bg-slate-50 font-semibold text-xs sm:text-sm"
            >
              t=0 (P₀)
            </button>
          </div>
        )}

        {embed === 'dir_angles' && hintTh && (
          <div className="text-xs sm:text-sm text-slate-600">{hintTh}</div>
        )}

        {embed === 'ch2_planes' && (
          <div className="flex flex-wrap items-center gap-1 w-full">
            {['6x+3y+2z=6', 'x=2', 'y=2', 'z=2', 'y=x'].map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                onClick={() => setCh2PlaneIdx(idx)}
                className={`px-2 py-1 rounded-lg text-xs font-semibold border ${
                  ch2PlaneIdx === idx
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        )}

        {embed === 'ch2_quadric_gallery' && (
          <div className="flex flex-wrap items-center gap-1 w-full">
            {(
              [
                { id: 'ellipsoid', label: 'Ellipsoid' },
                { id: 'hyperboloid_1', label: '1-Sheet' },
                { id: 'hyperboloid_2', label: '2-Sheets' },
                { id: 'cone', label: 'Cone' },
                { id: 'elliptic_paraboloid', label: 'Paraboloid' },
                { id: 'hyperbolic_paraboloid', label: 'Saddle' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCh2GalleryMode(opt.id)}
                className={`px-2 py-1 rounded-lg text-xs font-semibold border ${
                  ch2GalleryMode === opt.id
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {(embed === 'ch2_ellipsoid' ||
          embed === 'ch2_hyperboloid1' ||
          embed === 'ch2_hyperboloid2' ||
          embed === 'ch2_cone' ||
          embed === 'ch2_paraboloid' ||
          embed === 'ch2_saddle') && (
          <div className="flex flex-wrap items-center gap-2 w-full">
            {embed !== 'ch2_ellipsoid' && (
              <div className="flex items-center gap-1 shrink-0">
                {(['x', 'y', 'z'] as const).map((ax) => (
                  <button
                    key={ax}
                    type="button"
                    onClick={() => setCh2Axis(ax)}
                    className={`px-2 py-0.5 rounded-md font-mono text-xs font-bold border ${
                      ch2Axis === ax
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {ax}
                  </button>
                ))}
              </div>
            )}
            {embed === 'ch2_paraboloid' && (
              <button
                type="button"
                onClick={() => setCh2ParaboloidSign((s) => (s === 1 ? -1 : 1))}
                className="px-2 py-0.5 rounded-md text-xs font-bold border border-amber-300 bg-amber-50 text-amber-800 shrink-0"
              >
                {ch2ParaboloidSign === 1 ? 'c > 0' : 'c < 0'}
              </button>
            )}
            <span className="font-mono text-xs font-bold text-amber-700 shrink-0">
              {ch2Axis} = {fmtNum(ch2SliceK)}
            </span>
            <input
              type="range"
              min={-3.2}
              max={3.2}
              step={0.1}
              value={ch2SliceK}
              onChange={(e) => setCh2SliceK(parseFloat(e.target.value))}
              className="flex-1 min-w-[80px] h-1.5"
            />
          </div>
        )}

        {embed === 'ch2_cylinder' && (
          <div className="flex flex-wrap items-center justify-between gap-1.5 w-full">
            <div className="flex items-center gap-1">
              {(
                [
                  { id: 'elliptic', th: 'วงรี', en: 'Elliptic' },
                  { id: 'hyperbolic', th: 'ไฮเพอร์โบลา', en: 'Hyperbolic' },
                  { id: 'parabolic', th: 'พาราโบลา', en: 'Parabolic' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCh2CylType(opt.id)}
                  className={`px-2 py-0.5 rounded-lg text-xs font-semibold border ${
                    ch2CylType === opt.id
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {isEn ? opt.en : opt.th}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[11px] text-slate-500">{isEn ? 'Axis:' : 'แกน:'}</span>
              {(['x', 'y', 'z'] as const).map((ax) => (
                <button
                  key={ax}
                  type="button"
                  onClick={() => setCh2Axis(ax)}
                  className={`px-1.5 py-0.5 rounded-md font-mono text-xs font-bold border ${
                    ch2Axis === ax
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {ax}
                </button>
              ))}
            </div>
          </div>
        )}

        {embed === 'ch2_translation' && (
          <div className="flex items-center justify-between w-full gap-2">
            <span className="text-xs font-semibold text-slate-600">
              {isEn ? "Origin (0,0,0) → O'(2,0,-3)" : "จุดเดิม (0,0,0) → O'(2,0,-3)"}
            </span>
            <button
              type="button"
              onClick={() => setCh2ShowGhost((g) => !g)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                ch2ShowGhost
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              {isEn ? 'Ghost Surface' : 'รูปเดิมเปรียบเทียบ'}
            </button>
          </div>
        )}
        </div>
      )}
    </div>
  );
}
