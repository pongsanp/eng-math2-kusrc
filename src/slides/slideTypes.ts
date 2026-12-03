import type {
  ArithmeticState,
  CoordsVecState,
  CrossTripleState,
  CylindersState,
  DotProjState,
  Lines3DState,
  PlanesState,
  QuadricsState,
  TranslationState,
} from '../types';

export type SlideChapterId = 'ch1' | 'ch2';

export type Ch1DashboardTarget =
  | { tab: 'coords_vec'; patch?: Partial<CoordsVecState> }
  | { tab: 'arithmetic'; patch?: Partial<ArithmeticState> }
  | { tab: 'dot_proj'; patch?: Partial<DotProjState> }
  | { tab: 'cross_triple'; patch?: Partial<CrossTripleState> }
  | { tab: 'lines3d'; patch?: Partial<Lines3DState> };

export type Ch2DashboardTarget =
  | { tab: 'planes'; patch?: Partial<PlanesState> }
  | { tab: 'cylinders'; patch?: Partial<CylindersState> }
  | { tab: 'quadrics'; patch?: Partial<QuadricsState> }
  | { tab: 'translation'; patch?: Partial<TranslationState> };

export type DashboardTarget = Ch1DashboardTarget | Ch2DashboardTarget;

export type SlideEmbed3DKind =
  | 'plot_point'
  | 'arithmetic'
  | 'dir_angles'
  | 'projection'
  | 'cross'
  | 'triple'
  | 'line3d'
  | 'ch2_planes'
  | 'ch2_quadric_gallery'
  | 'ch2_ellipsoid'
  | 'ch2_hyperboloid1'
  | 'ch2_hyperboloid2'
  | 'ch2_cone'
  | 'ch2_paraboloid'
  | 'ch2_saddle'
  | 'ch2_cylinder'
  | 'ch2_translation';

export interface SlideFormulaBlock {
  label?: string;
  latex: string;
  tone?: 'sky' | 'emerald' | 'amber' | 'rose' | 'slate';
}

export interface SlideSectionCard {
  heading: string;
  bullets?: string[];
  formulas?: SlideFormulaBlock[];
  formulaCols?: 1 | 2;
  note?: string;
}

export interface SlideCustomVector {
  vec: [number, number, number];
  origin?: [number, number, number];
  color: string;
  label?: string;
  opacity?: number;
}

export interface SlideCustomPoint {
  pos: [number, number, number];
  color: string;
  label?: string;
}

export interface SlideCustomLine {
  point: [number, number, number];
  dir: [number, number, number];
  color: string;
  label?: string;
  labelEn?: string;
}

export interface SlideExampleScene3D {
  vectors?: SlideCustomVector[];
  points?: SlideCustomPoint[];
  lines?: SlideCustomLine[];
  triangle?: [[number, number, number], [number, number, number], [number, number, number]];
  showAngle?: boolean;
  angleLabel?: string;
  showRightAngle?: boolean;
  showParallelepiped?: boolean;
  hintTh?: string;
  hintEn?: string;
}

export interface SlideExampleCh2Variant {
  label: string;
  labelEn?: string;
  kind: 'planes' | 'cylinders' | 'quadrics' | 'translation';
  planes?: Partial<PlanesState>;
  cylinders?: Partial<CylindersState>;
  quadrics?: Partial<QuadricsState>;
  translation?: Partial<TranslationState>;
}

export interface SlideExampleCh2Scene3D {
  variants: SlideExampleCh2Variant[];
  hintTh?: string;
  hintEn?: string;
  /** Starts as blank (x, y, z) axes until lecturer taps "Reveal 3D" */
  defaultHidden?: boolean;
}

export interface SlideExampleItem {
  label?: string;
  labelEn?: string;
  promptTh: string;
  promptEn?: string;
  promptLatex?: string;
  promptLatexEn?: string;
  scene3D?: SlideExampleScene3D;
  sceneCh2?: SlideExampleCh2Scene3D;
  isExamDrill?: boolean;
}

export interface SlideDef {
  id: number;
  lecture: 1 | 2;
  kind: 'cover' | 'concept' | 'example' | 'summary';
  tagTh: string;
  tagEn: string;
  badgeEn?: string;
  badgeEnPublic?: string;
  titleTh: string;
  titleEn: string;
  tagThPublic?: string;
  titleThPublic?: string;
  titleEnPublic?: string;
  isExamDrill?: boolean;
  subtitle?: string;
  subtitleEn?: string;
  cards?: SlideSectionCard[];
  cardsEn?: SlideSectionCard[];
  embed3D?: SlideEmbed3DKind;
  embedHintTh?: string;
  embedHintEn?: string;
  examples?: SlideExampleItem[];
  writeHeightHint?: 'compact' | 'tall';
}

export function getLocalizedSlide(slide: SlideDef, lang: 'th' | 'en') {
  const isEn = lang === 'en';
  return {
    primaryTag: isEn ? (slide.badgeEn ?? `Lecture ${slide.lecture}`) : slide.tagTh,
    secondaryTag: slide.tagEn,
    title: isEn ? slide.titleEn : slide.titleTh,
    subtitle: isEn ? (slide.subtitleEn ?? '') : (slide.subtitle ?? slide.titleEn),
    cards: isEn ? (slide.cardsEn ?? slide.cards) : slide.cards,
    embedHint: isEn ? slide.embedHintEn : slide.embedHintTh,
    examples: slide.examples?.map((ex) => ({
      ...ex,
      displayLabel: isEn ? (ex.labelEn ?? ex.label) : ex.label,
      displayPrompt: isEn ? (ex.promptEn ?? ex.promptTh) : ex.promptTh,
      displayLatex: isEn ? (ex.promptLatexEn ?? ex.promptLatex) : ex.promptLatex,
      displaySceneHint: isEn
        ? (ex.scene3D?.hintEn ?? ex.scene3D?.hintTh ?? ex.sceneCh2?.hintEn ?? ex.sceneCh2?.hintTh)
        : (ex.scene3D?.hintTh ?? ex.sceneCh2?.hintTh),
    })),
  };
}
