import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Box,
  Camera,
  ChevronDown,
  ChevronUp,
  Compass,
  Crosshair,
  Eye,
  GitCommitHorizontal,
  Grid3X3,
  GripHorizontal,
  Layers,
  Maximize2,
  MessageSquare,
  Minimize2,
  Moon,
  Move3D,
  Navigation,
  PanelLeftClose,
  PanelLeftOpen,
  PlusSquare,
  Presentation,
  RotateCcw,
  RotateCw,
  Shapes,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';
import type {
  ArithmeticState,
  CameraPreset,
  Ch1ModuleTab,
  Ch3ExtremaState,
  Ch3GradientState,
  Ch3LevelCurvesState,
  Ch3LimitsState,
  Ch3ModuleTab,
  Ch3PartialsState,
  ChapterId,
  CoordsVecState,
  CrossTripleState,
  CylindersState,
  DotProjState,
  Lines3DState,
  ModuleTab,
  PlanesState,
  QuadricsState,
  TranslationState,
  ViewerSettings,
} from './types';
import {
  buildCylinderEquationLatex,
  buildCylinderGeneralLatex,
  buildPlaneEquationLatex,
  buildQuadricEquationLatex,
  buildQuadricGeneralLatex,
  buildTranslationEquationsLatex,
  fmtNum,
} from './math/latex';
import {
  CYLINDER_INFO,
  QUADRIC_INFO,
  TRANSLATION_SURFACE_NAMES,
} from './math/presets';
import { computeQuadricTrace } from './math/traces';
import {
  buildLineEquationsLatex,
  fmtPoint,
  fmtVecAngle,
  scalarTriple,
  vecAdd,
  vecAngleDeg,
  vecCross,
  vecDot,
  vecNorm,
  vecProj,
  vecScale,
  vecSub,
} from './math/vectors';
import {
  EXTREMA_PRESETS,
  LIMIT_FUNCS,
  MULTIVAR_FUNCS,
  classifySecondDeriv,
} from './math/multivar';
import { KaTeX } from './components/KaTeX';
import { Scene3D } from './components/Scene3D';
import { Trace2DCard } from './components/Trace2DCard';
import { Contour2DCard } from './components/Contour2DCard';
import { VersionBadge } from './components/VersionBadge';
import { FEEDBACK_FORM_URL } from './data/changelog';
import { CloudSyncButton } from './components/CloudSyncButton';
import { PlanesPanel } from './components/panels/PlanesPanel';
import { CylindersPanel } from './components/panels/CylindersPanel';
import { QuadricsPanel } from './components/panels/QuadricsPanel';
import { TranslationPanel } from './components/panels/TranslationPanel';
import { CoordsVecPanel } from './components/panels/ch1/CoordsVecPanel';
import { ArithmeticPanel } from './components/panels/ch1/ArithmeticPanel';
import { DotProjPanel } from './components/panels/ch1/DotProjPanel';
import { CrossTriplePanel } from './components/panels/ch1/CrossTriplePanel';
import { Lines3DPanel } from './components/panels/ch1/Lines3DPanel';
import { LevelCurvesPanel } from './components/panels/ch3/LevelCurvesPanel';
import { LimitsPanel } from './components/panels/ch3/LimitsPanel';
import { PartialsTangentPanel } from './components/panels/ch3/PartialsTangentPanel';
import { GradientDirPanel } from './components/panels/ch3/GradientDirPanel';
import { ExtremaPanel } from './components/panels/ch3/ExtremaPanel';
import { SlidesDeck } from './components/slides/SlidesDeck';
import { DashboardLaserOverlay } from './components/DashboardLaserOverlay';
import type { DashboardTarget, SlideChapterId } from './slides/slideTypes';
import {
  loadCaptured3DSnapshot,
  persistSlideLang,
  resolveInitialSlideLang,
  saveCaptured3DSnapshot,
  type Captured3DSnapshot,
  type LaserStyle,
  type SlideLang,
} from './slides/inkUtils';

const CH1_TABS: Array<{
  id: Ch1ModuleTab;
  th: string;
  en: string;
  icon: typeof Box;
}> = [
  { id: 'coords_vec', th: '1. พิกัด & เวกเตอร์', en: '1. Vectors', icon: ArrowUpRight },
  { id: 'arithmetic', th: '2. บวก-ลบ-สเกลาร์', en: '2. Arithmetic', icon: PlusSquare },
  { id: 'dot_proj', th: '3. Dot & การฉาย', en: '3. Dot & Proj', icon: Crosshair },
  { id: 'cross_triple', th: '4. Cross & 3 เวกเตอร์', en: '4. Cross & Vol', icon: Sparkles },
  { id: 'lines3d', th: '5. เส้นตรง 3 มิติ', en: '5. 3D Lines', icon: GitCommitHorizontal },
];

const CH2_TABS: Array<{
  id: ModuleTab;
  th: string;
  en: string;
  icon: typeof Box;
}> = [
  { id: 'planes', th: '1. ระนาบ 3 มิติ', en: '1. Planes', icon: Layers },
  { id: 'cylinders', th: '2. ทรงกระบอก', en: '2. Cylinders', icon: Box },
  { id: 'quadrics', th: '3. พื้นผิวกำลังสอง', en: '3. Quadrics', icon: Shapes },
  { id: 'translation', th: '4. การย้ายแกน', en: '4. Translation', icon: Move3D },
];

const CH3_TABS: Array<{
  id: Ch3ModuleTab;
  th: string;
  en: string;
  icon: typeof Box;
}> = [
  { id: 'level_curves', th: '1. เส้นชั้นระดับ', en: '1. Contours', icon: Activity },
  { id: 'limits', th: '2. ลิมิตหลายตัวแปร', en: '2. Limits', icon: Target },
  { id: 'partials_tangent', th: '3. อนุพันธ์ย่อย & สัมผัส', en: '3. Partials', icon: TrendingUp },
  { id: 'gradient_dir', th: '4. เกรเดียนต์ ∇f', en: '4. Gradient', icon: Navigation },
  { id: 'extrema', th: '5. ค่าสุดขีด & อานม้า', en: '5. Extrema', icon: Shapes },
];

export default function App() {
  const [appView, setAppView] = useState<'dashboard' | 'slides'>(() => {
    try {
      const view = new URLSearchParams(window.location.search).get('view')?.toLowerCase();
      if (view === 'slides') return 'slides';
    } catch {
      // Ignore URL parse error
    }
    return 'dashboard';
  });
  const [slideChapter, setSlideChapter] = useState<SlideChapterId>(() => {
    try {
      const ch = new URLSearchParams(window.location.search).get('ch')?.toLowerCase();
      if (ch === '2' || ch === 'ch2') return 'ch2';
    } catch {
      // Ignore URL parse error
    }
    return 'ch1';
  });
  const [slideLang, setSlideLang] = useState<SlideLang>(() => resolveInitialSlideLang());
  const handleChangeSlideLang = useCallback((nextLang: SlideLang) => {
    setSlideLang(nextLang);
    persistSlideLang(nextLang);
  }, []);
  const [activeChapter, setActiveChapter] = useState<ChapterId>('ch1');
  const [ch1Tab, setCh1Tab] = useState<Ch1ModuleTab>('coords_vec');
  const [activeTab, setActiveTab] = useState<ModuleTab>('quadrics');
  const [ch3Tab, setCh3Tab] = useState<Ch3ModuleTab>('level_curves');

  // Chapter 1 state
  const [coordsVec, setCoordsVec] = useState<CoordsVecState>({
    subMode: 'single_point',
    plotStep: 3,
    showPlaneProjections: false,
    showPlaneXY: false,
    showPlaneXZ: false,
    showPlaneYZ: false,
    highlightOctant: false,
    p1: [1, -1, 1],
    p2: [2, 3, 2],
    showCoordBox: true,
    showPositionVec: true,
    showUnitVec: false,
  });

  const [arithmetic, setArithmetic] = useState<ArithmeticState>({
    u: [2, 0.5, 1],
    v: [0.5, 2.5, 1.5],
    scalarK: 1.5,
    operation: 'add',
    slideProgress: 1,
    showParallelogram: true,
  });

  const [dotProj, setDotProj] = useState<DotProjState>({
    subMode: 'dot_proj',
    u: [2, 3, 2],
    v: [3, 1, 0],
    showProjection: true,
    showAngleArc: true,
  });

  const [crossTriple, setCrossTriple] = useState<CrossTripleState>({
    subMode: 'cross',
    u: [2, 1, 0],
    v: [0, 2, 1.5],
    w: [0.5, 0.5, 2.5],
    reverseOrder: false,
    showAreaOrVolume: true,
    showTriangle: false,
  });

  const [lines3d, setLines3d] = useState<Lines3DState>({
    inputMode: 'point_dir',
    p0: [1, -1, 2],
    dir: [1, 2, -1],
    p2: [2, 2, 3],
    t: 1,
    isAnimatingT: false,
    showPositionVectors: true,
    showSecondLine: false,
    p0Second: [1, -3, 2],
    dirSecond: [4, 7, 1],
  });

  // Chapter 3 state
  const [ch3LevelCurves, setCh3LevelCurves] = useState<Ch3LevelCurvesState>({
    funcId: 'gaussian',
    scaleA: 1,
    sliceK: 1.2,
    showSlicePlane: true,
    showContoursOnFloor: true,
  });

  const [ch3Limits, setCh3Limits] = useState<Ch3LimitsState>({
    funcId: 'xy_over_r2',
    pathType: 'line',
    pathParam: 1,
    approachT: 1.2,
    isAnimatingApproach: false,
  });

  const [ch3Partials, setCh3Partials] = useState<Ch3PartialsState>({
    funcId: 'paraboloid_down',
    x0: 1,
    y0: 1,
    showSliceX: true,
    showSliceY: true,
    showTangentPlane: true,
    dx: 0.25,
    dy: 0.25,
  });

  const [ch3Gradient, setCh3Gradient] = useState<Ch3GradientState>({
    funcId: 'gaussian',
    x0: 1,
    y0: 0.5,
    thetaDeg: 35,
    showGradient: true,
    showDirectionalTangent: true,
    showLevelCurve: true,
  });

  const [ch3Extrema, setCh3Extrema] = useState<Ch3ExtremaState>({
    subMode: 'quadratic_test',
    quadA: 0.6,
    quadB: 0,
    quadC: -0.6,
    presetFunc: 'cubic_saddle_min',
  });

  // Chapter 2 state

  const [planes, setPlanes] = useState<PlanesState>({
    a: 2,
    b: 3,
    c: 2,
    d: 6,
    showRefPlane: true,
    showNormal: true,
    showIntercepts: true,
    showCoordTraces: true,
  });

  const [cylinders, setCylinders] = useState<CylindersState>({
    type: 'parabolic',
    missingAxis: 'y',
    hyperbolicSign: 1,
    a: 0.5,
    b: 1.5,
    c: -1,
    extrusionLength: 7,
    isAnimatingExtrusion: false,
    showGeneratingCurve: true,
    showRulings: true,
    quizMode: false,
    quizRevealed: false,
  });

  const [quadrics, setQuadrics] = useState<QuadricsState>({
    mode: 'hyperboloid_1',
    symmetryAxis: 'z',
    paraboloidSign: 1,
    a: 1.5,
    b: 1.5,
    c: 2,
    morphD: 1,
    slicingEnabled: true,
    slicePlane: 'z',
    sliceK: 1.5,
    quizMode: false,
    quizRevealed: false,
  });

  const [translation, setTranslation] = useState<TranslationState>({
    surfaceType: 'ellipsoid',
    symmetryAxis: 'z',
    paraboloidSign: 1,
    x0: 2,
    y0: -1,
    z0: 1,
    a: 2,
    b: 1.5,
    c: 1,
    showGhost: true,
    showShiftedAxes: true,
    quizMode: false,
    quizRevealed: false,
  });

  const [settings, setSettings] = useState<ViewerSettings>({
    darkMode: false,
    presentationMode: false,
    wireframe: false,
    transparent: false,
    showGrid: true,
    autoRotate: false,
  });

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [cameraCommand, setCameraCommand] = useState<{
    preset: CameraPreset;
    seq: number;
  } | null>(null);
  const [sceneWarning, setSceneWarning] = useState<{ th: string; en: string } | null>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (settings.darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [settings.darkMode]);

  // Extrusion length animation in Chapter 2 Tab 2
  useEffect(() => {
    if (
      activeChapter !== 'ch2' ||
      !cylinders.isAnimatingExtrusion ||
      activeTab !== 'cylinders'
    ) {
      return;
    }
    let dir: number | null = null;
    const timer = window.setInterval(() => {
      setCylinders((prev) => {
        if (!prev.isAnimatingExtrusion) return prev;
        if (dir === null) dir = prev.extrusionLength >= 8.8 ? -1 : 1;
        let nextLen = prev.extrusionLength + dir * 0.25;
        if (nextLen >= 9) {
          nextLen = 9;
          dir = -1;
        } else if (nextLen <= 0) {
          nextLen = 0;
          dir = 1;
        }
        return { ...prev, extrusionLength: Math.round(nextLen * 100) / 100 };
      });
    }, 55);
    return () => window.clearInterval(timer);
  }, [activeChapter, cylinders.isAnimatingExtrusion, activeTab]);

  // Parameter t animation in Chapter 1 Tab 5
  useEffect(() => {
    if (
      activeChapter !== 'ch1' ||
      !lines3d.isAnimatingT ||
      ch1Tab !== 'lines3d'
    ) {
      return;
    }
    let dir: number | null = null;
    const timer = window.setInterval(() => {
      setLines3d((prev) => {
        if (!prev.isAnimatingT) return prev;
        if (dir === null) dir = prev.t >= 1.9 ? -1 : 1;
        let nextT = prev.t + dir * 0.08;
        if (nextT >= 2) {
          nextT = 2;
          dir = -1;
        } else if (nextT <= -2) {
          nextT = -2;
          dir = 1;
        }
        return { ...prev, t: Math.round(nextT * 100) / 100 };
      });
    }, 55);
    return () => window.clearInterval(timer);
  }, [activeChapter, lines3d.isAnimatingT, ch1Tab]);

  // Approach animation in Chapter 3 Tab 2
  useEffect(() => {
    if (
      activeChapter !== 'ch3' ||
      !ch3Limits.isAnimatingApproach ||
      ch3Tab !== 'limits'
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setCh3Limits((prev) => {
        if (!prev.isAnimatingApproach) return prev;
        let next = prev.approachT * 0.9;
        if (Math.abs(next) < 0.04) {
          next = prev.approachT >= 0 ? 2 : -2;
        }
        return { ...prev, approachT: Math.round(next * 100) / 100 };
      });
    }, 85);
    return () => window.clearInterval(timer);
  }, [activeChapter, ch3Limits.isAnimatingApproach, ch3Tab]);

  const traceResult = useMemo(() => {
    if (activeChapter !== 'ch2' || activeTab !== 'quadrics' || !quadrics.slicingEnabled) {
      return null;
    }
    return computeQuadricTrace(quadrics);
  }, [activeChapter, activeTab, quadrics]);

  const bannerContent = useMemo(() => {
    if (activeChapter === 'ch1') {
      if (ch1Tab === 'coords_vec') {
        if (coordsVec.subMode === 'single_point') {
          return {
            titleTh: 'พิกัดในปริภูมิ 3 มิติ (พล็อตจุดทีละขั้น)',
            titleEn: 'Point in 3D Space',
            latex: `P = ${fmtPoint(coordsVec.p2)}`,
          };
        }
        const v = vecSub(coordsVec.p2, coordsVec.p1);
        return {
          titleTh: 'พิกัด 3 มิติ & เวกเตอร์ระหว่างจุด',
          titleEn: '3D Coordinates & Vector',
          latex: `\\overrightarrow{P_1P_2} = ${fmtVecAngle(v)}`,
        };
      }
      if (ch1Tab === 'arithmetic') {
        const res =
          arithmetic.operation === 'add'
            ? vecAdd(arithmetic.u, arithmetic.v)
            : arithmetic.operation === 'sub'
              ? vecSub(arithmetic.u, arithmetic.v)
              : vecScale(arithmetic.u, arithmetic.scalarK);
        const expr =
          arithmetic.operation === 'add'
            ? '\\mathbf{u} + \\mathbf{v}'
            : arithmetic.operation === 'sub'
              ? '\\mathbf{u} - \\mathbf{v}'
              : `${fmtNum(arithmetic.scalarK)}\\mathbf{u}`;
        return {
          titleTh: 'พีชคณิตของเวกเตอร์',
          titleEn: 'Vector Arithmetic',
          latex: `${expr} = ${fmtVecAngle(res)}`,
        };
      }
      if (ch1Tab === 'dot_proj') {
        if (dotProj.subMode === 'dir_angles') {
          const a = vecAngleDeg(dotProj.u, [1, 0, 0]);
          const b = vecAngleDeg(dotProj.u, [0, 1, 0]);
          const g = vecAngleDeg(dotProj.u, [0, 0, 1]);
          return {
            titleTh: 'มุมบอกทิศทางของเวกเตอร์',
            titleEn: 'Direction Angles',
            latex:
              a !== null && b !== null && g !== null
                ? `\\alpha = ${fmtNum(a, 1)}^\\circ,\\; \\beta = ${fmtNum(b, 1)}^\\circ,\\; \\gamma = ${fmtNum(g, 1)}^\\circ`
                : '\\mathbf{u} = \\mathbf{0}',
          };
        }
        const dot = vecDot(dotProj.u, dotProj.v);
        const proj = vecProj(dotProj.u, dotProj.v);
        return {
          titleTh: 'ผลคูณจุด & การฉายเชิงตั้งฉาก',
          titleEn: 'Dot Product & Projection',
          latex: proj
            ? `\\mathbf{u}\\cdot\\mathbf{v} = ${fmtNum(dot)},\\quad \\operatorname{proj}_{\\mathbf{v}}\\mathbf{u} = ${fmtVecAngle(proj)}`
            : `\\mathbf{u}\\cdot\\mathbf{v} = ${fmtNum(dot)}`,
        };
      }
      if (ch1Tab === 'cross_triple') {
        if (crossTriple.subMode === 'cross') {
          const a = crossTriple.reverseOrder ? crossTriple.v : crossTriple.u;
          const b = crossTriple.reverseOrder ? crossTriple.u : crossTriple.v;
          const cross = vecCross(a, b);
          const lhs = crossTriple.reverseOrder
            ? '\\mathbf{v}\\times\\mathbf{u}'
            : '\\mathbf{u}\\times\\mathbf{v}';
          const mag = vecNorm(cross);
          return {
            titleTh: crossTriple.showTriangle
              ? 'ผลคูณไขว้ & พื้นที่สามเหลี่ยม'
              : 'ผลคูณไขว้ & พื้นที่สี่เหลี่ยมด้านขนาน',
            titleEn: crossTriple.showTriangle
              ? 'Cross Product & Triangle Area'
              : 'Cross Product & Area',
            latex: crossTriple.showTriangle
              ? `${lhs} = ${fmtVecAngle(cross)},\\quad \\text{Area} = \\tfrac{1}{2}\\|\\mathbf{u}\\times\\mathbf{v}\\| = ${fmtNum(mag / 2)}`
              : `${lhs} = ${fmtVecAngle(cross)}`,
          };
        }
        const triple = scalarTriple(crossTriple.u, crossTriple.v, crossTriple.w);
        return {
          titleTh: 'ผลคูณเชิงสเกลาร์ของ 3 เวกเตอร์',
          titleEn: 'Scalar Triple Product',
          latex: `\\mathbf{u}\\cdot(\\mathbf{v}\\times\\mathbf{w}) = ${fmtNum(triple)},\\quad V = ${fmtNum(Math.abs(triple))}`,
        };
      }
      const effDir =
        lines3d.inputMode === 'two_points'
          ? vecSub(lines3d.p2, lines3d.p0)
          : lines3d.dir;
      const eqs = buildLineEquationsLatex(lines3d.p0, effDir, slideLang);
      if (lines3d.showSecondLine && lines3d.dirSecond) {
        const rawDeg = vecAngleDeg(effDir, lines3d.dirSecond);
        const acute = rawDeg !== null ? Math.min(rawDeg, Math.abs(180 - rawDeg)) : null;
        return {
          titleTh: 'เส้นตรง 2 เส้นใน 3 มิติ (เปรียบเทียบ L₁, L₂)',
          titleEn: 'Two 3D Lines (L₁ & L₂)',
          latex:
            acute !== null
              ? acute < 0.05
                ? `${eqs.vector},\\quad L_1 \\parallel L_2`
                : `${eqs.vector},\\quad \\theta = ${fmtNum(acute, 1)}^\\circ`
              : eqs.vector,
        };
      }
      return {
        titleTh: 'สมการเส้นตรงในปริภูมิ 3 มิติ',
        titleEn: 'Line in 3D Space',
        latex: eqs.vector,
      };
    }

    if (activeChapter === 'ch3') {
      if (ch3Tab === 'level_curves') {
        const spec = MULTIVAR_FUNCS[ch3LevelCurves.funcId];
        return {
          titleTh: `เส้นชั้นระดับ: ${spec.name.th}`,
          titleEn: spec.name.en,
          latex: spec.latex(ch3LevelCurves.scaleA),
        };
      }
      if (ch3Tab === 'limits') {
        const spec = LIMIT_FUNCS[ch3Limits.funcId];
        return {
          titleTh: 'ลิมิตของฟังก์ชันสองตัวแปรเข้าใกล้ (0,0)',
          titleEn: 'Limits Along Paths',
          latex: spec.latex,
        };
      }
      if (ch3Tab === 'partials_tangent') {
        const spec = MULTIVAR_FUNCS[ch3Partials.funcId];
        const fx0 = spec.fx(ch3Partials.x0, ch3Partials.y0, 1);
        const fy0 = spec.fy(ch3Partials.x0, ch3Partials.y0, 1);
        return {
          titleTh: 'อนุพันธ์ย่อย & ระนาบสัมผัส',
          titleEn: 'Partial Derivatives & Tangent Plane',
          latex: `${spec.latex(1)},\\quad f_x = ${fmtNum(fx0)},\\; f_y = ${fmtNum(fy0)}`,
        };
      }
      if (ch3Tab === 'gradient_dir') {
        const spec = MULTIVAR_FUNCS[ch3Gradient.funcId];
        const gx = spec.fx(ch3Gradient.x0, ch3Gradient.y0, 1);
        const gy = spec.fy(ch3Gradient.x0, ch3Gradient.y0, 1);
        const rad = (ch3Gradient.thetaDeg * Math.PI) / 180;
        const duf = gx * Math.cos(rad) + gy * Math.sin(rad);
        return {
          titleTh: 'อนุพันธ์ระบุทิศ & เวกเตอร์เกรเดียนต์',
          titleEn: 'Gradient & Directional Derivative',
          latex: `\\nabla f = \\langle ${fmtNum(gx)},\\, ${fmtNum(gy)} \\rangle,\\quad D_{\\mathbf{u}}f = ${fmtNum(duf)}`,
        };
      }
      if (ch3Extrema.subMode === 'quadratic_test') {
        const cp = classifySecondDeriv(
          0,
          0,
          0,
          2 * ch3Extrema.quadA,
          2 * ch3Extrema.quadC,
          ch3Extrema.quadB,
        );
        return {
          titleTh: 'ค่าสุดขีด & การทดสอบอนุพันธ์อันดับสอง',
          titleEn: 'Second Derivative Test',
          latex: `z = ${fmtNum(ch3Extrema.quadA)}x^2 + (${fmtNum(ch3Extrema.quadB)})xy + (${fmtNum(ch3Extrema.quadC)})y^2,\\quad D = ${fmtNum(cp.dVal)}`,
        };
      }
      const exPreset = EXTREMA_PRESETS[ch3Extrema.presetFunc];
      return {
        titleTh: `จุดวิกฤต: ${exPreset.name.th}`,
        titleEn: exPreset.name.en,
        latex: exPreset.latex,
      };
    }

    if (activeTab === 'planes') {
      return {
        titleTh: 'ระนาบในปริภูมิ 3 มิติ',
        titleEn: 'Plane in 3D Space',
        latex: buildPlaneEquationLatex(planes),
      };
    }
    if (activeTab === 'cylinders') {
      const hideSol = cylinders.quizMode && !cylinders.quizRevealed;
      if (hideSol) {
        return {
          titleTh: 'โหมดควิซ: ทายชื่อทรงกระบอก & จุดตัดแกน',
          titleEn: 'Quiz Mode: Identify Cylinder & Intercepts',
          latex: buildCylinderGeneralLatex(cylinders),
        };
      }
      const info = CYLINDER_INFO[cylinders.type];
      return {
        titleTh: info.name.th,
        titleEn: info.name.en,
        latex: buildCylinderEquationLatex(cylinders),
      };
    }
    if (activeTab === 'quadrics') {
      const hideSol = quadrics.quizMode && !quadrics.quizRevealed;
      if (hideSol) {
        return {
          titleTh: 'โหมดควิซ: ทายชื่อรูปทรง & จุดตัดแกน',
          titleEn: 'Quiz Mode: Identify Surface & Intercepts',
          latex: buildQuadricGeneralLatex(quadrics),
        };
      }
      const info = QUADRIC_INFO[quadrics.mode];
      return {
        titleTh: info.name.th,
        titleEn: info.name.en,
        latex: buildQuadricEquationLatex(quadrics),
      };
    }
    const eqs = buildTranslationEquationsLatex(translation);
    const hideSol = translation.quizMode && !translation.quizRevealed;
    return {
      titleTh: hideSol
        ? 'โหมดควิซ: จัดกำลังสองสมบูรณ์และหาจุดกำเนิดใหม่'
        : `การย้ายแกน: ${TRANSLATION_SURFACE_NAMES[translation.surfaceType].th}`,
      titleEn: hideSol
        ? 'Quiz Mode: Complete the Square'
        : `Translation: ${TRANSLATION_SURFACE_NAMES[translation.surfaceType].en}`,
      latex: hideSol ? eqs.expanded : eqs.standard,
    };
  }, [
    activeChapter,
    ch1Tab,
    coordsVec,
    arithmetic,
    dotProj,
    crossTriple,
    lines3d,
    ch3Tab,
    ch3LevelCurves,
    ch3Limits,
    ch3Partials,
    ch3Gradient,
    ch3Extrema,
    activeTab,
    planes,
    cylinders,
    quadrics,
    translation,
    slideLang,
  ]);

  const [dashboardLaser, setDashboardLaser] = useState(false);
  const [dashboardLaserStyle, setDashboardLaserStyle] = useState<LaserStyle>('trail');
  const [dashboardLaserPencilOnly, setDashboardLaserPencilOnly] = useState(true);
  const [bannerCollapsed, setBannerCollapsed] = useState(false);
  const [bannerPos, setBannerPos] = useState<{ x: number; y: number } | null>(null);
  const sceneMainRef = useRef<HTMLElement | null>(null);
  const sceneCaptureRef = useRef<(() => string | null) | null>(null);
  const [capturedSnapshot, setCapturedSnapshot] = useState<Captured3DSnapshot | null>(() =>
    loadCaptured3DSnapshot(),
  );
  const [captureBannerOpen, setCaptureBannerOpen] = useState(false);
  const handleCapture3DView = useCallback(() => {
    const dataUrl = sceneCaptureRef.current?.();
    if (!dataUrl) return;
    const snap: Captured3DSnapshot = {
      id: `snap3d_${Date.now().toString(36)}`,
      dataUrl,
      label: bannerContent.titleTh,
      labelEn: bannerContent.titleEn,
      latex: bannerContent.latex,
      chapter: activeChapter,
      capturedAt: Date.now(),
    };
    saveCaptured3DSnapshot(snap);
    setCapturedSnapshot(snap);
    setCaptureBannerOpen(true);
  }, [activeChapter, bannerContent]);
  const bannerBoxRef = useRef<HTMLDivElement | null>(null);
  const bannerDragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const clampBannerPos = useCallback((rawX: number, rawY: number) => {
    const mainEl = sceneMainRef.current;
    const boxEl = bannerBoxRef.current;
    if (!mainEl || !boxEl) return { x: Math.max(8, rawX), y: Math.max(8, rawY) };
    const maxX = Math.max(8, mainEl.clientWidth - boxEl.offsetWidth - 8);
    const maxY = Math.max(8, mainEl.clientHeight - boxEl.offsetHeight - 8);
    return {
      x: Math.round(Math.max(8, Math.min(maxX, rawX))),
      y: Math.round(Math.max(8, Math.min(maxY, rawY))),
    };
  }, []);

  useEffect(() => {
    if (appView !== 'dashboard') return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        setDashboardLaser((v) => !v);
      } else if (e.key === 'Escape') {
        setDashboardLaser(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [appView]);

  useEffect(() => {
    if (appView !== 'dashboard' || !bannerPos) return;
    const mainEl = sceneMainRef.current;
    const boxEl = bannerBoxRef.current;
    if (!mainEl || !boxEl) return;
    const syncBounds = () => {
      setBannerPos((prev) => {
        if (!prev) return prev;
        const clamped = clampBannerPos(prev.x, prev.y);
        return clamped.x === prev.x && clamped.y === prev.y ? prev : clamped;
      });
    };
    const ro = new ResizeObserver(syncBounds);
    ro.observe(mainEl);
    ro.observe(boxEl);
    return () => ro.disconnect();
  }, [appView, bannerCollapsed, bannerPos, clampBannerPos]);

  const handleOpenDashboardTarget = useCallback((target: DashboardTarget) => {
    if (
      target.tab === 'planes' ||
      target.tab === 'cylinders' ||
      target.tab === 'quadrics' ||
      target.tab === 'translation'
    ) {
      setActiveChapter('ch2');
      setActiveTab(target.tab);
      if (target.tab === 'planes' && target.patch) {
        setPlanes((prev) => ({ ...prev, ...target.patch }));
      } else if (target.tab === 'cylinders' && target.patch) {
        setCylinders((prev) => ({
          ...prev,
          quizMode: false,
          isAnimatingExtrusion: false,
          ...target.patch,
        }));
      } else if (target.tab === 'quadrics' && target.patch) {
        setQuadrics((prev) => ({ ...prev, quizMode: false, ...target.patch }));
      } else if (target.tab === 'translation' && target.patch) {
        setTranslation((prev) => ({ ...prev, quizMode: false, ...target.patch }));
      }
      setDashboardLaser(false);
      setAppView('dashboard');
      return;
    }

    setActiveChapter('ch1');
    setCh1Tab(target.tab);
    if (target.tab === 'coords_vec' && target.patch) {
      setCoordsVec((prev) => ({ ...prev, showPlaneProjections: false, ...target.patch }));
    } else if (target.tab === 'arithmetic' && target.patch) {
      setArithmetic((prev) => ({ ...prev, ...target.patch }));
    } else if (target.tab === 'dot_proj' && target.patch) {
      setDotProj((prev) => ({ ...prev, ...target.patch }));
    } else if (target.tab === 'cross_triple' && target.patch) {
      setCrossTriple((prev) => ({ ...prev, showTriangle: false, ...target.patch }));
    } else if (target.tab === 'lines3d' && target.patch) {
      setLines3d((prev) => ({ ...prev, showSecondLine: false, isAnimatingT: false, ...target.patch }));
    }
    setDashboardLaser(false);
    setAppView('dashboard');
  }, []);

  const triggerCamera = useCallback((preset: CameraPreset) => {
    setCameraCommand((prev) => ({ preset, seq: (prev?.seq ?? 0) + 1 }));
  }, []);

  const toggleSetting = (key: keyof ViewerSettings) => {
    setSettings((prev) => {
      const nextVal = !prev[key];
      if (key === 'presentationMode') {
        setSidebarOpen(!nextVal);
      }
      return { ...prev, [key]: nextVal };
    });
  };

  if (appView === 'slides') {
    return (
      <SlidesDeck
        chapter={slideChapter}
        onChangeChapter={setSlideChapter}
        lang={slideLang}
        onChangeLang={handleChangeSlideLang}
        onBackToDashboard={() => {
          setActiveChapter(slideChapter === 'ch2' ? 'ch2' : 'ch1');
          setAppView('dashboard');
        }}
        onOpenDashboardTarget={handleOpenDashboardTarget}
      />
    );
  }

  const isEn = slideLang === 'en';

  return (
    <div className="h-dvh w-screen overflow-hidden flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 select-none">
      {/* Top Navbar */}
      <header className="shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 z-20">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setSidebarOpen((o) => !o)}
            title={
              sidebarOpen
                ? isEn
                  ? 'Hide control panel'
                  : 'ซ่อนแถบควบคุม'
                : isEn
                  ? 'Show control panel'
                  : 'แสดงแถบควบคุม'
            }
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="w-4 h-4" />
            ) : (
              <PanelLeftOpen className="w-4 h-4" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-600 text-white tracking-wide shrink-0">
                01417168
              </span>
              <VersionBadge isEn={isEn} />
              <h1 className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 truncate">
                {isEn
                  ? 'Engineering Mathematics II (3D Explorer)'
                  : 'คณิตศาสตร์วิศวกรรม II (Engineering Mathematics II)'}
              </h1>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate hidden sm:block">
              {activeChapter === 'ch1'
                ? isEn
                  ? 'Chapter 1: Vectors & Lines in 3D Space — Faculty of Science at Sriracha, Kasetsart University'
                  : 'บทที่ 1: เวกเตอร์และเส้นตรงในปริภูมิ 3 มิติ — คณะวิทยาศาสตร์ ศรีราชา ม.เกษตรศาสตร์'
                : activeChapter === 'ch2'
                  ? isEn
                    ? 'Chapter 2: Graphs & Surfaces in 3D Space — Faculty of Science at Sriracha, Kasetsart University'
                    : 'บทที่ 2: การเขียนกราฟและพื้นผิวในปริภูมิ 3 มิติ — คณะวิทยาศาสตร์ ศรีราชา ม.เกษตรศาสตร์'
                  : isEn
                    ? 'Chapter 3: Limits & Derivatives of Multivariable Functions — Faculty of Science at Sriracha, Kasetsart University'
                    : 'บทที่ 3: ลิมิตและอนุพันธ์ของฟังก์ชันหลายตัวแปร — คณะวิทยาศาสตร์ ศรีราชา ม.เกษตรศาสตร์'}
            </p>
          </div>
        </div>

        {/* Chapter Switcher + Module Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 max-w-full">
          <div className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 p-1 rounded-2xl shrink-0">
            {(
              [
                { id: 'ch1', label: isEn ? 'Ch 1: Vectors' : 'บท 1: เวกเตอร์' },
                { id: 'ch2', label: isEn ? 'Ch 2: Surfaces' : 'บท 2: พื้นผิว' },
                { id: 'ch3', label: isEn ? 'Ch 3: Multivariable' : 'บท 3: อนุพันธ์หลายตัวแปร' },
              ] as const
            ).map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveChapter(ch.id)}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  activeChapter === ch.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100/70 dark:hover:bg-emerald-900/50'
                }`}
              >
                {ch.label}
              </button>
            ))}
          </div>

          <nav className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl overflow-x-auto max-w-full">
            {activeChapter === 'ch1'
              ? CH1_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = ch1Tab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCh1Tab(tab.id)}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                        active
                          ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{isEn ? tab.en : tab.th}</span>
                    </button>
                  );
                })
              : activeChapter === 'ch2'
                ? CH2_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                          active
                            ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 shadow-sm'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{isEn ? tab.en : tab.th}</span>
                      </button>
                    );
                  })
                : CH3_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = ch3Tab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setCh3Tab(tab.id)}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                          active
                            ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 shadow-sm'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{isEn ? tab.en : tab.th}</span>
                      </button>
                    );
                  })}
          </nav>
        </div>

        {/* Global Display Actions */}
        <div className="flex items-center gap-1.5">
          <div
            className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px] font-bold"
            title={isEn ? 'Switch language (TH / EN)' : 'สลับภาษา (ไทย / อังกฤษ)'}
          >
            <button
              type="button"
              onClick={() => handleChangeSlideLang('th')}
              className={`px-2 py-1 rounded-lg transition ${
                slideLang === 'th'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              TH
            </button>
            <button
              type="button"
              onClick={() => handleChangeSlideLang('en')}
              className={`px-2 py-1 rounded-lg transition ${
                slideLang === 'en'
                  ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDashboardLaser((v) => !v)}
            title={
              isEn
                ? 'Toggle Red Laser Pointer over 3D Viewport & Equation (Shortcut: L)'
                : 'เปิด/ปิดเลเซอร์ชี้จุดบนกราฟ 3D และกล่องสมการ (คีย์ลัด L)'
            }
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition ${
              dashboardLaser
                ? 'border-red-500 bg-red-600 text-white shadow-sm'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-red-700'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                dashboardLaser
                  ? 'bg-white shadow-[0_0_6px_rgba(255,255,255,0.95)]'
                  : 'bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.7)]'
              }`}
            />
            <span>{isEn ? 'Laser' : 'เลเซอร์'}</span>
          </button>

          {(activeChapter === 'ch1' || activeChapter === 'ch2') && (
            <button
              type="button"
              onClick={() => {
                setSlideChapter(activeChapter === 'ch2' ? 'ch2' : 'ch1');
                setAppView('slides');
              }}
              title={
                activeChapter === 'ch2'
                  ? isEn
                    ? 'Open Chapter 2 lecture slides (3D Surfaces + Annotation + PDF Export)'
                    : 'เปิดสไลด์การสอนบทที่ 2 (พื้นผิว 3D + เขียนบน iPad และ Export PDF)'
                  : isEn
                    ? 'Open Chapter 1 lecture slides (3D + Annotation + PDF Export)'
                    : 'เปิดสไลด์การสอนบทที่ 1 (พร้อม 3D, เขียนบน iPad และ Export PDF)'
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>
                {activeChapter === 'ch2'
                  ? isEn
                    ? 'Ch. 2 Slides'
                    : 'สไลด์บท 2'
                  : isEn
                    ? 'Ch. 1 Slides'
                    : 'สไลด์บท 1'}
              </span>
            </button>
          )}

          <CloudSyncButton isEn={isEn} />

          <a
            href={FEEDBACK_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            title={
              isEn
                ? 'Report an issue or suggest a feature (opens Google Form)'
                : 'แจ้งปัญหาการใช้งานหรือเสนอแนะฟีเจอร์ (เปิด Google Form)'
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-amber-300 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-xs font-bold text-amber-800 dark:text-amber-200 transition shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" />
            <span>{isEn ? 'Feedback' : 'แจ้งปัญหา'}</span>
          </a>

          <button
            type="button"
            onClick={() => toggleSetting('darkMode')}
            title={
              settings.darkMode
                ? isEn
                  ? 'Light Mode (Projector-friendly)'
                  : 'โหมดสว่าง (เหมาะกับโปรเจกเตอร์)'
                : isEn
                  ? 'Dark Mode'
                  : 'โหมดมืด (Dark Mode)'
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
          >
            {settings.darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
            <span className="hidden md:inline">
              {settings.darkMode ? (isEn ? 'Light' : 'สว่าง') : isEn ? 'Dark' : 'มืด'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => toggleSetting('presentationMode')}
            title={isEn ? 'Classroom Presentation Mode' : 'โหมดสอนหน้าห้อง (Presentation Mode)'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition ${
              settings.presentationMode
                ? 'border-sky-500 bg-sky-600 text-white'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {settings.presentationMode ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
            <span className="hidden md:inline">{isEn ? 'Present' : 'โหมดสอน'}</span>
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Control Sidebar */}
        {sidebarOpen && (
          <aside className="w-full lg:w-[370px] xl:w-[400px] shrink-0 max-h-[42dvh] lg:max-h-none border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-y-auto overscroll-contain custom-scrollbar p-4 select-text">
            {activeChapter === 'ch1' ? (
              <>
                {ch1Tab === 'coords_vec' && (
                  <CoordsVecPanel state={coordsVec} onChange={setCoordsVec} lang={slideLang} />
                )}
                {ch1Tab === 'arithmetic' && (
                  <ArithmeticPanel state={arithmetic} onChange={setArithmetic} lang={slideLang} />
                )}
                {ch1Tab === 'dot_proj' && (
                  <DotProjPanel state={dotProj} onChange={setDotProj} lang={slideLang} />
                )}
                {ch1Tab === 'cross_triple' && (
                  <CrossTriplePanel state={crossTriple} onChange={setCrossTriple} lang={slideLang} />
                )}
                {ch1Tab === 'lines3d' && (
                  <Lines3DPanel state={lines3d} onChange={setLines3d} lang={slideLang} />
                )}
              </>
            ) : activeChapter === 'ch2' ? (
              <>
                {activeTab === 'planes' && (
                  <PlanesPanel state={planes} onChange={setPlanes} lang={slideLang} />
                )}
                {activeTab === 'cylinders' && (
                  <CylindersPanel state={cylinders} onChange={setCylinders} lang={slideLang} />
                )}
                {activeTab === 'quadrics' && (
                  <QuadricsPanel state={quadrics} onChange={setQuadrics} lang={slideLang} />
                )}
                {activeTab === 'translation' && (
                  <TranslationPanel state={translation} onChange={setTranslation} lang={slideLang} />
                )}
              </>
            ) : (
              <>
                {ch3Tab === 'level_curves' && (
                  <LevelCurvesPanel state={ch3LevelCurves} onChange={setCh3LevelCurves} lang={slideLang} />
                )}
                {ch3Tab === 'limits' && (
                  <LimitsPanel state={ch3Limits} onChange={setCh3Limits} lang={slideLang} />
                )}
                {ch3Tab === 'partials_tangent' && (
                  <PartialsTangentPanel state={ch3Partials} onChange={setCh3Partials} lang={slideLang} />
                )}
                {ch3Tab === 'gradient_dir' && (
                  <GradientDirPanel state={ch3Gradient} onChange={setCh3Gradient} lang={slideLang} />
                )}
                {ch3Tab === 'extrema' && (
                  <ExtremaPanel state={ch3Extrema} onChange={setCh3Extrema} lang={slideLang} />
                )}
              </>
            )}
          </aside>
        )}

        {/* Right 3D Interactive Canvas */}
        <main ref={sceneMainRef} className="relative flex-1 min-h-0 overflow-hidden">
          <Scene3D
            activeChapter={activeChapter}
            ch1Tab={ch1Tab}
            coordsVec={coordsVec}
            arithmetic={arithmetic}
            dotProj={dotProj}
            crossTriple={crossTriple}
            lines3d={lines3d}
            ch3Tab={ch3Tab}
            ch3LevelCurves={ch3LevelCurves}
            ch3Limits={ch3Limits}
            ch3Partials={ch3Partials}
            ch3Gradient={ch3Gradient}
            ch3Extrema={ch3Extrema}
            activeTab={activeTab}
            planes={planes}
            cylinders={cylinders}
            quadrics={quadrics}
            translation={translation}
            traceResult={traceResult}
            settings={settings}
            cameraCommand={cameraCommand}
            captureRef={sceneCaptureRef}
            onWarningChange={setSceneWarning}
          />

          {/* Floating Live KaTeX Equation Banner (Collapsible, Responsive Compact & Draggable) */}
          <div
            ref={bannerBoxRef}
            style={
              bannerPos
                ? { left: bannerPos.x, top: bannerPos.y }
                : undefined
            }
            className={`pointer-events-none absolute z-20 ${
              bannerPos ? '' : 'top-2.5 left-2.5 sm:top-3 sm:left-3'
            } ${
              bannerCollapsed
                ? 'max-w-[calc(100%-1.25rem)]'
                : settings.presentationMode
                  ? 'max-w-[min(calc(100%-1.25rem),36rem)] xl:max-w-2xl'
                  : 'max-w-[min(calc(100%-1.25rem),28rem)] sm:max-w-lg lg:max-w-xl'
            }`}
          >
            {(() => {
              const handleBannerDragStart = (e: ReactPointerEvent<HTMLDivElement>) => {
                if ((e.target as HTMLElement)?.closest('button')) return;
                const mainEl = sceneMainRef.current;
                const boxEl = bannerBoxRef.current;
                if (!mainEl || !boxEl) return;
                e.preventDefault();
                e.stopPropagation();
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch {
                  // ignore capture error
                }
                const mainRect = mainEl.getBoundingClientRect();
                const boxRect = boxEl.getBoundingClientRect();
                bannerDragRef.current = {
                  pointerId: e.pointerId,
                  startX: e.clientX,
                  startY: e.clientY,
                  origX: boxRect.left - mainRect.left,
                  origY: boxRect.top - mainRect.top,
                };
              };

              const handleBannerDragMove = (e: ReactPointerEvent<HTMLDivElement>) => {
                const drag = bannerDragRef.current;
                if (!drag || drag.pointerId !== e.pointerId) return;
                e.preventDefault();
                setBannerPos(
                  clampBannerPos(
                    drag.origX + (e.clientX - drag.startX),
                    drag.origY + (e.clientY - drag.startY),
                  ),
                );
              };

              const handleBannerDragEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
                if (bannerDragRef.current?.pointerId !== e.pointerId) return;
                bannerDragRef.current = null;
                try {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                } catch {
                  // ignore
                }
              };

              if (bannerCollapsed) {
                return (
                  <div
                    data-banner-drag="true"
                    onPointerDown={handleBannerDragStart}
                    onPointerMove={handleBannerDragMove}
                    onPointerUp={handleBannerDragEnd}
                    onPointerCancel={handleBannerDragEnd}
                    onDoubleClick={() => setBannerPos(null)}
                    className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 dark:border-slate-700/90 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-md px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 touch-none cursor-grab active:cursor-grabbing"
                  >
                    <GripHorizontal className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate max-w-[160px] sm:max-w-[240px] text-sky-700 dark:text-sky-300">
                      {isEn ? bannerContent.titleEn : bannerContent.titleTh}
                    </span>
                    {bannerPos && (
                      <button
                        type="button"
                        onClick={() => setBannerPos(null)}
                        title={isEn ? 'Reset box position' : 'รีเซ็ตตำแหน่งมุมซ้ายบน'}
                        aria-label={isEn ? 'Reset equation box position' : 'รีเซ็ตตำแหน่งกล่องสมการ'}
                        className="p-0.5 rounded-md text-slate-400 hover:text-sky-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        <RotateCcw className="w-3 h-3" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setBannerCollapsed(false)}
                      title={isEn ? 'Expand equation box' : 'กางกล่องสมการ'}
                      aria-label={isEn ? 'Expand equation box' : 'กางกล่องสมการ'}
                      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 hover:bg-sky-100 transition"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Formula' : 'สมการ'}</span>
                    </button>
                  </div>
                );
              }

              return (
                <div className="pointer-events-auto inline-block max-w-full rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-lg px-2.5 py-1.5 sm:px-3.5 sm:py-2">
                  <div
                    data-banner-drag="true"
                    onPointerDown={handleBannerDragStart}
                    onPointerMove={handleBannerDragMove}
                    onPointerUp={handleBannerDragEnd}
                    onPointerCancel={handleBannerDragEnd}
                    onDoubleClick={() => setBannerPos(null)}
                    title={
                      isEn
                        ? 'Drag to move box anywhere over 3D view (double-click to reset)'
                        : 'ลากเพื่อย้ายตำแหน่งกล่องสมการ (ดับเบิลคลิกเพื่อกลับมุมซ้ายบน)'
                    }
                    className="flex items-center justify-between gap-2 text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 touch-none cursor-grab active:cursor-grabbing"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <GripHorizontal className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {isEn ? (
                        <span className="text-sky-700 dark:text-sky-300 truncate">
                          {bannerContent.titleEn}
                        </span>
                      ) : (
                        <>
                          <span className="text-sky-700 dark:text-sky-300 truncate">
                            {bannerContent.titleTh}
                          </span>
                          <span className="hidden xl:inline opacity-75 truncate">
                            • {bannerContent.titleEn}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0">
                      {bannerPos && (
                        <button
                          type="button"
                          onClick={() => setBannerPos(null)}
                          title={isEn ? 'Reset box position' : 'รีเซ็ตตำแหน่งมุมซ้ายบน'}
                          aria-label={isEn ? 'Reset equation box position' : 'รีเซ็ตตำแหน่งกล่องสมการ'}
                          className="p-1 rounded-lg text-slate-400 hover:text-sky-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setBannerCollapsed(true)}
                        title={isEn ? 'Minimize equation box' : 'ยุบกล่องสมการ (กันบังรูปบนจอเล็ก)'}
                        aria-label={isEn ? 'Minimize equation box' : 'ยุบกล่องสมการ'}
                        className="p-1 rounded-lg text-slate-500 dark:text-slate-300 hover:text-sky-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        <ChevronUp className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div
                    className={`mt-0.5 overflow-x-auto overflow-y-hidden leading-normal text-slate-900 dark:text-white ${
                      settings.presentationMode
                        ? 'text-base sm:text-xl lg:text-2xl py-1 sm:py-1.5'
                        : 'text-xs sm:text-sm md:text-base py-0.5 sm:py-1'
                    }`}
                  >
                    <KaTeX math={bannerContent.latex} />
                  </div>
                </div>
              );
            })()}

            {sceneWarning && (
              <div className="mt-2 inline-flex items-center gap-2 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50/95 dark:bg-amber-950/90 px-3 py-1.5 text-xs font-medium text-amber-800 dark:text-amber-200 shadow-md">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>{isEn ? sceneWarning.en : sceneWarning.th}</span>
              </div>
            )}
          </div>

          {/* Axis Color Legend (Top-Right) */}
          <div className="hidden sm:flex items-center gap-2.5 absolute top-3 right-3 rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white/85 dark:bg-slate-900/85 backdrop-blur px-3 py-1.5 text-[11px] font-semibold shadow-sm">
            <span className="flex items-center gap-1 text-rose-600 dark:text-rose-400">
              <span className="w-2 h-2 rounded-full bg-rose-500" /> +x
            </span>
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> +y
            </span>
            <span className="flex items-center gap-1 text-sky-600 dark:text-sky-400">
              <span className="w-2 h-2 rounded-full bg-sky-500" /> +z
            </span>
          </div>

          {/* 2D Trace Card (Bottom-Right when slicing active in Chapter 2) */}
          {activeChapter === 'ch2' && activeTab === 'quadrics' && quadrics.slicingEnabled && traceResult && (
            <div className="absolute bottom-20 md:bottom-3 right-3 z-10">
              <Trace2DCard
                slicePlane={quadrics.slicePlane}
                sliceK={quadrics.sliceK}
                trace={traceResult}
                lang={slideLang}
              />
            </div>
          )}

          {/* 2D Contour Map Card (Bottom-Right in Chapter 3 Tab 1) */}
          {activeChapter === 'ch3' && ch3Tab === 'level_curves' && (
            <div className="absolute bottom-20 md:bottom-3 right-3 z-10">
              <Contour2DCard state={ch3LevelCurves} lang={slideLang} />
            </div>
          )}

          {/* Camera & View Toolbar (Bottom-Center or Bottom-Left) */}
          <div className="absolute bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-lg p-1.5 text-xs">
            <div className="flex items-center gap-1 pr-1.5 border-r border-slate-200 dark:border-slate-700">
              <Compass className="w-3.5 h-3.5 text-slate-400 ml-1 hidden sm:block" />
              {(
                [
                  { id: 'isometric', label: '3D Iso' },
                  { id: 'top', label: isEn ? 'Top (xy)' : 'บน (xy)' },
                  { id: 'front', label: isEn ? 'Front (yz)' : 'หน้า (yz)' },
                  { id: 'side', label: isEn ? 'Side (xz)' : 'ข้าง (xz)' },
                ] as const
              ).map((cam) => (
                <button
                  key={cam.id}
                  type="button"
                  onClick={() => triggerCamera(cam.id)}
                  className="px-2 py-1 rounded-lg font-semibold text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-950/60 hover:text-sky-700 dark:hover:text-sky-300 transition"
                >
                  {cam.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => toggleSetting('wireframe')}
                title={isEn ? 'Wireframe Mode' : 'โหมดโครงลวด (Wireframe)'}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg font-semibold transition ${
                  settings.wireframe
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Grid3X3 className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{isEn ? 'Wireframe' : 'โครงลวด'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleSetting('transparent')}
                title={isEn ? 'Transparent Mode' : 'โปร่งแสง (Transparent)'}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg font-semibold transition ${
                  settings.transparent
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{isEn ? 'Transparent' : 'โปร่งแสง'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleSetting('showGrid')}
                title={isEn ? 'Toggle xy-plane Grid' : 'แสดงตารางระนาบ xy (Grid)'}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg font-semibold transition ${
                  settings.showGrid
                    ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>{isEn ? 'xy Grid' : 'ตาราง xy'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleSetting('autoRotate')}
                title={isEn ? 'Auto-rotate Camera' : 'หมุนอัตโนมัติ (Auto-rotate)'}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg font-semibold transition ${
                  settings.autoRotate
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <RotateCw className={`w-3.5 h-3.5 ${settings.autoRotate ? 'animate-spin' : ''}`} />
                <span className="hidden md:inline">{isEn ? 'Rotate' : 'หมุน'}</span>
              </button>

              <button
                type="button"
                onClick={handleCapture3DView}
                title={
                  isEn
                    ? 'Capture current 3D camera angle to paste into slide notes'
                    : 'แคปภาพมุมกล้อง 3D ปัจจุบัน เพื่อนำไปวางลงในหน้าจดโน้ตของสไลด์'
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-semibold shadow-xs transition"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>{isEn ? 'Capture 3D' : 'แคปภาพ 3D'}</span>
              </button>
            </div>
          </div>

          {captureBannerOpen && capturedSnapshot && (
            <div className="absolute bottom-16 left-3 z-30 flex items-center gap-2.5 rounded-2xl border border-violet-300 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xl p-2 text-xs max-w-[min(calc(100%-1.5rem),26rem)]">
              <img
                src={capturedSnapshot.dataUrl}
                alt={isEn ? 'Captured 3D snapshot' : 'ภาพ 3 มิติที่แคปไว้'}
                className="w-16 h-12 object-cover rounded-lg border border-slate-200 dark:border-slate-700 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="font-bold text-violet-800 dark:text-violet-300 truncate">
                  {isEn ? '3D Snapshot Captured!' : 'แคปภาพ 3D แล้ว!'}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400 truncate">
                  {isEn ? (capturedSnapshot.labelEn ?? capturedSnapshot.label) : capturedSnapshot.label}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const targetCh = activeChapter === 'ch2' ? 'ch2' : 'ch1';
                  setSlideChapter(targetCh);
                  setCaptureBannerOpen(false);
                  setAppView('slides');
                }}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold shadow-xs transition"
              >
                <span>{isEn ? 'Go to Notes' : 'ไปวางในโน้ต'}</span>
              </button>
              <button
                type="button"
                onClick={() => setCaptureBannerOpen(false)}
                aria-label={isEn ? 'Dismiss' : 'ปิด'}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <DashboardLaserOverlay
            active={dashboardLaser}
            laserStyle={dashboardLaserStyle}
            pencilOnly={dashboardLaserPencilOnly}
            containerRef={sceneMainRef}
            onChangeStyle={setDashboardLaserStyle}
            onTogglePencilOnly={() => setDashboardLaserPencilOnly((v) => !v)}
            onClose={() => setDashboardLaser(false)}
            lang={slideLang}
          />
        </main>
      </div>
    </div>
  );
}
