export const STORY_DURATION_SECONDS = 4;
export const VIDEO_FPS = 24;

export interface ScrollMilestone {
  id: string;
  number: string;
  shortLabel: string;
  timestampLabel: string;
  title: string;
  subtitle: string;
  description: string;
  startProgress: number;
  endProgress: number;
  anchorProgress: number;
  accentColor: string;
}

/**
 * Exactly 3 scroll milestones synchronized with the 4-second burger video:
 * - Milestone 1: 0.0s (progress 0.00) -> THE BIG INTRO
 * - Milestone 2: 2.0s (progress 0.50) -> THE INGREDIENTS
 * - Milestone 3: 4.0s (progress 1.00) -> THE FINAL CRAVING
 */
export const SCROLL_MILESTONES: ScrollMilestone[] = [
  {
    id: 'intro',
    number: '01',
    shortLabel: 'THE BIG INTRO',
    timestampLabel: '0.0s',
    title: 'MEET THE KING.',
    subtitle: 'Double the crunch. Double the attitude.',
    description: 'A burger built to rule your cravings.',
    startProgress: 0,
    endProgress: 0.35,
    anchorProgress: 0,
    accentColor: '#FFD400',
  },
  {
    id: 'ingredients',
    number: '02',
    shortLabel: 'THE INGREDIENTS',
    timestampLabel: '2.0s',
    title: 'CRUNCH. LAYER. REPEAT.',
    subtitle: 'Golden crispy chicken. Fresh lettuce. Juicy tomatoes. Melted cheddar.',
    description: 'Every layer brings something legendary.',
    startProgress: 0.35,
    endProgress: 0.8,
    anchorProgress: 0.5,
    accentColor: '#FF6B00',
  },
  {
    id: 'finale',
    number: '03',
    shortLabel: 'THE FINAL CRAVING',
    timestampLabel: '4.0s',
    title: 'BITE INTO GREATNESS.',
    subtitle: 'Two patties. One legendary burger.',
    description: 'Your cravings just found their king.',
    startProgress: 0.8,
    endProgress: 1,
    anchorProgress: 1,
    accentColor: '#FFD400',
  },
];

export interface IngredientCallout {
  id: string;
  label: string;
  detail: string;
  side: 'left' | 'right';
  /** Normalized coordinates (0..100) matching the exploded burger around 2.0s (frame 48) */
  targetX: number;
  targetY: number;
  badgeX: number;
  badgeY: number;
  accent: string;
}

/**
 * Coordinates calibrated directly against the exploded burger at 2.0s of Chicken_burger_animation_sequence_c5c94b97_1080p.mp4
 */
export const INGREDIENT_CALLOUTS: IngredientCallout[] = [
  {
    id: 'bun',
    label: 'TOASTED SESAME CROWN',
    detail: 'Golden brioche glaze',
    side: 'right',
    targetX: 59,
    targetY: 14,
    badgeX: 73,
    badgeY: 18,
    accent: '#FFD400',
  },
  {
    id: 'lettuce',
    label: 'FRESH LETTUCE',
    detail: 'Chilled crisp crunch',
    side: 'left',
    targetX: 34,
    targetY: 30,
    badgeX: 21.5,
    badgeY: 46,
    accent: '#8CE94C',
  },
  {
    id: 'tomatoes',
    label: 'JUICY TOMATOES',
    detail: 'Thick vine-ripened slices',
    side: 'right',
    targetX: 63,
    targetY: 40,
    badgeX: 74,
    badgeY: 38,
    accent: '#FF4E3D',
  },
  {
    id: 'patty-top',
    label: 'GOLDEN CRISPY CHICKEN',
    detail: 'Double-layered crunch',
    side: 'left',
    targetX: 32,
    targetY: 50,
    badgeX: 25,
    badgeY: 62,
    accent: '#FF6B00',
  },
  {
    id: 'cheddar',
    label: 'MELTED CHEDDAR',
    detail: 'Sharp aged gold melt',
    side: 'right',
    targetX: 62,
    targetY: 60,
    badgeX: 74,
    badgeY: 62,
    accent: '#FFD400',
  },
  {
    id: 'patty-bottom',
    label: 'DOUBLE CRUNCH BASE',
    detail: 'Extra fillet + crisp leaf',
    side: 'left',
    targetX: 33,
    targetY: 73,
    badgeX: 25,
    badgeY: 79,
    accent: '#FF8A00',
  },
  {
    id: 'sauce',
    label: 'SIGNATURE GARLIC MAYO',
    detail: 'Whipped velvety finish',
    side: 'right',
    targetX: 60,
    targetY: 86,
    badgeX: 74,
    badgeY: 83,
    accent: '#FFFFFF',
  },
];

export function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

export function progressToVideoSeconds(progress: number): number {
  return clamp01(progress) * STORY_DURATION_SECONDS;
}

/**
 * Direct continuous synchronization across the 4-second video:
 * - progress 0.00 -> 0.0s (Frame 0, assembled intro)
 * - progress 0.50 -> 2.0s (Frame 48, exploded ingredients)
 * - progress 1.00 -> 4.0s (Frame 93, final craving)
 */
export function mapProgressToFrameIndex(progress: number, totalFrames: number): number {
  const maxIdx = Math.max(0, totalFrames - 1);
  if (maxIdx === 0) return 0;

  const targetSeconds = progressToVideoSeconds(progress);
  const frameIndex = Math.round(targetSeconds * VIDEO_FPS);
  return Math.max(0, Math.min(maxIdx, frameIndex));
}

export function getActiveMilestoneIndex(progress: number): number {
  const p = clamp01(progress);
  if (p < 0.35) return 0;
  if (p < 0.8) return 1;
  return 2;
}

export function formatTimecode(progress: number): string {
  const seconds = Math.min(STORY_DURATION_SECONDS, progressToVideoSeconds(progress));
  return `${seconds.toFixed(1)}s`;
}
