import { Link } from 'react-router-dom';
import { ArrowLeft, Check, ChevronRight, ShieldCheck, ShoppingBag, WalletCards } from 'lucide-react';
import '@/styles/purchase.css';
import { ShoppingReturnLink } from '@/components/cart/ShoppingReturnLink';

export const purchasePanel = 'purchase-panel';
export const purchaseButton = 'purchase-button';
const steps = [['Giỏ hàng', ShoppingBag], ['Thông tin & thanh toán', WalletCards], ['Hoàn tất', Check]];
export function PurchaseFrame({ step = 1, title, description, children }) {
  const ReturnLink=step===1?ShoppingReturnLink:Link;
  return <div className="purchase-page">
    <header className="purchase-hero"><div className="purchase-wrap">
      <div className="purchase-hero-top">
        <nav aria-label="Đường dẫn"><Link to="/">Trang chủ</Link><ChevronRight size={13} /><Link to="/gio-hang" aria-current={step === 1 ? 'page' : undefined}>Giỏ hàng</Link>{step > 1 && <><ChevronRight size={13} /><span aria-current="page">{step === 3 ? 'Đặt hàng thành công' : 'Thanh toán'}</span></>}</nav>
        <ReturnLink to={step === 2 ? '/gio-hang' : '/san-pham'} className="purchase-return"><ArrowLeft size={16} />{step === 2 ? 'Quay lại giỏ hàng' : 'Tiếp tục mua sắm'}</ReturnLink>
      </div>
      <div className="purchase-hero-main">
        <div><h1>{title}</h1>{description && <p>{description}</p>}</div>
        <ol className="purchase-steps" aria-label="Các bước mua hàng">{steps.map(([label, Icon], i) => <li key={label} aria-current={step === i + 1 ? 'step' : undefined} className={step > i + 1 ? 'is-done' : step === i + 1 ? 'is-current' : ''}><span>{step > i + 1 ? <Check size={18} strokeWidth={2.5} /> : <Icon size={18} />}</span><b>{label}</b></li>)}</ol>
      </div>
    </div></header>
    <div className="purchase-wrap purchase-body">
    {children}
    <p className="purchase-assurance"><ShieldCheck size={18} /> Thông tin được bảo vệ · Giá được kiểm tra trước khi xác nhận đơn</p>
  </div></div>;
}
export function CheckoutSection({ number, title, icon: Icon, children, description }) {
  return <section className={purchasePanel}><div className="purchase-section-head"><span className="purchase-section-icon"><Icon size={21} /></span><div><h2><span className="sr-only">Bước {number}: </span>{title}</h2>{description && <p>{description}</p>}</div><span className="purchase-section-number" aria-hidden="true">{number}</span></div><div className="purchase-section-body">{children}</div></section>;
}
