import type { PointerEvent } from 'react';

/** Moves the glow on a `.card` to the pointer. */
export const spotlight = (event: PointerEvent<HTMLElement>): void => {
  const card = (event.target as HTMLElement).closest<HTMLElement>('.card');
  if (!card) return;

  const box = card.getBoundingClientRect();
  card.style.setProperty('--x', `${event.clientX - box.left}px`);
  card.style.setProperty('--y', `${event.clientY - box.top}px`);
};
