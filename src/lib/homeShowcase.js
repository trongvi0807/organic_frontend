import { safeMediaUrl } from './productDetail';
import { shoppingCategories } from './homeMerchandising';

// House slides keep the hero moving until the shop has published enough banners of its own.
export const HOUSE_SLIDES = [
  { title: 'Một bữa ăn lành. Một ngày thật xanh.', subtitle: 'Rau củ, trái cây và những nguyên liệu gần gũi, chọn vừa đủ cho căn bếp nhà mình.', imageUrl: '/images/vegetables.jpg', imageAlt: 'Tô rau củ nhiều màu trên bàn gỗ', buttonHref: '/san-pham', buttonLabel: 'Bắt đầu đi chợ' },
  { title: 'Hiểu rõ nguồn gốc. An tâm lựa chọn.', subtitle: 'Xem nơi sản xuất, hồ sơ chứng nhận và thời hạn hiệu lực trước khi thêm vào giỏ.', imageUrl: '/images/oil.jpg', imageAlt: 'Bình dầu ô liu cạnh những trái ô liu', buttonHref: '/ve-cua-hang', buttonLabel: 'Xem nguồn gốc' },
  { title: 'Thêm sắc màu cho bữa ăn hôm nay.', subtitle: 'Gợi ý nhỏ để thực đơn mỗi ngày đa dạng và cân bằng hơn.', imageUrl: '/images/strawberries.jpg', imageAlt: 'Dâu tây đỏ mọng', buttonHref: '/diem-noi-bat#dinh-duong', buttonLabel: 'Tìm cảm hứng' },
];

export function heroSlides(content = {}, minimum = 3) {
  const published = (content.banners || []).filter((banner) => banner?.title || safeMediaUrl(banner?.imageUrl));
  const slides = published.length > 1 ? published : [...published, ...HOUSE_SLIDES].slice(0, minimum);
  return slides.map((slide, index) => ({
    ...slide,
    title: (index === 0 && content.headline) || slide.title || 'organicfood.vn',
    subtitle: (index === 0 && content.introduction) || slide.subtitle,
    imageUrl: safeMediaUrl(slide.imageUrl) || '/images/vegetables.jpg',
  }));
}

const uniqueProducts = (...lists) => [...new Map(lists.flat().filter(Boolean).map((product) => [product.id, product])).values()];

export function spotlightProducts(home, limit = 5) {
  return uniqueProducts(home.featuredProducts || [], home.discountedProducts || [], home.certifiedProducts || [], home.newProducts || [])
    .filter((product) => product.minPrice != null && product.stock !== 0 && safeMediaUrl(product.imageUrl))
    .slice(0, limit);
}

export function discountPercent(product) {
  const price = Number(product.minPrice), original = Number(product.compareAtPrice);
  return price > 0 && original > price ? Math.floor((original - price) / original * 100) : 0;
}

// Only announce what the API returned: current markdowns first, then the aisles to browse.
export function tickerItems(home) {
  const offers = (home.discountedProducts || []).filter((product) => discountPercent(product) > 0 && product.slug).slice(0, 5)
    .map((product) => ({ key: `p-${product.id}`, label: product.productName, tag: `-${discountPercent(product)}%`, to: `/san-pham/${encodeURIComponent(product.slug)}` }));
  const aisles = shoppingCategories(home.categories).filter((item) => Number(item.productCount) > 0).slice(0, 8)
    .map((item) => ({ key: `c-${item.id}`, label: item.name, to: `/san-pham?category=${encodeURIComponent(item.id)}` }));
  return [...offers, ...aisles];
}
