/**
 * Maths for the scroll-driven hero film on the home page.
 *
 * Progress runs from 0 (top of the film) to 1 (end). Each caption "chapter"
 * has a core range where it is fully visible and fades out linearly over
 * `FADE` either side, so neighbouring chapters cross-fade.
 */

export const FADE = 0.1;

/** Core (fully visible) range of each chapter, in scroll progress. */
export const chapterCores: ReadonlyArray<readonly [number, number]> = [
  [0, 0.2],
  [0.3, 0.45],
  [0.55, 0.7],
  [0.8, 1],
];

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** How visible a chapter's caption is at this progress (0 to 1). */
export function chapterOpacity(progress: number, index: number): number {
  const core = chapterCores[index];
  if (!core) return 0;
  const [start, end] = core;
  const distance =
    progress < start ? start - progress : progress > end ? progress - end : 0;
  return clamp(1 - distance / FADE, 0, 1);
}

/** The chapter that is most visible at this progress. */
export function activeChapter(progress: number): number {
  let best = 0;
  let bestOpacity = -1;
  chapterCores.forEach((_, index) => {
    const opacity = chapterOpacity(progress, index);
    if (opacity > bestOpacity) {
      best = index;
      bestOpacity = opacity;
    }
  });
  return best;
}

/**
 * Scroll progress through the pinned hero.
 *
 * @param sectionTop     the section's top edge, from getBoundingClientRect()
 * @param sectionHeight  the full (tall) section height
 * @param pinnedHeight   the height of the pinned frame that stays on screen
 * @param pinOffset      where the frame pins below the top of the viewport
 */
export function scrollProgress(
  sectionTop: number,
  sectionHeight: number,
  pinnedHeight: number,
  pinOffset: number,
): number {
  const distance = sectionHeight - pinnedHeight;
  if (distance <= 0) return 0;
  return clamp((pinOffset - sectionTop) / distance, 0, 1);
}
