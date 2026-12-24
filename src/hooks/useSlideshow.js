import { useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

// The visible progress bar is the clock: when its CSS animation ends, the next slide starts.
// Pausing freezes the bar, so the bar and the slide can never drift apart.
export function useSlideshow(count, durationMs) {
  const [position, setPosition] = useState({ index: 0, turn: 0 });
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const reducedMotion = useReducedMotion();
  const index = count ? position.index % count : 0;
  const autoplay = count > 1 && !reducedMotion;
  const go = (target) => setPosition((old) => ({ index: ((target % count) + count) % count, turn: old.turn + 1 }));
  return {
    index, count, paused, autoplay, go,
    running: autoplay && !paused && !held,
    next: () => go(index + 1),
    previous: () => go(index - 1),
    toggle: () => setPaused((value) => !value),
    // Keyboard users keep the slide they are reading; a mouse click does not stop the show.
    holdProps: {
      onFocusCapture: (event) => setHeld(event.target.matches(':focus-visible')),
      onBlurCapture: (event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false); },
    },
    progressProps: {
      key: `${index}-${position.turn}`,
      'data-running': autoplay && !paused && !held,
      style: { '--slide-duration': `${durationMs}ms` },
      onAnimationEnd: () => { if (autoplay) go(index + 1); },
    },
  };
}
