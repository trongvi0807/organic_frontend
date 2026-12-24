// @vitest-environment jsdom
import { act, createElement as h } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useSlideshow } from './useSlideshow';

let root, container, reduced;
function Show({ count }) {
  const show = useSlideshow(count, 5000);
  const { key, ...progress } = show.progressProps;
  return h('div', {}, h('output', {}, show.index), h('button', { id: 'pause', onClick: show.toggle }), h('button', { id: 'back', onClick: show.previous }), show.autoplay && h('i', { key, ...progress }));
}
const finish = () => act(async () => container.querySelector('i').dispatchEvent(new Event('animationend', { bubbles: true })));
const click = (id) => act(async () => container.querySelector(id).click());
const index = () => container.querySelector('output').textContent;
beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true; reduced = false;
  window.matchMedia = vi.fn(() => ({ matches: reduced, addEventListener() {}, removeEventListener() {} }));
  container = document.createElement('div'); document.body.append(container); root = createRoot(container);
});
afterEach(async () => { await act(async () => root.unmount()); container.remove(); delete window.matchMedia; });

it('advances when the progress bar completes and wraps both ways', async () => {
  await act(async () => root.render(h(Show, { count: 2 })));
  await finish(); expect(index()).toBe('1');
  await finish(); expect(index()).toBe('0');
  await click('#back'); expect(index()).toBe('1');
});
it('freezes the progress bar while paused', async () => {
  await act(async () => root.render(h(Show, { count: 2 })));
  expect(container.querySelector('i').dataset.running).toBe('true');
  await click('#pause'); expect(container.querySelector('i').dataset.running).toBe('false');
});
it('does not autoplay for one slide or reduced motion', async () => {
  await act(async () => root.render(h(Show, { count: 1 }))); expect(container.querySelector('i')).toBeNull();
  reduced = true;
  await act(async () => root.render(h(Show, { key: 'r', count: 3 }))); expect(container.querySelector('i')).toBeNull();
});
