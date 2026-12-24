import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Leaf } from 'lucide-react';
import { SlideArrows, SlideProgress } from '@/components/home/SlideControls';
import { usePointerDrift } from '@/hooks/usePointerDrift';
import { useSlideshow } from '@/hooks/useSlideshow';
import { internalHref } from '@/lib/apiData';
import { heroSlides } from '@/lib/homeShowcase';

function localFallback(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = '/images/vegetables.jpg';
}

function RisingWords({ text }) {
  return text.trim().split(/\s+/).map((word, index) => (
    <span key={index}><span className="rising-word"><span style={{ '--i': index }}>{word}</span></span>{' '}</span>
  ));
}

export function HomeHero({ content }) {
  const stage = useRef(null);
  usePointerDrift(stage);
  const slides = heroSlides(content);
  const show = useSlideshow(slides.length, 6500);
  const current = slides[show.index];

  return (
    <section ref={stage} className="home-hero" aria-label="Khám phá cửa hàng" aria-roledescription="trình chiếu" {...show.holdProps}>
      {slides.map((slide, index) => (
        <div key={index} className={`home-hero-slide${index === show.index ? ' is-active' : ''}`} aria-hidden={index !== show.index}>
          <img className="home-hero-backdrop" src={slide.imageUrl} alt="" onError={localFallback} />
          <div className="home-hero-photo">
            <img src={slide.imageUrl} alt={slide.imageAlt || ''} fetchPriority={index === 0 ? 'high' : 'low'} onError={localFallback} />
          </div>
        </div>
      ))}
      <div className="home-hero-shade" aria-hidden="true" />

      <div className="container home-hero-layout">
        <div className="home-hero-copy" key={show.index} aria-live={show.running ? 'off' : 'polite'}>
          <span className="home-hero-tag"><Leaf size={14} />{content.siteName || 'organicfood.vn'}</span>
          <h1><RisingWords text={current.title} /></h1>
          {current.subtitle && <p>{current.subtitle}</p>}
          <div className="home-hero-actions">
            <Link to={internalHref(current.buttonHref)} className="moc-home-primary-link moc-home-primary-link--light">
              <span>{current.buttonLabel || 'Khám phá sản phẩm'}</span><ArrowUpRight size={18} />
            </Link>
            <Link to="/ve-cua-hang" className="home-hero-link"><span>Câu chuyện cửa hàng</span><ArrowRight size={17} /></Link>
          </div>
        </div>

        {slides.length > 1 && (
          <div className="home-hero-controls">
            <div className="home-hero-tabs">
              {slides.map((slide, index) => (
                <button type="button" key={index} aria-label={`Xem banner ${index + 1}: ${slide.title}`} aria-current={index === show.index ? 'true' : undefined} onClick={() => show.go(index)}>
                  <SlideProgress show={show} active={index === show.index} />
                  <span className="home-hero-tab-label">{slide.title}</span>
                </button>
              ))}
            </div>
            <SlideArrows show={show} noun="Banner" />
          </div>
        )}
      </div>
    </section>
  );
}
