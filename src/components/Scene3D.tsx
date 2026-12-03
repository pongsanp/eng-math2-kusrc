import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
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
  TraceResult,
  TranslationState,
  ViewerSettings,
} from '../types';
import { BOX_LIMIT, mathVecToThree, type Vec3 } from '../math/coords';
import { addAxesSet, disposeObject3D } from './sceneHelpers';
import { getCh1SceneExtent, renderChapter1Scene } from './sceneCh1';
import { renderChapter2Scene } from './sceneCh2';
import { renderChapter3Scene } from './sceneCh3';

interface Scene3DProps {
  activeChapter: ChapterId;
  ch1Tab: Ch1ModuleTab;
  coordsVec: CoordsVecState;
  arithmetic: ArithmeticState;
  dotProj: DotProjState;
  crossTriple: CrossTripleState;
  lines3d: Lines3DState;
  ch3Tab: Ch3ModuleTab;
  ch3LevelCurves: Ch3LevelCurvesState;
  ch3Limits: Ch3LimitsState;
  ch3Partials: Ch3PartialsState;
  ch3Gradient: Ch3GradientState;
  ch3Extrema: Ch3ExtremaState;
  activeTab: ModuleTab;
  planes: PlanesState;
  cylinders: CylindersState;
  quadrics: QuadricsState;
  translation: TranslationState;
  traceResult: TraceResult | null;
  settings: ViewerSettings;
  cameraCommand: { preset: CameraPreset; seq: number } | null;
  captureRef?: MutableRefObject<(() => string | null) | null>;
  onWarningChange?: (warning: { th: string; en: string } | null) => void;
}

function getCameraPositionForPreset(preset: CameraPreset): Vec3 {
  switch (preset) {
    case 'top':
      return [0, -0.01, 13.8];
    case 'front':
      return [13.8, 0, 0];
    case 'side':
      return [0, -13.8, 0];
    case 'isometric':
    default:
      return [9.5, 9.5, 7.2];
  }
}

export function Scene3D({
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
  traceResult,
  settings,
  cameraCommand,
  captureRef,
  onWarningChange,
}: Scene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const axesGroupRef = useRef<THREE.Group | null>(null);
  const contentGroupRef = useRef<THREE.Group | null>(null);
  const gridHelperRef = useRef<THREE.GridHelper | null>(null);

  // Initialize Three.js scene once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    const iso = getCameraPositionForPreset('isometric');
    camera.position.copy(mathVecToThree(iso));
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 4;
    controls.maxDistance = 35;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    controls.target.set(0, 0, 0);
    controls.update();
    controlsRef.current = controls;

    // Studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x334155, 0.65);
    scene.add(hemi);

    const dir1 = new THREE.DirectionalLight(0xffffff, 0.95);
    dir1.position.set(10, 16, 12);
    scene.add(dir1);

    const dir2 = new THREE.DirectionalLight(0xbae6fd, 0.45);
    dir2.position.set(-12, -8, -10);
    scene.add(dir2);

    const axesGroup = new THREE.Group();
    scene.add(axesGroup);
    axesGroupRef.current = axesGroup;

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

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(100, entry.contentRect.width);
        const h = Math.max(100, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    if (!captureRef) return;
    const doCapture = (): string | null => {
      const renderer = rendererRef.current;
      const scene = sceneRef.current;
      const camera = cameraRef.current;
      const controls = controlsRef.current;
      if (!renderer || !scene || !camera || !controls) return null;
      try {
        controls.update();
        renderer.render(scene, camera);
        const srcCanvas = renderer.domElement;
        const srcW = srcCanvas.width || 800;
        const srcH = srcCanvas.height || 600;
        const maxW = 680;
        const scale = srcW > maxW ? maxW / srcW : 1;
        const outCanvas = document.createElement('canvas');
        outCanvas.width = Math.max(160, Math.round(srcW * scale));
        outCanvas.height = Math.max(120, Math.round(srcH * scale));
        const ctx = outCanvas.getContext('2d');
        if (!ctx) return srcCanvas.toDataURL('image/jpeg', 0.82);
        ctx.drawImage(srcCanvas, 0, 0, outCanvas.width, outCanvas.height);
        return outCanvas.toDataURL('image/jpeg', 0.82);
      } catch {
        return null;
      }
    };
    captureRef.current = doCapture;
    return () => {
      if (captureRef.current === doCapture) {
        captureRef.current = null;
      }
    };
  }, [captureRef]);

  // Sync background, grid, axes, and auto-rotate settings
  useEffect(() => {
    const scene = sceneRef.current;
    const axesGroup = axesGroupRef.current;
    const controls = controlsRef.current;
    if (!scene || !axesGroup || !controls) return;

    scene.background = new THREE.Color(settings.darkMode ? 0x0b1120 : 0xf8fafc);
    controls.autoRotate = settings.autoRotate;
    controls.autoRotateSpeed = 1.4;

    if (gridHelperRef.current) {
      scene.remove(gridHelperRef.current);
      gridHelperRef.current.geometry.dispose();
      const mat = gridHelperRef.current.material;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else mat.dispose();
      gridHelperRef.current = null;
    }

    const ch1Extent =
      activeChapter === 'ch1'
        ? getCh1SceneExtent({ ch1Tab, coordsVec, arithmetic, dotProj, crossTriple, lines3d })
        : BOX_LIMIT;
    const gridRadius = activeChapter === 'ch1' ? Math.max(5, Math.ceil(ch1Extent)) : 5;

    if (settings.showGrid) {
      const grid = new THREE.GridHelper(
        gridRadius * 2,
        gridRadius * 2,
        settings.darkMode ? 0x334155 : 0xcbd5e1,
        settings.darkMode ? 0x1e293b : 0xe2e8f0,
      );
      grid.position.y = -0.002;
      scene.add(grid);
      gridHelperRef.current = grid;
    }

    // Rebuild base axes
    while (axesGroup.children.length > 0) {
      const child = axesGroup.children[0];
      axesGroup.remove(child);
      disposeObject3D(child);
    }
    const isTranslation = activeChapter === 'ch2' && activeTab === 'translation';
    const axisSpan =
      activeChapter === 'ch1' && ch1Extent > BOX_LIMIT
        ? ch1Extent + 0.8
        : isTranslation
          ? 5.8
          : 5.3;
    const negSpan =
      activeChapter === 'ch1' && ch1Extent > BOX_LIMIT
        ? ch1Extent + 0.5
        : isTranslation
          ? 4.8
          : 4.6;
    addAxesSet(axesGroup, [0, 0, 0], axisSpan, negSpan, false, settings.darkMode);
  }, [
    settings.darkMode,
    settings.showGrid,
    settings.autoRotate,
    activeChapter,
    activeTab,
    ch1Tab,
    coordsVec,
    arithmetic,
    dotProj,
    crossTriple,
    lines3d,
  ]);

  // Camera preset commands
  useEffect(() => {
    if (!cameraCommand || !cameraRef.current || !controlsRef.current) return;
    const pos = getCameraPositionForPreset(cameraCommand.preset);
    cameraRef.current.position.copy(mathVecToThree(pos));
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  }, [cameraCommand]);

  // Rebuild math surface & overlays whenever parameters change
  useEffect(() => {
    const contentGroup = contentGroupRef.current;
    if (!contentGroup) return;

    while (contentGroup.children.length > 0) {
      const child = contentGroup.children[0];
      contentGroup.remove(child);
      disposeObject3D(child);
    }

    let nextWarning: { th: string; en: string } | null = null;

    if (activeChapter === 'ch1') {
      nextWarning = renderChapter1Scene(contentGroup, {
        ch1Tab,
        coordsVec,
        arithmetic,
        dotProj,
        crossTriple,
        lines3d,
        darkMode: settings.darkMode,
      });
    } else if (activeChapter === 'ch3') {
      nextWarning = renderChapter3Scene(contentGroup, {
        ch3Tab,
        levelCurves: ch3LevelCurves,
        limits: ch3Limits,
        partials: ch3Partials,
        gradient: ch3Gradient,
        extrema: ch3Extrema,
        settings,
      });
    } else {
      nextWarning = renderChapter2Scene(contentGroup, {
        activeTab,
        planes,
        cylinders,
        quadrics,
        translation,
        traceResult,
        darkMode: settings.darkMode,
        wireframe: settings.wireframe,
        transparent: settings.transparent,
      });
    }

    onWarningChange?.(nextWarning);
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
    traceResult,
    settings,
    onWarningChange,
  ]);

  return <div ref={containerRef} className="w-full h-full touch-none cursor-grab active:cursor-grabbing" />;
}
