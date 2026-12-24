import { useEffect } from 'react';

// Publishes the mouse position inside an element as --px / --py (-1 to 1); CSS decides what moves.
export function usePointerDrift(ref) {
  useEffect(() => {
    const node = ref.current;
    if (!node || !window.matchMedia?.('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let frame = 0;
    const set = (x, y) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { node.style.setProperty('--px', x.toFixed(3)); node.style.setProperty('--py', y.toFixed(3)); });
    };
    const move = (event) => {
      const box = node.getBoundingClientRect();
      set((event.clientX - box.left) / box.width * 2 - 1, (event.clientY - box.top) / box.height * 2 - 1);
    };
    const leave = () => set(0, 0);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(frame); node.removeEventListener('pointermove', move); node.removeEventListener('pointerleave', leave); };
  }, [ref]);
}
