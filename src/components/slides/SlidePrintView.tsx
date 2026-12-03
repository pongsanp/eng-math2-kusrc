import {
  CH1_VISIBLE_SLIDES,
  getLocalizedSlide,
  type SlideChapterId,
  type SlideDef,
  type SlideEmbed3DKind,
  type SlideExampleScene3D,
} from '../../slides/ch1SlidesData';
import { CH2_VISIBLE_SLIDES } from '../../slides/ch2SlidesData';
import {
  buildOrderedDeckEntries,
  type BlankPaperStyle,
  type CustomBlankPage,
  type PrintScope,
  type RenderedInkExport,
  type SlideLang,
  type SlideSnippet,
} from '../../slides/inkUtils';
import { KaTeX } from '../KaTeX';
import { RichMathText } from './RichMathText';

interface SlidePrintViewProps {
  chapter?: SlideChapterId;
  includeInk: boolean;
  inkImagesBySlide: Record<number, RenderedInkExport>;
  snippetsBySlide?: Record<number, SlideSnippet[]>;
  printScope: PrintScope;
  customPages?: CustomBlankPage[];
  lang?: SlideLang;
}

function getPrintSnippetToneClass(tone?: SlideSnippet['tone']): string {
  if (tone === 'amber') return 'bg-amber-50 border-amber-300 text-amber-950';
  if (tone === 'emerald') return 'bg-emerald-50 border-emerald-300 text-emerald-950';
  if (tone === 'rose') return 'bg-rose-50 border-rose-300 text-rose-950';
  return 'bg-sky-50 border-sky-300 text-sky-950';
}

function renderPrintSnippets(snippets?: SlideSnippet[]) {
  if (!snippets || snippets.length === 0) return null;
  return snippets.map((snip) => (
    <div
      key={snip.id}
      style={{
        left: `${snip.x * 100}%`,
        top: `${snip.y * 100}%`,
        width: `${snip.w * 100}%`,
      }}
      className={`absolute z-[15] rounded-xl border px-3 py-2 shadow-sm pointer-events-none ${
        snip.kind === 'image'
          ? 'bg-white border-violet-300 text-slate-900'
          : snip.kind === 'formula'
            ? getPrintSnippetToneClass(snip.tone)
            : snip.kind === 'prompt'
              ? 'bg-sky-50 border-sky-300 text-slate-900'
              : 'bg-slate-50 border-slate-300 text-slate-900'
      }`}
    >
      {snip.label && (
        <div className="text-[11px] font-bold opacity-75 mb-0.5">{snip.label}</div>
      )}
      {snip.kind === 'image' && snip.imageDataUrl && (
        <img
          src={snip.imageDataUrl}
          alt={snip.label ?? 'Captured 3D view'}
          className="w-full h-auto rounded-lg border border-slate-200 object-contain my-1"
        />
      )}
      {snip.latex && (
        <div className="text-[18px] leading-normal overflow-hidden">
          <KaTeX math={snip.latex} />
        </div>
      )}
      {snip.text && (
        <div className="text-[13px] font-semibold leading-snug whitespace-pre-line mt-0.5">
          <RichMathText text={snip.text} />
        </div>
      )}
    </div>
  ));
}

function renderInkOverlayImg(inkExport?: RenderedInkExport) {
  if (!inkExport?.dataUrl) return null;
  const topPct = -inkExport.topExtendRatio * 100;
  const heightPct = (1 + inkExport.topExtendRatio) * 100;
  return (
    <img
      src={inkExport.dataUrl}
      alt=""
      style={{ top: `${topPct}%`, height: `${heightPct}%` }}
      className="absolute inset-x-0 w-full pointer-events-none z-20"
    />
  );
}

function SvgHaloText({
  x,
  y,
  fill,
  children,
  fontSize = 10,
  haloColor = '#f8fafc',
  textAnchor = 'middle',
  dominantBaseline = 'central',
}: {
  x: number;
  y: number;
  fill: string;
  children: string;
  fontSize?: number;
  haloColor?: string;
  textAnchor?: 'start' | 'middle' | 'end';
  dominantBaseline?: 'auto' | 'central' | 'middle';
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={fontSize}
      fontWeight="bold"
      fill={fill}
      textAnchor={textAnchor}
      dominantBaseline={dominantBaseline}
      stroke={haloColor}
      strokeWidth={3.5}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {children}
    </text>
  );
}

function renderSvgArrow(
  p1: [number, number],
  p2: [number, number],
  color: string,
  key: string,
  options: {
    opacity?: number;
    strokeWidth?: number;
    dashed?: boolean;
    label?: string;
    labelAtTip?: boolean;
    labelDist?: number;
    fontSize?: number;
    bounds?: { minX: number; maxX: number; minY: number; maxY: number };
  } = {},
) {
  const {
    opacity = 1,
    strokeWidth = 2.3,
    dashed = false,
    label,
    labelAtTip = false,
    labelDist = 11,
    fontSize = 10,
    bounds = { minX: 14, maxX: 244, minY: 12, maxY: 178 },
  } = options;
  const dx = p2[0] - p1[0];
  const dy = p2[1] - p1[1];
  const len = Math.hypot(dx, dy);
  if (!Number.isFinite(len) || len < 1) {
    return <circle key={key} cx={p1[0]} cy={p1[1]} r="3" fill={color} opacity={opacity} />;
  }
  const ux = dx / len;
  const uy = dy / len;
  const hl = Math.min(7, Math.max(4.5, len * 0.34));
  const hw = hl * 0.52;
  const bx = p2[0] - ux * hl;
  const by = p2[1] - uy * hl;

  let lx = (p1[0] + p2[0]) / 2;
  let ly = (p1[1] + p2[1]) / 2;
  if (labelAtTip) {
    lx = p2[0] + ux * labelDist;
    ly = p2[1] + uy * labelDist;
  } else {
    // Perpendicular unit normal biased upward-sideways so label sits beside shaft without obscuring it
    let nx = -uy;
    let ny = ux;
    if (ny > 0.35 || (Math.abs(ny) <= 0.35 && nx < 0)) {
      nx = -nx;
      ny = -ny;
    }
    lx += nx * labelDist;
    ly += ny * labelDist;
  }
  lx = Math.max(bounds.minX, Math.min(bounds.maxX, lx));
  ly = Math.max(bounds.minY, Math.min(bounds.maxY, ly));

  return (
    <g key={key} opacity={opacity}>
      <line
        x1={p1[0]}
        y1={p1[1]}
        x2={bx}
        y2={by}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '4 2' : undefined}
      />
      <polygon
        points={`${p2[0]},${p2[1]} ${bx - uy * hw},${by + ux * hw} ${bx + uy * hw},${by - ux * hw}`}
        fill={color}
      />
      {label && (
        <SvgHaloText x={lx} y={ly} fill={color} fontSize={fontSize}>
          {label}
        </SvgHaloText>
      )}
    </g>
  );
}

function StaticDiagramSVG({ kind, lang = 'th' }: { kind: SlideEmbed3DKind; lang?: SlideLang }) {
  const isEn = lang === 'en';
  const ox = 100;
  const oy = 115;
  const axBounds = { minX: 14, maxX: 226, minY: 12, maxY: 178 };

  return (
    <div className="h-full flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="text-sm font-bold text-slate-600 flex items-center justify-between">
        <span>{isEn ? '3D Interactive Diagram (Web)' : 'แผนภาพประกอบ 3 มิติ (Interactive 3D บนเว็บ)'}</span>
        <span className="font-mono text-xs text-sky-700">pongsanp.github.io/eng-math2-kusrc</span>
      </div>
      <svg viewBox="0 0 240 190" className="w-full flex-1 my-2">
        {/* Consistent 3D Axes with clear arrowheads & clear halo labels past arrow tips */}
        {renderSvgArrow([ox, oy], [48, 152], '#ef4444', 'ax-x', {
          strokeWidth: 1.5,
          label: 'x',
          labelAtTip: true,
          labelDist: 10,
          fontSize: 11,
          bounds: axBounds,
        })}
        {renderSvgArrow([ox, oy], [202, 115], '#10b981', 'ax-y', {
          strokeWidth: 1.5,
          label: 'y',
          labelAtTip: true,
          labelDist: 10,
          fontSize: 11,
          bounds: axBounds,
        })}
        {renderSvgArrow([ox, oy], [100, 26], '#3b82f6', 'ax-z', {
          strokeWidth: 1.5,
          label: 'z',
          labelAtTip: true,
          labelDist: 10,
          fontSize: 11,
          bounds: axBounds,
        })}

        {kind === 'plot_point' && (
          <g>
            <polyline points="100,115 72,135 160,135 160,60" fill="none" stroke="#0284c7" strokeWidth="2.5" />
            <rect x="72" y="60" width="88" height="75" fill="none" stroke="#94a3b8" strokeDasharray="3 3" />
            <circle cx="160" cy="60" r="4.5" fill="#f59e0b" />
            <SvgHaloText x={166} y={50} fill="#b45309" fontSize={11} textAnchor="start">
              P(x, y, z)
            </SvgHaloText>
          </g>
        )}

        {kind === 'arithmetic' && (
          <g>
            {renderSvgArrow([ox, oy], [145, 85], '#0284c7', 'st-u', { strokeWidth: 2.5, label: 'u', bounds: axBounds })}
            {renderSvgArrow([145, 85], [190, 105], '#059669', 'st-v', {
              strokeWidth: 2.2,
              dashed: true,
              label: 'v',
              bounds: axBounds,
            })}
            {renderSvgArrow([ox, oy], [190, 105], '#d97706', 'st-uv', {
              strokeWidth: 2.8,
              label: 'u + v',
              labelDist: 13,
              bounds: axBounds,
            })}
          </g>
        )}

        {(kind === 'dir_angles' || kind === 'projection') && (
          <g>
            {renderSvgArrow([ox, oy], [165, 55], '#0284c7', 'st-pu', { strokeWidth: 2.6, label: 'u', bounds: axBounds })}
            {renderSvgArrow([ox, oy], [195, 115], '#059669', 'st-pv', {
              strokeWidth: 2.2,
              label: 'v',
              labelAtTip: true,
              labelDist: 9,
              bounds: axBounds,
            })}
            <line x1="165" y1="55" x2="165" y2="115" stroke="#e11d48" strokeWidth="1.6" strokeDasharray="3 3" />
            {renderSvgArrow([ox, oy], [165, 115], '#d97706', 'st-proj', {
              strokeWidth: 3,
              label: 'Proj_v(u)',
              labelDist: 14,
              bounds: axBounds,
            })}
          </g>
        )}

        {kind === 'cross' && (
          <g>
            <polygon points="100,115 155,140 205,115 150,90" fill="rgba(6,182,212,0.18)" stroke="#0891b2" strokeDasharray="3 2" />
            {renderSvgArrow([ox, oy], [155, 140], '#0284c7', 'st-cu', { strokeWidth: 2.5, label: 'u', bounds: axBounds })}
            {renderSvgArrow([ox, oy], [150, 90], '#059669', 'st-cv', { strokeWidth: 2.5, label: 'v', bounds: axBounds })}
            {renderSvgArrow([ox, oy], [100, 40], '#e11d48', 'st-cx', {
              strokeWidth: 3,
              label: 'u × v',
              labelDist: 16,
              bounds: axBounds,
            })}
          </g>
        )}

        {kind === 'triple' && (
          <g>
            <polygon points="100,115 155,135 190,110 135,90" fill="rgba(139,92,246,0.12)" stroke="#7c3aed" strokeDasharray="3 2" />
            <polygon points="112,55 167,75 202,50 147,30" fill="rgba(139,92,246,0.16)" stroke="#7c3aed" strokeDasharray="3 2" />
            {renderSvgArrow([ox, oy], [112, 55], '#d97706', 'st-tw', { strokeWidth: 2.5, label: 'w', bounds: axBounds })}
            {renderSvgArrow([ox, oy], [155, 135], '#0284c7', 'st-tu', { strokeWidth: 2.5, label: 'u', bounds: axBounds })}
            {renderSvgArrow([ox, oy], [135, 90], '#059669', 'st-tv', { strokeWidth: 2.5, label: 'v', bounds: axBounds })}
            <SvgHaloText x={174} y={154} fill="#6d28d9" fontSize={10}>
              V = |u · (v × w)|
            </SvgHaloText>
          </g>
        )}

        {kind === 'line3d' && (
          <g>
            <line x1="40" y1="95" x2="215" y2="45" stroke="#2563eb" strokeWidth="2.5" />
            <circle cx="110" cy="75" r="4.5" fill="#0284c7" />
            <circle cx="165" cy="59" r="5" fill="#d97706" />
            <line x1="100" y1="115" x2="110" y2="75" stroke="#6366f1" strokeWidth="1.8" />
            <line x1="100" y1="115" x2="165" y2="59" stroke="#d97706" strokeWidth="1.8" strokeDasharray="3 2" />
            <SvgHaloText x={108} y={63} fill="#0284c7" fontSize={10}>
              P₀
            </SvgHaloText>
            <SvgHaloText x={170} y={46} fill="#b45309" fontSize={10}>
              P(t)
            </SvgHaloText>
          </g>
        )}

        {kind === 'ch2_planes' && (
          <g>
            <polygon
              points="72,135 162,115 100,48"
              fill="rgba(59,130,246,0.22)"
              stroke="#2563eb"
              strokeWidth="2"
            />
            {renderSvgArrow([112, 99], [148, 72], '#e11d48', 'ch2-n', {
              strokeWidth: 2.2,
              label: 'n',
              bounds: axBounds,
            })}
          </g>
        )}

        {(kind === 'ch2_quadric_gallery' || kind === 'ch2_ellipsoid') && (
          <g>
            <ellipse cx="100" cy="115" rx="54" ry="30" fill="rgba(14,165,233,0.14)" stroke="#0284c7" strokeWidth="2" />
            <ellipse cx="100" cy="115" rx="54" ry="12" fill="none" stroke="#dc2626" strokeWidth="1.5" />
            <ellipse cx="100" cy="115" rx="22" ry="30" fill="none" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3 2" />
          </g>
        )}

        {kind === 'ch2_hyperboloid1' && (
          <g>
            <ellipse cx="100" cy="52" rx="44" ry="11" fill="none" stroke="#0284c7" strokeWidth="1.8" />
            <ellipse cx="100" cy="115" rx="26" ry="8" fill="rgba(245,158,11,0.18)" stroke="#d97706" strokeWidth="1.8" />
            <ellipse cx="100" cy="166" rx="44" ry="11" fill="none" stroke="#0284c7" strokeWidth="1.8" />
            <path d="M56,52 Q86,115 56,166" fill="none" stroke="#dc2626" strokeWidth="1.8" />
            <path d="M144,52 Q114,115 144,166" fill="none" stroke="#dc2626" strokeWidth="1.8" />
          </g>
        )}

        {kind === 'ch2_hyperboloid2' && (
          <g>
            <path d="M62,48 Q100,98 138,48" fill="rgba(14,165,233,0.14)" stroke="#dc2626" strokeWidth="2" />
            <ellipse cx="100" cy="48" rx="38" ry="10" fill="none" stroke="#0284c7" strokeWidth="1.6" />
            <path d="M62,166 Q100,126 138,166" fill="rgba(14,165,233,0.14)" stroke="#dc2626" strokeWidth="2" />
            <ellipse cx="100" cy="166" rx="38" ry="10" fill="none" stroke="#0284c7" strokeWidth="1.6" />
          </g>
        )}

        {kind === 'ch2_cone' && (
          <g>
            <ellipse cx="100" cy="48" rx="42" ry="11" fill="none" stroke="#0284c7" strokeWidth="1.8" />
            <ellipse cx="100" cy="166" rx="42" ry="11" fill="none" stroke="#0284c7" strokeWidth="1.8" />
            <line x1="58" y1="48" x2="142" y2="166" stroke="#dc2626" strokeWidth="1.8" />
            <line x1="142" y1="48" x2="58" y2="166" stroke="#dc2626" strokeWidth="1.8" />
            <circle cx="100" cy="107" r="3.5" fill="#f59e0b" />
          </g>
        )}

        {kind === 'ch2_paraboloid' && (
          <g>
            <path d="M60,56 Q100,165 140,56" fill="rgba(14,165,233,0.15)" stroke="#dc2626" strokeWidth="2" />
            <ellipse cx="100" cy="56" rx="40" ry="11" fill="none" stroke="#0284c7" strokeWidth="1.8" />
            <circle cx="100" cy="111" r="3.5" fill="#f59e0b" />
          </g>
        )}

        {kind === 'ch2_saddle' && (
          <g>
            <path d="M52,85 Q100,138 148,85" fill="none" stroke="#0284c7" strokeWidth="2.2" />
            <path d="M68,142 Q100,90 132,142" fill="none" stroke="#dc2626" strokeWidth="2.2" />
            <circle cx="100" cy="115" r="3.5" fill="#f59e0b" />
          </g>
        )}

        {kind === 'ch2_cylinder' && (
          <g>
            <ellipse cx="100" cy="54" rx="34" ry="11" fill="rgba(16,185,129,0.14)" stroke="#059669" strokeWidth="1.8" />
            <ellipse cx="100" cy="154" rx="34" ry="11" fill="none" stroke="#059669" strokeWidth="1.8" />
            <line x1="66" y1="54" x2="66" y2="154" stroke="#059669" strokeWidth="1.8" />
            <line x1="134" y1="54" x2="134" y2="154" stroke="#059669" strokeWidth="1.8" />
          </g>
        )}

        {kind === 'ch2_translation' && (
          <g>
            <line x1="100" y1="115" x2="155" y2="75" stroke="#f97316" strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="155" cy="75" r="3.5" fill="#ea580c" />
            <ellipse cx="155" cy="75" rx="28" ry="18" fill="rgba(249,115,22,0.14)" stroke="#ea580c" strokeWidth="1.8" />
            <SvgHaloText x={165} y={50} fill="#c2410c" fontSize={10}>
              O′(h,k,l)
            </SvgHaloText>
          </g>
        )}
      </svg>
      <div className="text-xs text-slate-500 text-center">
        {isEn
          ? 'Open the web app to orbit interactively in 3D'
          : 'สแกนหรือเปิดเว็บเพื่อหมุนกราฟ 3 มิติแบบ Interactive'}
      </div>
    </div>
  );
}

function ExampleSceneSVG({
  scene,
  lang = 'th',
}: {
  scene: SlideExampleScene3D;
  lang?: SlideLang;
}) {
  const isEn = lang === 'en';
  const vecs = scene.vectors ?? [];
  const pts = scene.points ?? [];
  const lines = scene.lines ?? [];
  const tri = scene.triangle;

  let maxAbs = 0;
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

  const scale = maxAbs > 4.0 ? 3.6 / maxAbs : 1;
  const sv = (t: [number, number, number]): [number, number, number] => [
    t[0] * scale,
    t[1] * scale,
    t[2] * scale,
  ];

  const ox = 128;
  const oy = 102;
  const unit = 17;
  const proj = ([x, y, z]: [number, number, number]): [number, number] => [
    ox - x * 0.72 * unit + y * 0.96 * unit,
    oy + x * 0.42 * unit + y * 0.14 * unit - z * 0.96 * unit,
  ];
  const clampLabel = (x: number, y: number): [number, number] => [
    Math.max(12, Math.min(220, x)),
    Math.max(14, Math.min(176, y)),
  ];

  const scaledVecs = vecs.map((item) => {
    const o = item.origin ? sv(item.origin) : ([0, 0, 0] as [number, number, number]);
    const v = sv(item.vec);
    const tip: [number, number, number] = [o[0] + v[0], o[1] + v[1], o[2] + v[2]];
    return { ...item, o, v, tip, p1: proj(o), p2: proj(tip) };
  });

  const axX = proj([3.4, 0, 0]);
  const axY = proj([0, 3.4, 0]);
  const axZ = proj([0, 0, 3.4]);
  const axNegX = proj([-2.1, 0, 0]);
  const axNegY = proj([0, -2.1, 0]);
  const axNegZ = proj([0, 0, -2.1]);
  const exBounds = { minX: 16, maxX: 244, minY: 12, maxY: 178 };

  const parallelepipedFaces = (() => {
    if (!scene.showParallelepiped || scaledVecs.length < 3) return null;
    const u = scaledVecs[0].v;
    const v = scaledVecs[1].v;
    const w = scaledVecs[2].v;
    const add = (a: [number, number, number], b: [number, number, number]): [number, number, number] => [
      a[0] + b[0],
      a[1] + b[1],
      a[2] + b[2],
    ];
    const uv = add(u, v);
    const uw = add(u, w);
    const vw = add(v, w);
    const uvw = add(uv, w);
    const toPts = (arr: Array<[number, number, number]>) =>
      arr.map((p) => proj(p).join(',')).join(' ');
    const edges: Array<[[number, number, number], [number, number, number]]> = [
      [u, uv],
      [v, uv],
      [u, uw],
      [w, uw],
      [v, vw],
      [w, vw],
      [uv, uvw],
      [uw, uvw],
      [vw, uvw],
    ];
    return (
      <g>
        <polygon points={toPts([[0, 0, 0], u, uv, v])} fill="rgba(14,165,233,0.12)" />
        <polygon points={toPts([w, uw, uvw, vw])} fill="rgba(14,165,233,0.16)" />
        {edges.map(([a, b], idx) => {
          const pa = proj(a);
          const pb = proj(b);
          return (
            <line
              key={idx}
              x1={pa[0]}
              y1={pa[1]}
              x2={pb[0]}
              y2={pb[1]}
              stroke="#0ea5e9"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
          );
        })}
      </g>
    );
  })();

  const angleArc = (() => {
    if (!scene.showAngle || scaledVecs.length < 2) return null;
    const a = scaledVecs[0].v;
    const b = scaledVecs[1].v;
    const na = Math.hypot(a[0], a[1], a[2]);
    const nb = Math.hypot(b[0], b[1], b[2]);
    if (na < 1e-4 || nb < 1e-4) return null;
    const ua: [number, number, number] = [a[0] / na, a[1] / na, a[2] / na];
    const ub: [number, number, number] = [b[0] / nb, b[1] / nb, b[2] / nb];
    const r = Math.min(1.2, na * 0.7, nb * 0.7);
    const pts2d: Array<[number, number]> = [[ox, oy]];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const mix: [number, number, number] = [
        ua[0] * (1 - t) + ub[0] * t,
        ua[1] * (1 - t) + ub[1] * t,
        ua[2] * (1 - t) + ub[2] * t,
      ];
      const nm = Math.hypot(mix[0], mix[1], mix[2]) || 1;
      pts2d.push(proj([(mix[0] / nm) * r, (mix[1] / nm) * r, (mix[2] / nm) * r]));
    }
    const mid = pts2d[Math.floor(pts2d.length / 2)];
    return (
      <g>
        <polygon
          points={pts2d.map((p) => p.join(',')).join(' ')}
          fill="rgba(245,158,11,0.24)"
          stroke="#d97706"
          strokeWidth="1.2"
        />
        <SvgHaloText x={mid[0] + 4} y={mid[1] - 5} fill="#b45309" fontSize={10}>
          {scene.angleLabel ?? 'θ'}
        </SvgHaloText>
      </g>
    );
  })();

  const rightAngleBox = (() => {
    if (!scene.showRightAngle || scaledVecs.length < 2) return null;
    const a = scaledVecs[0].v;
    const b = scaledVecs[1].v;
    const na = Math.hypot(a[0], a[1], a[2]);
    const nb = Math.hypot(b[0], b[1], b[2]);
    if (na < 1e-4 || nb < 1e-4) return null;
    const s = Math.min(0.85, na * 0.4, nb * 0.4);
    const ua: [number, number, number] = [(a[0] / na) * s, (a[1] / na) * s, (a[2] / na) * s];
    const ub: [number, number, number] = [(b[0] / nb) * s, (b[1] / nb) * s, (b[2] / nb) * s];
    const p1 = proj(ua);
    const p2 = proj([ua[0] + ub[0], ua[1] + ub[1], ua[2] + ub[2]]);
    const p3 = proj(ub);
    return (
      <polyline
        points={`${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`}
        fill="none"
        stroke="#e11d48"
        strokeWidth="1.6"
      />
    );
  })();

  return (
    <div className="h-full flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-2 overflow-hidden">
      <svg viewBox="0 0 260 190" className="w-full flex-1 min-h-0">
        {/* Negative faint axes */}
        <line x1={ox} y1={oy} x2={axNegX[0]} y2={axNegX[1]} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" />
        <line x1={ox} y1={oy} x2={axNegY[0]} y2={axNegY[1]} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" />
        <line x1={ox} y1={oy} x2={axNegZ[0]} y2={axNegZ[1]} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" />

        {/* Positive axes with crisp arrowheads & clear x, y, z labels past arrow tips */}
        {renderSvgArrow([ox, oy], axX, '#ef4444', 'ex-ax-x', {
          strokeWidth: 1.4,
          label: 'x',
          labelAtTip: true,
          labelDist: 10,
          bounds: exBounds,
        })}
        {renderSvgArrow([ox, oy], axY, '#10b981', 'ex-ax-y', {
          strokeWidth: 1.4,
          label: 'y',
          labelAtTip: true,
          labelDist: 10,
          bounds: exBounds,
        })}
        {renderSvgArrow([ox, oy], axZ, '#3b82f6', 'ex-ax-z', {
          strokeWidth: 1.4,
          label: 'z',
          labelAtTip: true,
          labelDist: 10,
          bounds: exBounds,
        })}

        {tri && (
          <polygon
            points={tri.map((v) => proj(sv(v)).join(',')).join(' ')}
            fill="rgba(16,185,129,0.22)"
            stroke="#059669"
            strokeWidth="1.5"
          />
        )}

        {parallelepipedFaces}
        {angleArc}
        {rightAngleBox}

        {lines.map((l, idx) => {
          const p0 = sv(l.point);
          const len = Math.hypot(l.dir[0], l.dir[1], l.dir[2]) || 1;
          const u: [number, number, number] = [l.dir[0] / len, l.dir[1] / len, l.dir[2] / len];
          const span = 3.2;
          const pa = proj([p0[0] - span * u[0], p0[1] - span * u[1], p0[2] - span * u[2]]);
          const pb = proj([p0[0] + span * u[0], p0[1] + span * u[1], p0[2] + span * u[2]]);
          const pm = proj(p0);
          const ldx = pb[0] - pa[0];
          const ldy = pb[1] - pa[1];
          const llen = Math.hypot(ldx, ldy) || 1;
          let nx = -ldy / llen;
          let ny = ldx / llen;
          if (ny > 0) {
            nx = -nx;
            ny = -ny;
          }
          const [lx, ly] = clampLabel(pb[0] * 0.7 + pm[0] * 0.3 + nx * 10, pb[1] * 0.7 + pm[1] * 0.3 + ny * 10);
          const lineLabel = isEn ? (l.labelEn ?? l.label) : l.label;
          return (
            <g key={`l-${idx}`}>
              <line x1={pa[0]} y1={pa[1]} x2={pb[0]} y2={pb[1]} stroke={l.color} strokeWidth="2" />
              <circle cx={pm[0]} cy={pm[1]} r="3" fill={l.color} />
              {lineLabel && (
                <SvgHaloText x={lx} y={ly} fill={l.color} fontSize={10}>
                  {lineLabel}
                </SvgHaloText>
              )}
            </g>
          );
        })}

        {scaledVecs.map((v, idx) =>
          renderSvgArrow(v.p1, v.p2, v.color, `v-${idx}`, {
            opacity: v.opacity ?? 1,
            label: v.label,
            labelAtTip: false,
            labelDist: 11,
            bounds: exBounds,
          }),
        )}

        {pts.map((p, idx) => {
          const pp = proj(sv(p.pos));
          const [lx, ly] = clampLabel(pp[0] + 6, pp[1] - 9);
          return (
            <g key={`p-${idx}`}>
              <circle cx={pp[0]} cy={pp[1]} r="3.6" fill={p.color} stroke="#ffffff" strokeWidth="1" />
              {p.label && (
                <SvgHaloText x={lx} y={ly} fill={p.color} fontSize={10}>
                  {p.label}
                </SvgHaloText>
              )}
            </g>
          );
        })}
      </svg>
      {((isEn ? scene.hintEn : scene.hintTh) ?? scene.hintTh) && (
        <div className="text-[10px] text-slate-600 leading-tight truncate text-center pt-0.5 border-t border-slate-200/80">
          {(isEn ? scene.hintEn : scene.hintTh) ?? scene.hintTh}
        </div>
      )}
    </div>
  );
}

function renderPrintSlide(
  slide: SlideDef,
  index: number,
  total: number,
  includeInk: boolean,
  scopeText: string,
  lang: SlideLang,
  inkExport?: RenderedInkExport,
  snippets?: SlideSnippet[],
) {
  const isEn = lang === 'en';
  const loc = getLocalizedSlide(slide, lang);
  return (
    <div key={slide.id} className="print-slide-page bg-white">
      <div className="print-slide-slot">
        <div className="print-slide-inner bg-white text-slate-900 p-5 pb-3 flex flex-col justify-between border border-slate-200">
          {/* Slide Stage (matches on-screen overlay stage for 1:1 handwritten ink alignment) */}
      <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="shrink-0 flex items-start justify-between gap-4 border-b border-slate-200 pb-2.5">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-700">
              <span className="px-2 py-0.5 rounded bg-emerald-600 text-white">01417168</span>
              <span>{loc.primaryTag}</span>
              <span className="text-slate-400">• {loc.secondaryTag}</span>
            </div>
            <h2 className="text-[28px] leading-tight font-extrabold text-slate-900 mt-1">
              {loc.title}
            </h2>
            {loc.subtitle && <p className="text-sm text-slate-500">{loc.subtitle}</p>}
          </div>
          <div className="text-sm font-mono font-bold text-slate-500 shrink-0">
            {index + 1} / {total}
          </div>
        </div>

        {/* Body */}
        <div className="relative flex-1 min-h-0 py-3">
          {slide.kind === 'example' && loc.examples ? (
            <div className="h-full flex flex-col gap-3">
              {loc.examples.map((ex, i) => (
                <div
                  key={i}
                  className="flex-1 min-h-0 flex flex-col rounded-2xl border border-slate-200 p-3.5 bg-slate-50/50"
                >
                  <div className="text-[19px] font-bold text-slate-900 leading-snug">
                    {ex.displayLabel && (
                      <span
                        className={`mr-2 px-2.5 py-0.5 rounded text-sm font-bold ${
                          ex.displayLabel.includes('แนวข้อสอบ') ||
                          ex.displayLabel.includes('Drill')
                            ? 'bg-rose-100 text-rose-800 border border-rose-200'
                            : 'bg-sky-100 text-sky-800'
                        }`}
                      >
                        {ex.displayLabel}
                      </span>
                    )}
                    <RichMathText text={ex.displayPrompt} />
                  </div>
                  {ex.displayLatex && (
                    <div className="mt-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200 inline-block text-[20px] text-sky-900">
                      <KaTeX math={ex.displayLatex} />
                    </div>
                  )}

                  {ex.scene3D || ex.sceneCh2 ? (
                    <div className="flex-1 min-h-0 mt-2.5 grid grid-cols-12 gap-3">
                      <div
                        className="col-span-8 h-full rounded-xl border border-dashed border-slate-300 bg-white"
                        style={{
                          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                          backgroundSize: '18px 18px',
                        }}
                      />
                      <div className="col-span-4 min-h-0">
                        {ex.scene3D ? (
                          <ExampleSceneSVG scene={ex.scene3D} lang={lang} />
                        ) : (
                          <div className="h-full flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-2">
                            <svg viewBox="0 0 240 190" className="w-full flex-1 min-h-0">
                              <line x1="115" y1="108" x2="155" y2="78" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" />
                              <line x1="115" y1="108" x2="35" y2="108" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" />
                              <line x1="115" y1="108" x2="115" y2="178" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" />
                              {renderSvgArrow([115, 108], [58, 152], '#ef4444', 'ch2-blank-x', { strokeWidth: 1.5, label: 'x', labelAtTip: true, labelDist: 10 })}
                              {renderSvgArrow([115, 108], [210, 108], '#10b981', 'ch2-blank-y', { strokeWidth: 1.5, label: 'y', labelAtTip: true, labelDist: 10 })}
                              {renderSvgArrow([115, 108], [115, 22], '#3b82f6', 'ch2-blank-z', { strokeWidth: 1.5, label: 'z', labelAtTip: true, labelDist: 10 })}
                            </svg>
                            <div className="text-[10px] text-slate-500 text-center">
                              {isEn ? 'Sketch axes & surface here' : 'พื้นที่สเก็ตช์แกนและพื้นผิว 3 มิติ'}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div
                      className="flex-1 mt-2.5 rounded-xl border border-dashed border-slate-300 bg-white"
                      style={{
                        backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                        backgroundSize: '18px 18px',
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className={`h-full grid gap-4 ${slide.embed3D ? 'grid-cols-12' : 'grid-cols-1'}`}>
              <div
                className={
                  slide.embed3D
                    ? 'col-span-7 flex flex-col justify-center gap-3'
                    : slide.kind === 'summary'
                      ? 'grid grid-cols-2 gap-4 items-stretch'
                      : 'flex flex-col justify-center gap-3'
                }
              >
                {loc.cards?.map((card, cIdx) => (
                  <div
                    key={cIdx}
                    className={`rounded-2xl border border-slate-200 bg-slate-50/60 ${
                      slide.kind === 'summary'
                        ? 'p-3.5 space-y-2.5 flex flex-col justify-start'
                        : 'p-4 space-y-2'
                    }`}
                  >
                    <div className="text-[19px] font-bold text-slate-800">
                      <RichMathText text={card.heading} />
                    </div>
                    {card.bullets && (
                      <ul className="space-y-1.5 text-[17px] text-slate-700 list-disc pl-6 leading-relaxed">
                        {card.bullets.map((b, bIdx) => (
                          <li key={bIdx}>
                            <RichMathText text={b} />
                          </li>
                        ))}
                      </ul>
                    )}
                    {card.formulas && (
                      <div
                        className={
                          card.formulaCols === 2 ? 'grid grid-cols-2 gap-2' : 'space-y-2'
                        }
                      >
                        {card.formulas.map((f, fIdx) => (
                          <div
                            key={fIdx}
                            className={`rounded-xl bg-white border border-slate-200 px-3.5 py-2 ${
                              slide.kind === 'summary' ? 'text-[16px]' : 'text-[18px]'
                            }`}
                          >
                            {f.label && (
                              <div className="text-[13px] font-semibold text-slate-500 mb-0.5">
                                {f.label}
                              </div>
                            )}
                            <KaTeX math={f.latex} />
                          </div>
                        ))}
                      </div>
                    )}
                    {card.note && (
                      <div className="text-[14px] font-semibold text-amber-800">{card.note}</div>
                    )}
                  </div>
                ))}
              </div>
              {slide.embed3D && (
                <div className="col-span-5">
                  <StaticDiagramSVG kind={slide.embed3D} lang={lang} />
                </div>
              )}
            </div>
          )}

          {/* Pasted formula / card snippets underneath ink */}
          {includeInk && renderPrintSnippets(snippets)}

          {/* Transparent Handwritten Ink PNG Overlay (aligned 1:1 to Slide Body) */}
          {includeInk && renderInkOverlayImg(inkExport)}
        </div>
      </div>

      {/* Footer */}
      <div className="shrink-0 flex items-center justify-between text-xs text-slate-500 border-t border-slate-200 pt-2">
        <span>
          {isEn
            ? '01417168 Engineering Mathematics II • Faculty of Science at Sriracha, Kasetsart University'
            : '01417168 คณิตศาสตร์วิศวกรรม II • คณะวิทยาศาสตร์ ศรีราชา ม.เกษตรศาสตร์'}
        </span>
        <span>
          {scopeText} •{' '}
          {isEn
            ? includeInk
              ? 'With Handwritten Annotations'
              : 'Blank Worksheet Edition (GoodNotes)'
            : includeInk
              ? 'ฉบับรวมลายมือประกอบการสอน'
              : 'ฉบับเว้นที่เขียนประกอบการสอน (GoodNotes)'}
        </span>
        </div>
        </div>
      </div>
    </div>
  );
}

function getBlankPaperStyleCss(paperStyle: BlankPaperStyle): Record<string, string> {
  if (paperStyle === 'grid') {
    return {
      backgroundImage: 'radial-gradient(#cbd5e1 1.25px, transparent 1.25px)',
      backgroundSize: '20px 20px',
    };
  }
  if (paperStyle === 'lined') {
    return {
      backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 31px, #e2e8f0 31px 32px)',
      backgroundSize: '100% 32px',
    };
  }
  return {};
}

function renderPrintBlankPage(
  page: CustomBlankPage,
  lecture: 1 | 2,
  blankIndexAfterSlide: number,
  index: number,
  total: number,
  includeInk: boolean,
  scopeText: string,
  lang: SlideLang,
  inkExport?: RenderedInkExport,
  snippets?: SlideSnippet[],
) {
  const isEn = lang === 'en';
  const styleLabel = isEn
    ? page.paperStyle === 'grid'
      ? 'Dot Grid'
      : page.paperStyle === 'lined'
        ? 'Lined Paper'
        : 'Blank Paper'
    : page.paperStyle === 'grid'
      ? 'กระดาษจุด'
      : page.paperStyle === 'lined'
        ? 'กระดาษมีเส้น'
        : 'กระดาษเปล่า';

  return (
    <div key={page.id} className="print-slide-page bg-white">
      <div className="print-slide-slot">
        <div className="print-slide-inner bg-white text-slate-900 p-5 pb-3 flex flex-col justify-between border border-slate-200">
          <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
            {/* Header matching regular slide proportion */}
            <div className="shrink-0 flex items-start justify-between gap-4 border-b border-slate-200 pb-2.5">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-white">01417168</span>
                  <span>{isEn ? `Lecture ${lecture}` : `คาบที่ ${lecture}`}</span>
                  <span className="text-slate-400">
                    • {isEn ? 'Extra Note Page' : 'หน้ากระดาษจดเพิ่มเติม'} ({styleLabel})
                  </span>
                </div>
                <h2 className="text-[28px] leading-tight font-extrabold text-slate-900 mt-1">
                  {isEn
                    ? `Blank Note Sheet #${blankIndexAfterSlide}`
                    : `กระดาษจดเพิ่มเติม #${blankIndexAfterSlide}`}
                </h2>
                <p className="text-sm text-slate-500">
                  {isEn
                    ? 'Extra workspace for derivations and practice'
                    : 'พื้นที่จดคำนวณและแบบฝึกหัดเพิ่มเติม'}
                </p>
              </div>
              <div className="text-sm font-mono font-bold text-slate-500 shrink-0">
                {index + 1} / {total}
              </div>
            </div>

            {/* Body (matches SlidesDeck Blank Note Body + ink 1:1) */}
            <div className="relative flex-1 min-h-0 py-3">
              <div
                className="h-full w-full rounded-2xl border border-dashed border-slate-300 bg-white"
                style={getBlankPaperStyleCss(page.paperStyle)}
              />
              {includeInk && renderPrintSnippets(snippets)}
              {includeInk && renderInkOverlayImg(inkExport)}
            </div>
          </div>

          {/* Footer */}
          <div className="shrink-0 flex items-center justify-between text-xs text-slate-500 border-t border-slate-200 pt-2">
            <span>
              {isEn
                ? '01417168 Engineering Mathematics II • Faculty of Science at Sriracha, Kasetsart University'
                : '01417168 คณิตศาสตร์วิศวกรรม II • คณะวิทยาศาสตร์ ศรีราชา ม.เกษตรศาสตร์'}
            </span>
            <span>
              {scopeText} •{' '}
              {isEn
                ? includeInk
                  ? 'With Handwritten Annotations'
                  : 'Blank Worksheet Edition (GoodNotes)'
                : includeInk
                  ? 'ฉบับรวมลายมือประกอบการสอน'
                  : 'ฉบับเว้นที่เขียนประกอบการสอน (GoodNotes)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SlidePrintView({
  chapter = 'ch1',
  includeInk,
  inkImagesBySlide,
  snippetsBySlide = {},
  printScope,
  customPages = [],
  lang = 'th',
}: SlidePrintViewProps) {
  const isEn = lang === 'en';
  const baseSlides = chapter === 'ch2' ? CH2_VISIBLE_SLIDES : CH1_VISIBLE_SLIDES;
  const orderedAll = buildOrderedDeckEntries(baseSlides, customPages);
  const entriesToPrint =
    printScope === 'lec1'
      ? orderedAll.filter((e) => e.lecture === 1)
      : printScope === 'lec2'
        ? orderedAll.filter((e) => e.lecture === 2)
        : orderedAll;

  const scopeText = isEn
    ? printScope === 'lec1'
      ? 'Lecture 1'
      : printScope === 'lec2'
        ? 'Lecture 2'
        : 'Full Chapter'
    : printScope === 'lec1'
      ? 'คาบที่ 1'
      : printScope === 'lec2'
        ? 'คาบที่ 2'
        : 'ครบทั้งบท';

  return (
    <div className="hidden print:block">
      {entriesToPrint.map((entry, idx) =>
        entry.kind === 'builtin'
          ? renderPrintSlide(
              entry.slide,
              idx,
              entriesToPrint.length,
              includeInk,
              scopeText,
              lang,
              inkImagesBySlide[entry.slide.id],
              snippetsBySlide[entry.slide.id],
            )
          : renderPrintBlankPage(
              entry.page,
              entry.lecture,
              entry.blankIndexAfterSlide,
              idx,
              entriesToPrint.length,
              includeInk,
              scopeText,
              lang,
              inkImagesBySlide[entry.page.id],
              snippetsBySlide[entry.page.id],
            ),
      )}
    </div>
  );
}
