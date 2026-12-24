import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Minus, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useShop } from '@/contexts/ShopContext';
import { canPurchase, cartItemKey, parseCartQuantity, quantityLimit } from '@/lib/cart';
import { productHref } from '@/lib/productDetail';
import { currency } from '@/lib/utils';
import { SaleExpiry } from '@/components/products/SaleOptionPicker';

export function CartItem({ item }) {
  const { setItemSelected, updateQuantity, setQuantity, removeFromCart, cartBusy } = useShop();
  const key = cartItemKey(item), available = canPurchase(item), limit = quantityLimit(item);
  const [draft, setDraft] = useState(String(item.quantity)), [error, setError] = useState('');
  useEffect(() => { setDraft(String(item.quantity)); setError(''); }, [item.quantity]);
  const invalid = (message) => { setError(message); toast.error(message, { position: 'top-left', id: 'cart-quantity' }); };
  async function commit() {
    try {
      const quantity = parseCartQuantity(draft, limit); setError('');
      if (quantity !== item.quantity) { const ok = await setQuantity(key, quantity); if (ok === false) { setDraft(String(item.quantity)); return; } }
      setDraft(String(quantity));
    } catch (e) { invalid(e.message); setDraft(String(item.quantity)); }
  }
  const actionClass = 'cart-step';
  return <li className={`cart-item${item.selected !== false && available ? ' is-selected' : ''}${available ? '' : ' is-unavailable'}`}>
    <input type="checkbox" checked={item.selected !== false && available} disabled={!available || cartBusy} onChange={(e) => setItemSelected(key, e.target.checked)} aria-label={`Chọn ${item.productName}, ${item.unit || ''}`} className="cart-check" />
    <div className="cart-item-main">
      <Link to={productHref(item)} className="cart-photo"><img src={item.imageUrl || '/images/vegetables.jpg'} alt={item.productName} loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/vegetables.jpg'; }} /></Link>
      <div className="min-w-0"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><h2 className="cart-name"><Link to={productHref(item)}>{item.productName}</Link></h2><p className="cart-unit">{item.unit || 'Tiêu chuẩn'}</p></div><button type="button" disabled={cartBusy} className="cart-remove" onClick={() => removeFromCart(key)} aria-label={`Xóa ${item.productName} khỏi giỏ`}><Trash2 size={17} /></button></div>
        <SaleExpiry date={item.expiryDate} />{item.organicVerified && <span className="cart-verified"><Leaf size={13} /> Có chứng nhận hợp lệ</span>}
        <p className={`cart-stock${item.availableQuantity === 0 ? ' is-out' : ''}`}>{Number.isInteger(item.availableQuantity) ? item.availableQuantity === 0 ? 'Hiện hết hàng' : `Có thể đặt: ${item.availableQuantity.toLocaleString('vi-VN', { signDisplay: 'negative' })} ${item.unit || 'gói/hộp'}` : 'Số lượng có thể đặt sẽ được kiểm tra khi thanh toán.'}</p>
        <div className="cart-item-foot"><div className="cart-price"><strong>{currency(item.minPrice * item.quantity)}</strong>{item.quantity > 1 && <p>{currency(item.minPrice)} × {item.quantity}</p>}</div>
          <div className="cart-stepper" role="group" aria-label={`Số lượng ${item.productName}`}><button type="button" className={actionClass} disabled={cartBusy || item.quantity <= 1 || limit === 0} onClick={() => updateQuantity(key, -1)} aria-label={`Giảm số lượng ${item.productName}`}><Minus size={13} /></button><input type="text" inputMode="numeric" pattern="[0-9]*" maxLength={5} value={draft} disabled={cartBusy || limit === 0} aria-label={`Nhập số lượng ${item.productName}`} aria-invalid={!!error} aria-describedby={error ? `quantity-${item.variantId || item.id}` : undefined} className={error ? 'is-invalid' : ''} onChange={(e) => { setDraft(e.target.value); setError(''); if (e.target.value && (!/^\d+$/.test(e.target.value) || Number(e.target.value) < 1)) invalid('Số lượng phải là số nguyên lớn hơn 0.'); }} onBlur={commit} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); } }} /><button type="button" className={actionClass} disabled={cartBusy || item.quantity >= limit} onClick={() => updateQuantity(key, 1)} aria-label={`Tăng số lượng ${item.productName}`}><Plus size={13} /></button></div>
        </div>
        {error && <p id={`quantity-${item.variantId || item.id}`} role="alert" className="cart-error">{error}</p>}
        {!available && <p className="cart-stock is-out">{item.unavailableMessage || 'Sản phẩm hiện chưa thể thanh toán. Vui lòng kiểm tra lại số lượng.'}</p>}
      </div>
    </div>
  </li>;
}
