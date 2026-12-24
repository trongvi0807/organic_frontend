import { expect, it } from 'vitest';
import { discountPercent, heroSlides, HOUSE_SLIDES, spotlightProducts, tickerItems } from './homeShowcase';

it('fills a short hero with house slides but leaves a published set alone', () => {
  expect(heroSlides({})).toHaveLength(3);
  const one = heroSlides({ headline: 'Tết xanh', banners: [{ title: 'Banner', imageUrl: 'javascript:alert(1)' }] });
  expect(one.map((slide) => slide.title)).toEqual(['Tết xanh', HOUSE_SLIDES[0].title, HOUSE_SLIDES[1].title]);
  expect(one[0].imageUrl).toBe('/images/vegetables.jpg');
  expect(heroSlides({ banners: [{ title: 'A' }, { title: 'B' }] }).map((slide) => slide.title)).toEqual(['A', 'B']);
});

it('spotlights each purchasable product with a photo once', () => {
  const a = { id: 'a', minPrice: 1, imageUrl: '/a.jpg' };
  const home = { featuredProducts: [a, { id: 'b', minPrice: 1 }], newProducts: [a, { id: 'c', minPrice: 2, imageUrl: '/c.jpg', stock: 0 }, { id: 'd', minPrice: 3, imageUrl: '/d.jpg' }] };
  expect(spotlightProducts(home).map((product) => product.id)).toEqual(['a', 'd']);
});

it('announces real markdowns and stocked aisles only', () => {
  expect(discountPercent({ minPrice: 89000, compareAtPrice: 105000 })).toBe(15);
  expect(discountPercent({ minPrice: 89000, compareAtPrice: null })).toBe(0);
  const items = tickerItems({
    discountedProducts: [{ id: '1', slug: 'bo sap', productName: 'Bơ', minPrice: 80, compareAtPrice: 100 }, { id: '2', slug: 'x', productName: 'X', minPrice: 80 }],
    categories: [{ id: 'r', name: 'Rau củ', productCount: 2 }, { id: 'e', name: 'Trống', productCount: 0 }, { id: 'k', name: 'Combo Tết', productCount: 3 }],
  });
  expect(items.map((item) => [item.label, item.tag, item.to])).toEqual([['Bơ', '-20%', '/san-pham/bo%20sap'], ['Rau củ', undefined, '/san-pham?category=r']]);
});
