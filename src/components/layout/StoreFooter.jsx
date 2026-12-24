import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Clock3, Mail, MapPin, Phone, ShieldCheck, Truck } from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { FOOTER_CONFIG } from '@/constants/footer';
import { PaymentBrand } from '@/components/checkout/PaymentBrand';
import '@/styles/store-footer.css';

function FooterLinks({ links }) {
  return <ul className="organic-footer-links">{links.map(item => <li key={item.label}>
    {item.to ? <Link to={item.to}>{item.label}</Link>
      : <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>}
  </li>)}</ul>;
}

export function StoreFooter({ content }) {
  const config = FOOTER_CONFIG;
  const email = content?.contactEmail || config.emails[0];
  return <footer id="lien-he" aria-label="Thông tin cửa hàng và hỗ trợ" className="organic-store-footer">
    <div className="container organic-footer-content">
      <div className="organic-footer-brand-row">
        <div className="organic-footer-intro"><Logo /><p>{config.company.description}</p></div>
        <ul className="organic-footer-facts">
          <li><Clock3 size={20} aria-hidden="true" /><div><span>Mở cửa & tư vấn</span><strong>{config.hours}</strong></div></li>
          <li><Truck size={20} aria-hidden="true" /><div><span>Giao hàng</span><strong>{config.deliveryHours}</strong></div></li>
          <li><Phone size={20} aria-hidden="true" /><div><span>Tổng đài tư vấn</span><a href={`tel:${config.phone}`}>{config.phoneDisplay}</a></div></li>
        </ul>
      </div>
      <section className="organic-footer-stores" aria-labelledby="footer-stores-title"><h3 id="footer-stores-title">Hệ thống cửa hàng</h3>
        <div className="organic-footer-branches">{config.branches.map(branch => <address key={branch.id} className="organic-footer-branch">
          <span className="organic-footer-pin" aria-hidden="true"><MapPin size={18} /></span><strong>{branch.name}</strong>
          <a className="organic-footer-address" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`} target="_blank" rel="noopener noreferrer">{branch.address}<ArrowUpRight size={14} aria-hidden="true" /></a>
          {(branch.phone || branch.extension) && <p>{branch.phone && <a href={`tel:${branch.phone}`}>{branch.phoneDisplay}</a>}{branch.extension && <a href={`tel:${config.phone}`}>{config.phoneDisplay} (phím {branch.extension})</a>}</p>}
        </address>)}</div>
      </section>
      <div className="organic-footer-certificates"><span><ShieldCheck size={15} />Thông tin chứng nhận công bố</span>{config.certificationReferences.map(item => <a key={item.code} href="https://organicfood.vn/" target="_blank" rel="noopener noreferrer">{item.label}: <strong>{item.code}</strong></a>)}</div>
      <div className="organic-footer-columns">
        <nav aria-label="Chính sách và hỗ trợ khách hàng"><h3>Chính sách & hỗ trợ</h3><FooterLinks links={config.policyLinks} /></nav>
        <nav aria-label="Về Organicfood.vn"><h3>Về Organicfood.vn</h3><FooterLinks links={config.aboutLinks} /></nav>
        <section className="organic-footer-contact" aria-labelledby="footer-contact-title"><h3 id="footer-contact-title">Kết nối với chúng tôi</h3>
          {email && <a className="organic-footer-email" href={`mailto:${email}`}><Mail size={15} />{email}</a>}
          <div className="organic-footer-feedback"><span>Phản hồi chất lượng & dịch vụ</span><a href={`tel:${config.feedbackPhone}`}>{config.feedbackPhoneDisplay} · Ms Huế</a></div>
        </section>
        <section aria-labelledby="footer-payment-title"><h3 id="footer-payment-title">Phương thức thanh toán</h3>
          <div className="organic-footer-payments">{config.paymentMethods.map(method => <Link key={method.id} to="/phuong-thuc-thanh-toan" title={method.label} aria-label={method.description}><PaymentBrand gateway={method.gateway} className="!h-9 !w-14 !rounded-md !border-0 !bg-transparent !p-1" /><span className="sr-only">{method.label}</span></Link>)}</div>
        </section>
      </div>
      <p className="organic-footer-wordmark" aria-hidden="true">organicfood.vn</p>
      <div className="organic-footer-bottom"><p>© {new Date().getFullYear()} organicfood.vn · {config.company.name}.<br /><span>Mã số doanh nghiệp: {config.company.taxCode}. <a href="http://online.gov.vn/Home/WebDetails/48245" target="_blank" rel="noopener noreferrer">Thông tin Organicfood.vn tại Bộ Công Thương</a>.</span></p><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Về đầu trang<ArrowUp size={15} /></button></div>
    </div>
  </footer>;
}
