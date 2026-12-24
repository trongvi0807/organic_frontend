import { saleKey } from '@/lib/saleOptions';
import { SaleExpiry } from '@/components/products/SaleOptionPicker';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { currency } from '@/lib/utils';
import { purchasePanel } from './PurchaseFrame';
export function CheckoutProducts({ items, quote }) {
  return <section className={purchasePanel} aria-label="Danh sách sản phẩm"><div className="purchase-section-head"><span className="purchase-section-icon"><ShoppingBag size={21} /></span><div><h2>Danh sách sản phẩm</h2><p>{items.length} món trong đơn này</p></div><Link to="/gio-hang" className="purchase-edit">Chỉnh sửa</Link></div><ul className="checkout-items">{items.map((row) => { const price = quote?.items?.find((line) => saleKey(line) === saleKey(row))?.unitPrice ?? row.minPrice; return <li key={saleKey(row)} className="checkout-item"><span className="checkout-photo"><img src={row.imageUrl || '/images/vegetables.jpg'} alt={row.productName} /><b aria-hidden="true">{row.quantity}</b></span><div className="min-w-0"><h3>{row.productName}</h3><p>{row.unit} · <span>Số lượng: {row.quantity}</span></p><SaleExpiry date={row.expiryDate} /></div><div className="checkout-price"><strong>{currency(price * row.quantity)}</strong>{row.quantity > 1 && <p>{currency(price)} / sản phẩm</p>}</div></li>; })}</ul></section>;
}
