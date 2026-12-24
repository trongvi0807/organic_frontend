import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BadgeCheck, Eye, Layers, Package } from 'lucide-react';
import { SlideArrows, SlideProgress } from '@/components/home/SlideControls';
import { usePointerDrift } from '@/hooks/usePointerDrift';
import { useProductAvailability } from '@/hooks/useProductAvailability';
import { useSlideshow } from '@/hooks/useSlideshow';
import { discountPercent, spotlightProducts } from '@/lib/homeShowcase';
import { productHref, safeMediaUrl } from '@/lib/productDetail';
import { currentSale, saleChoices } from '@/lib/saleOptions';
import { currency } from '@/lib/utils';

function SpotlightCopy({ product, onView }) {
  // Same live price the product cards show, so the spotlight never advertises a stale one.
  const variantId = product.defaultVariantId || product.variantId;
  const availability = useProductAvailability(product, variantId);
  const sale = currentSale(saleChoices(availability.quantities, variantId));
  const priced = sale
    ? { minPrice: sale.price, compareAtPrice: sale.price < sale.regularPrice ? sale.regularPrice : sale.promotionId ? null : product.compareAtPrice }
    : product;
  const discount = discountPercent(priced);
  return (
    <div className="home-spotlight-copy">
      <h3>{product.productName}</h3>
      <p className="home-spotlight-price">
        <strong>{currency(priced.minPrice)}</strong>
        {discount > 0 && <><del>{currency(priced.compareAtPrice)}</del><b>-{discount}%</b></>}
      </p>
      {availability.quantity === 0 && <p className="home-spotlight-stock">Tạm hết hàng ở quy cách này</p>}
      <div className="home-spotlight-actions">
        <Link to={productHref(product)} className="moc-home-primary-link moc-home-primary-link--light"><span>Xem sản phẩm</span><ArrowUpRight size={18} /></Link>
        <button type="button" className="home-hero-link" onClick={() => onView(product)}><Eye size={17} /><span>Xem nhanh</span></button>
      </div>
    </div>
  );
}

export function HomeSpotlight({ home, onView }) {
  const stage = useRef(null);
  usePointerDrift(stage);
  const products = spotlightProducts(home);
  const show = useSlideshow(products.length, 5500);
  if (!products.length) return null;
  const product = products[show.index];
  const notes = [
    product.categoryName && { icon: Layers, label: 'Danh mục', value: product.categoryName },
    product.unit && { icon: Package, label: 'Quy cách', value: product.unit },
    product.organicVerified && { icon: BadgeCheck, label: 'Hồ sơ', value: 'Có chứng nhận hợp lệ' },
  ].filter(Boolean);

  return (
    <section ref={stage} className="home-spotlight" aria-labelledby="home-spotlight-title" {...show.holdProps}>
      <div className="container home-spotlight-layout">
        <div className="home-spotlight-side">
          <h2 id="home-spotlight-title">Tâm điểm hôm nay</h2>
          <SpotlightCopy key={product.id} product={product} onView={onView} />
        </div>

        <div className="home-spotlight-stage">
          <svg className="home-spotlight-ring" viewBox="0 0 400 400" aria-hidden="true">
            <defs><path id="home-spotlight-ring-path" d="M200 200m-184 0a184 184 0 1 1 368 0a184 184 0 1 1-368 0" /></defs>
            <text textLength="1140"><textPath href="#home-spotlight-ring-path">Tươi lành mỗi ngày — Rõ nguồn gốc — Chọn vừa đủ — organicfood.vn — </textPath></text>
          </svg>
          <div className="home-spotlight-tilt">
            {products.map((item, index) => (
              <img key={item.id} className={index === show.index ? 'is-active' : ''} src={safeMediaUrl(item.imageUrl)} alt={index === show.index ? item.productName : ''} aria-hidden={index !== show.index}
                loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/images/vegetables.jpg'; }} />
            ))}
          </div>
          <dl className="home-spotlight-notes" key={product.id}>
            {notes.map(({ icon: Icon, label, value }, index) => (
              <div key={label} style={{ '--i': index }}><dt><Icon size={14} aria-hidden="true" />{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </div>

      {products.length > 1 && (
        <div className="container home-spotlight-controls">
          <div className="home-spotlight-thumbs">
            {products.map((item, index) => (
              <button type="button" key={item.id} aria-label={`Xem ${item.productName}`} aria-current={index === show.index ? 'true' : undefined} onClick={() => show.go(index)}>
                <img src={safeMediaUrl(item.imageUrl)} alt="" loading="lazy" />
                <SlideProgress show={show} active={index === show.index} />
              </button>
            ))}
          </div>
          <SlideArrows show={show} noun="Sản phẩm" />
        </div>
      )}
    </section>
  );
}
