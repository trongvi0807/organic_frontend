// Decorative only: a copy of the product photo travels to the cart button after a successful add.
export function flyToCart(image) {
  const cart = document.querySelector('.store-cart-toggle');
  if (!image?.animate || !cart || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const from = image.getBoundingClientRect(), to = cart.getBoundingClientRect();
  if (!from.width || !to.width) return;
  const size = Math.min(from.width, 150);
  const left = from.left + (from.width - size) / 2, top = from.top + (from.height - size) / 2;
  const copy = image.cloneNode();
  copy.alt = '';
  copy.setAttribute('aria-hidden', 'true');
  Object.assign(copy.style, { position: 'fixed', left: `${left}px`, top: `${top}px`, width: `${size}px`, height: `${size}px`, objectFit: 'cover', borderRadius: '50%', zIndex: 60, pointerEvents: 'none', boxShadow: '0 18px 40px #10291c55' });
  document.body.append(copy);
  const x = to.left + to.width / 2 - left - size / 2, y = to.top + to.height / 2 - top - size / 2;
  copy.animate([
    { transform: 'translate(0, 0) scale(1)', opacity: 1 },
    { transform: `translate(${x * 0.45}px, ${y * 0.55 - 70}px) scale(.62)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${x}px, ${y}px) scale(.12)`, opacity: 0.35 },
  ], { duration: 820, easing: 'cubic-bezier(.5, .05, .25, 1)' }).finished.catch(() => {}).finally(() => copy.remove());
}
