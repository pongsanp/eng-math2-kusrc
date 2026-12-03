import * as THREE from 'three';
import type {
  AxisName,
  CylindersState,
  ModuleTab,
  PlanesState,
  QuadricsState,
  TraceResult,
  TranslationState,
} from '../types';
import { BOX_LIMIT, mathVecToThree, type Vec3 } from '../math/coords';
import { fmtNum } from '../math/latex';
import { computeQuadricTrace } from '../math/traces';
import {
  buildCylinderGeometry,
  buildPlaneGeometry,
  buildQuadricGeometry,
  buildTranslationGeometry,
  type SurfaceBuildResult,
} from '../math/surfaceBuilders';
import {
  addAxesSet,
  addPolyline,
  addQuadPatch,
  addThickCurve,
  makeTextSprite,
} from './sceneHelpers';

export interface Chapter2SceneParams {
  activeTab: ModuleTab;
  planes: PlanesState;
  cylinders: CylindersState;
  quadrics: QuadricsState;
  translation: TranslationState;
  traceResult?: TraceResult | null;
  darkMode: boolean;
  wireframe?: boolean;
  transparent?: boolean;
  limit?: number;
}

export function renderChapter2Scene(
  contentGroup: THREE.Group,
  params: Chapter2SceneParams,
): { th: string; en: string } | null {
  const {
    activeTab,
    planes,
    cylinders,
    quadrics,
    translation,
    traceResult,
    darkMode,
    wireframe = false,
    transparent = false,
    limit = BOX_LIMIT,
  } = params;

  const renderSurfaceResult = (
    res: SurfaceBuildResult,
    options: { isGhost?: boolean } = {},
  ) => {
    const { isGhost = false } = options;
    const mat = isGhost
      ? new THREE.MeshPhongMaterial({
          color: darkMode ? 0x818cf8 : 0x6366f1,
          transparent: true,
          opacity: 0.16,
          wireframe: false,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      : new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 0.45,
          metalness: 0.08,
          side: THREE.DoubleSide,
          wireframe,
          transparent,
          opacity: transparent ? 0.58 : 0.94,
          depthWrite: !transparent,
        });

    for (const geom of res.geometries) {
      const mesh = new THREE.Mesh(geom, mat.clone());
      contentGroup.add(mesh);
    }
    mat.dispose();

    if (!wireframe) {
      const gridColor = isGhost
        ? darkMode
          ? 0xa5b4fc
          : 0x6366f1
        : darkMode
          ? 0xe2e8f0
          : 0x0f172a;
      const gridOp = isGhost ? 0.3 : 0.16;
      for (const linePts of res.gridLines) {
        addPolyline(contentGroup, linePts, gridColor, gridOp, isGhost);
      }
    }
  };

  let nextWarning: { th: string; en: string } | null = null;

  if (activeTab === 'planes') {
    const planeRes = buildPlaneGeometry(planes, limit);
    if (planeRes.warning) nextWarning = planeRes.warning;

    if (planes.showRefPlane && planeRes.refPlaneType) {
      const L = limit;
      const corners: [Vec3, Vec3, Vec3, Vec3] =
        planeRes.refPlaneType === 'x0'
          ? [
              [0, -L, -L],
              [0, L, -L],
              [0, L, L],
              [0, -L, L],
            ]
          : planeRes.refPlaneType === 'y0'
            ? [
                [-L, 0, -L],
                [L, 0, -L],
                [L, 0, L],
                [-L, 0, L],
              ]
            : [
                [-L, -L, 0],
                [L, -L, 0],
                [L, L, 0],
                [-L, L, 0],
              ];
      addQuadPatch(contentGroup, corners, '#f97316', 0.11, 0.72, true);
      const refLbl =
        planeRes.refPlaneType === 'x0'
          ? 'x = 0 (yz)'
          : planeRes.refPlaneType === 'y0'
            ? 'y = 0 (xz)'
            : 'z = 0 (xy)';
      const lblPos: Vec3 =
        planeRes.refPlaneType === 'x0'
          ? [0, L - 0.8, L - 0.5]
          : planeRes.refPlaneType === 'y0'
            ? [L - 0.8, 0, L - 0.5]
            : [L - 0.8, L - 0.8, 0];
      const sp = makeTextSprite(
        refLbl,
        '#f97316',
        darkMode ? 'halo-dark' : 'halo',
        0.48,
      );
      sp.position.copy(mathVecToThree(lblPos));
      contentGroup.add(sp);
    }

    if (planeRes.geometry) {
      const mat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.45,
        metalness: 0.05,
        side: THREE.DoubleSide,
        wireframe,
        transparent: true,
        opacity: transparent ? 0.55 : 0.82,
        depthWrite: !transparent,
      });
      contentGroup.add(new THREE.Mesh(planeRes.geometry, mat));
      addPolyline(
        contentGroup,
        planeRes.boundaryPoints,
        darkMode ? 0x93c5fd : 0x1d4ed8,
        0.9,
      );
    }

    if (planes.showNormal && planeRes.normalAnchor && planeRes.normalDir) {
      const anchor = mathVecToThree(planeRes.normalAnchor);
      const dir = mathVecToThree(planeRes.normalDir).normalize();
      const arrowLen = 2.0;
      const arrow = new THREE.ArrowHelper(dir, anchor, arrowLen, 0xf43f5e, 0.35, 0.17);
      contentGroup.add(arrow);
      const tip = anchor.clone().addScaledVector(dir, arrowLen + 0.32);
      const lbl = makeTextSprite(
        `n = (${fmtNum(planes.a)}, ${fmtNum(planes.b)}, ${fmtNum(planes.c)})`,
        '#f43f5e',
        darkMode ? 'rgba(15,23,42,0.8)' : 'rgba(255,255,255,0.9)',
        0.55,
      );
      lbl.position.copy(tip);
      contentGroup.add(lbl);
    }

    if (planes.showIntercepts) {
      const { x, y, z } = planeRes.intercepts;
      const items: Array<{ pt: Vec3; label: string; color: string }> = [];
      if (x !== null && Math.abs(x) <= limit + 1.5) {
        items.push({ pt: [x, 0, 0], label: `(${fmtNum(x)}, 0, 0)`, color: '#ef4444' });
      }
      if (y !== null && Math.abs(y) <= limit + 1.5) {
        items.push({ pt: [0, y, 0], label: `(0, ${fmtNum(y)}, 0)`, color: '#10b981' });
      }
      if (z !== null && Math.abs(z) <= limit + 1.5) {
        items.push({ pt: [0, 0, z], label: `(0, 0, ${fmtNum(z)})`, color: '#3b82f6' });
      }
      for (const item of items) {
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(0.13, 18, 18),
          new THREE.MeshBasicMaterial({ color: item.color }),
        );
        sphere.position.copy(mathVecToThree(item.pt));
        contentGroup.add(sphere);

        const sp = makeTextSprite(
          item.label,
          item.color,
          darkMode ? 'rgba(15,23,42,0.8)' : 'rgba(255,255,255,0.92)',
          0.48,
        );
        sp.position.copy(mathVecToThree(item.pt)).add(new THREE.Vector3(0, 0.38, 0));
        contentGroup.add(sp);
      }
    }

    if (planes.showCoordTraces) {
      for (const tr of planeRes.coordTraces) {
        for (const seg of tr.segments) {
          addThickCurve(contentGroup, seg, tr.color, 0.04);
        }
      }
    }
  } else if (activeTab === 'cylinders') {
    const cylRes = buildCylinderGeometry(cylinders, limit);
    if (cylRes.warning) nextWarning = cylRes.warning;
    renderSurfaceResult(cylRes);

    if (cylinders.showGeneratingCurve && cylRes.generatingCurve) {
      for (const branchPts of cylRes.generatingCurve) {
        addThickCurve(contentGroup, branchPts, '#f59e0b', 0.065);
      }
    }

    if (cylinders.showRulings && cylRes.rulingLines) {
      for (const seg of cylRes.rulingLines) {
        addPolyline(
          contentGroup,
          seg,
          darkMode ? 0xfda4af : 0xe11d48,
          0.85,
          true,
        );
      }
    }
  } else if (activeTab === 'quadrics') {
    const quadRes = buildQuadricGeometry(quadrics, { limit });
    if (quadRes.warning) nextWarning = quadRes.warning;
    renderSurfaceResult(quadRes);

    if (quadrics.slicingEnabled) {
      const k = quadrics.sliceK;
      const pAxis: AxisName = quadrics.slicePlane;
      const L = limit;
      const cornersMath: Vec3[] =
        pAxis === 'z'
          ? [
              [-L, -L, k],
              [L, -L, k],
              [L, L, k],
              [-L, L, k],
            ]
          : pAxis === 'y'
            ? [
                [-L, k, -L],
                [L, k, -L],
                [L, k, L],
                [-L, k, L],
              ]
            : [
                [k, -L, -L],
                [k, L, -L],
                [k, L, L],
                [k, -L, L],
              ];

      const cThree = cornersMath.map((c) => mathVecToThree(c));
      const planeGeom = new THREE.BufferGeometry().setFromPoints([
        cThree[0],
        cThree[1],
        cThree[2],
        cThree[0],
        cThree[2],
        cThree[3],
      ]);
      planeGeom.computeVertexNormals();
      const planeMat = new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      contentGroup.add(new THREE.Mesh(planeGeom, planeMat));
      addPolyline(
        contentGroup,
        [cornersMath[0], cornersMath[1], cornersMath[2], cornersMath[3], cornersMath[0]],
        '#f59e0b',
        0.75,
      );

      const resolvedTrace = traceResult ?? computeQuadricTrace(quadrics);
      if (resolvedTrace) {
        for (const c3 of resolvedTrace.curves3D) {
          addThickCurve(contentGroup, c3, '#fbbf24', 0.068);
        }
        for (const pt3 of resolvedTrace.points3D) {
          const dot = new THREE.Mesh(
            new THREE.SphereGeometry(0.16, 20, 20),
            new THREE.MeshBasicMaterial({ color: '#fbbf24' }),
          );
          dot.position.copy(mathVecToThree(pt3));
          contentGroup.add(dot);
        }
      }
    }
  } else {
    const { shifted, ghost } = buildTranslationGeometry(translation);
    if (shifted.warning) nextWarning = shifted.warning;
    if (ghost) renderSurfaceResult(ghost, { isGhost: true });
    renderSurfaceResult(shifted);

    const oPrime: Vec3 = [translation.x0, translation.y0, translation.z0];
    if (translation.showShiftedAxes) {
      addAxesSet(contentGroup, oPrime, 3.4, 2.2, true, darkMode);
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 20, 20),
        new THREE.MeshBasicMaterial({ color: '#f97316' }),
      );
      sphere.position.copy(mathVecToThree(oPrime));
      contentGroup.add(sphere);

      const lbl = makeTextSprite(
        `O'(${fmtNum(translation.x0)}, ${fmtNum(translation.y0)}, ${fmtNum(translation.z0)})`,
        '#f97316',
        darkMode ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.92)',
        0.52,
      );
      lbl.position.copy(mathVecToThree(oPrime)).add(new THREE.Vector3(0.45, 0.45, 0));
      contentGroup.add(lbl);

      if (Math.hypot(oPrime[0], oPrime[1], oPrime[2]) > 0.1) {
        addPolyline(contentGroup, [[0, 0, 0], oPrime], '#f97316', 0.8, true);
      }
    }
  }

  return nextWarning;
}
