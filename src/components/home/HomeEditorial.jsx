import { ArrowRight, ArrowUpRight, BookOpen, Leaf, MapPin, Phone, Plus, RotateCcw, ShieldCheck, ShoppingBag, Sprout, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/common/Reveal';
import { FOOTER_CONFIG } from '@/constants/footer';

const discoverySteps = [
  { title: 'Chọn điều bạn cần', description: 'Khám phá theo danh mục, đối chiếu giá và chọn quy cách phù hợp với bữa ăn của bạn.', icon: Leaf },
  { title: 'Hiểu điều bạn chọn', description: 'Đọc nơi sản xuất, hồ sơ chứng nhận và thông tin được công bố trên từng sản phẩm.', icon: ShieldCheck },
  { title: 'Theo dõi từng đơn hàng', description: 'Xem lại sản phẩm đã chọn, thông tin nhận hàng và hành trình đơn trong tài khoản.', icon: Sprout },
];

const readingGuides = [
  {
    title: 'Đọc chứng nhận, hiểu rõ hơn.',
    description: 'Tên tiêu chuẩn, tổ chức cấp và thời hạn: những chi tiết nhỏ đáng dành thời gian đối chiếu.',
    category: 'NGUỒN GỐC & MINH BẠCH',
    image: '/images/vegetables.jpg',
    alt: 'Rau củ xanh cho chủ đề tìm hiểu nguồn gốc sản phẩm',
    href: '/ve-cua-hang#chung-nhan',
  },
  {
    title: 'Chăm chút bữa ăn mỗi ngày.',
    description: 'Bắt đầu từ nguyên liệu phù hợp, sự đa dạng và những lựa chọn cân bằng cho chính bạn.',
    category: 'CẢM HỨNG BỮA ĂN',
    image: '/images/nuts.jpg',
    alt: 'Các loại hạt dùng trong bữa ăn đa dạng',
    href: '/diem-noi-bat#dinh-duong',
  },
  {
    title: 'Một thói quen nhỏ, ít rác hơn.',
    description: 'Tìm hiểu về tái sử dụng, phân loại bao bì và cách thực hiện từ những việc gần gũi.',
    category: 'SỐNG GẦN THIÊN NHIÊN',
    image: '/images/tea.jpg',
    alt: 'Trà thảo mộc gợi cảm hứng sống gần thiên nhiên',
    href: '/diem-noi-bat#bao-bi',
  },
];

const supportLinks = [
  { to: '/chinh-sach-giao-hang', label: 'Chính sách giao hàng', icon: Truck },
  { to: '/chinh-sach-doi-tra', label: 'Chính sách đổi trả', icon: RotateCcw },
  { to: '/huong-dan-mua-hang', label: 'Hướng dẫn mua hàng', icon: ShoppingBag },
];

function EditorialLink({ to, children }) {
  return (
    <Link
      to={to}
      className="moc-home-editorial-link inline-flex min-h-12 items-center gap-4 rounded-full border border-[#b8c7ae] bg-white/70 px-6 py-3 text-sm font-semibold text-[#1B4D2E] transition-all duration-300 hover:bg-[#1B4D2E] hover:text-white hover:shadow-md"
    >
      <span>{children}</span>
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

function OriginChips({ origins }) {
  const published = (origins || []).filter((item) => item && (item.name || item.region || item.country)).slice(0, 3);
  if (!published.length) return null;
  return (
    <div className="moc-home-origin-list !mt-7 border-t border-[#d8e0ce] pt-6">
      <p className="!mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#55694a]">
        Trong hồ sơ nguồn gốc của cửa hàng
      </p>
      <ul className="flex flex-col gap-3">
        {published.map((item, index) => (
          <li key={item.id || `${item.name}-${index}`} className="flex items-start gap-3 text-sm leading-6 text-[#24422c]">
            <MapPin size={17} strokeWidth={1.6} className="!mt-1 shrink-0 text-[#1B4D2E]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#1B4D2E]">
                {item.name || [item.region, item.country].filter(Boolean).join(', ')}
              </strong>
              {item.name && (item.region || item.country) && (
                <span className="block text-xs text-[#56695b]">{[item.region, item.country].filter(Boolean).join(', ')}</span>
              )}
              {item.producerName && <span className="block text-xs text-[#56695b]">{item.producerName}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const storyStatement = 'Bữa ăn gần gũi bắt đầu từ những nguyên liệu bạn hiểu rõ. Xem nguồn gốc, đọc hồ sơ chứng nhận và đối chiếu quy cách trước khi lựa chọn.';

function FarmStory({ origins }) {
  const words = storyStatement.split(' ');
  return (
    <section id="cau-chuyen" className="home-story scroll-mt-32" aria-labelledby="moc-home-story-title">
      <div className="home-story-scene">
        <div className="home-story-frame">
          <img src="/images/farm.jpg" alt="Cánh đồng lúc mặt trời lên" loading="lazy" decoding="async" width="1400" height="788" />
          <h2 id="moc-home-story-title">Từ đất lành,<br />đến bữa ăn của bạn.</h2>
        </div>
      </div>
      <div className="container home-story-body">
        <p className="home-story-statement">
          {words.map((word, index) => <span key={index} style={{ '--w': index / words.length }}>{word} </span>)}
        </p>
        <Reveal>
          <OriginChips origins={origins} />
          <div className="!mt-8"><EditorialLink to="/ve-cua-hang">Khám phá câu chuyện & nguồn gốc</EditorialLink></div>
        </Reveal>
      </div>
    </section>
  );
}

function ValuesSection({ highlights }) {
  const published = (highlights || []).filter((item) => item && (item.title || item.description));
  const items = published.length ? published : discoverySteps;
  const icons = [Leaf, ShieldCheck, Sprout];

  return (
    <section id="song-xanh" className="moc-home-values py-16 sm:py-20" aria-labelledby="moc-home-values-title">
      <div className="container">
        <Reveal className="!mb-10 flex flex-col justify-between gap-5 sm:!mb-12 lg:flex-row lg:items-end">
          <div>
            <p className="!mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1B4D2E]">
              CHĂM CHÚT TỪ NHỮNG ĐIỀU NHỎ
            </p>
            <h2 id="moc-home-values-title" className="font-serif text-3xl font-medium leading-snug text-[#1B4D2E] sm:text-[38px]">
              {published.length ? 'Những điều organicfood.vn trân trọng.' : 'Mua sắm bằng sự thấu hiểu.'}
            </h2>
          </div>
          <Link
            to="/diem-noi-bat"
            className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-[#1B4D2E] transition-colors hover:text-[#327a4a]"
          >
            <span>Điểm nổi bật của cửa hàng</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="home-values">
          {items.map((item, index) => {
            const Icon = published.length ? icons[index % icons.length] : item.icon;
            return (
              <Reveal as="article" key={`${item.title}-${index}`} delay={(index % 3) * 90} className={`home-value home-value--${index % 3}`}>
                <Icon className="home-value-art" strokeWidth={0.8} aria-hidden="true" />
                <span className="home-value-icon"><Icon size={28} strokeWidth={1.5} aria-hidden="true" /></span>
                <div>
                  <h3>{item.title}</h3>
                  {item.description && <p>{item.description}</p>}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ReadingSection() {
  return (
    <section className="moc-home-reading bg-[#faf7ef] py-16 sm:py-20" aria-labelledby="moc-home-reading-title">
      <div className="container">
        <Reveal className="!mb-10 flex flex-col justify-between gap-5 sm:!mb-12 lg:flex-row lg:items-end">
          <div>
            <p className="!mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#1B4D2E]">
              <BookOpen size={15} strokeWidth={1.5} aria-hidden="true" /> GÓC CẢM HỨNG
            </p>
            <h2 id="moc-home-reading-title" className="font-serif text-3xl font-medium leading-snug text-[#1B4D2E] sm:text-[38px]">
              Một chút hiểu biết.<br />
              <em className="font-normal text-[#5b7847]">Nhiều lựa chọn tốt hơn.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#5b6a5a]">
            Những chủ đề gần gũi giúp bạn đọc thông tin kỹ hơn và chăm chút thói quen dinh dưỡng mỗi ngày.
          </p>
        </Reveal>

        <div className="home-reading">
          {readingGuides.map((guide, index) => (
            <Reveal as="article" key={guide.href} delay={index * 90} className="home-reading-item">
              <Link to={guide.href} className="home-reading-card">
                <img src={guide.image} alt={guide.alt} loading="lazy" decoding="async" width="600" height="450" />
                <span className="home-reading-tag">{guide.category}</span>
                <div>
                  <h3>{guide.title}</h3>
                  <p>{guide.description}</p>
                  <span className="home-reading-more">Tìm hiểu thêm<ArrowRight size={16} aria-hidden="true" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuestionsSection({ faqs }) {
  const published = (faqs || []).filter((item) => item && item.question && item.answer);
  if (!published.length) return null;

  return (
    <section className="moc-home-questions py-16 sm:py-20" aria-labelledby="moc-home-questions-title">
      <div className="container home-faq-layout">
        <Reveal className="home-faq-intro">
          <p className="moc-home-kicker">CÙNG BẠN TÌM HIỂU</p>
          <h2 id="moc-home-questions-title">Bạn hỏi,<br /><em>organicfood.vn giải đáp.</em></h2>
          <p>Chưa thấy câu trả lời bạn cần? Gọi cho cửa hàng hoặc để lại phản hồi, chúng tôi sẽ hỗ trợ.</p>
          <div className="home-faq-actions">
            <a href={`tel:${FOOTER_CONFIG.phone}`} className="home-faq-call"><Phone size={18} aria-hidden="true" /><span><small>Tổng đài tư vấn</small>{FOOTER_CONFIG.phoneDisplay}</span></a>
            <Link to="/phan-hoi">Gửi phản hồi <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </Reveal>

        <Reveal delay={80} className="home-faq-list">
          {published.map((item, index) => (
            <details key={`${item.question}-${index}`} open={index === 0}>
              <summary><span>{item.question}</span><i aria-hidden="true"><Plus size={19} strokeWidth={2} /></i></summary>
              <p>{item.answer}</p>
            </details>
          ))}
          <nav className="home-faq-links" aria-label="Thông tin hỗ trợ mua hàng">
            {supportLinks.map(({ to, label, icon: Icon }) => <Link key={to} to={to}><Icon size={22} strokeWidth={1.6} aria-hidden="true" /><span>{label}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>)}
          </nav>
        </Reveal>
      </div>
    </section>
  );
}

export function HomeEditorial({ origins = [], highlights = [], faqs = [], children }) {
  return (
    <>
      <FarmStory origins={Array.isArray(origins) ? origins : []} />
      <ValuesSection highlights={Array.isArray(highlights) ? highlights : []} />
      {children}
      <ReadingSection />
      <QuestionsSection faqs={Array.isArray(faqs) ? faqs : []} />
    </>
  );
}
