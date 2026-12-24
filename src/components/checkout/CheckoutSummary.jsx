import { PromotionSavings } from './PromotionSavings';
import { ArrowRight, LockKeyhole } from 'lucide-react';
import { currency } from '@/lib/utils';
import { purchaseButton, purchasePanel } from './PurchaseFrame';

export function CheckoutSummary({ items, quote, busy, disabled, children, checking, promotionCode, points }) {
  const quantity = items.reduce((sum, row) => sum + row.quantity, 0);
  const subtotal = quote?.subtotal ?? items.reduce((sum, row) => sum + row.minPrice * row.quantity, 0);
  const total = quote?.totalAmount ?? subtotal;
  const action = <button type="submit" form="checkout-form" disabled={disabled || busy || checking} className={purchaseButton}>{busy ? 'Đang xác nhận…' : checking ? 'Đang tính tổng…' : 'THANH TOÁN'}<ArrowRight size={18} /></button>;
  return <><div className="min-w-0 space-y-4 lg:sticky lg:top-28"><aside className={`${purchasePanel} purchase-summary`} aria-label="Thông tin đơn hàng"><h2>Thông tin đơn hàng</h2>
    <dl className="purchase-lines"><div className="flex justify-between gap-3"><dt className="text-stone-500">Số lượng sản phẩm</dt><dd>{quantity}</dd></div><div className="flex justify-between gap-3"><dt className="text-stone-500">Tổng tiền hàng</dt><dd className="font-semibold">{currency(subtotal)}</dd></div><PromotionSavings quote={quote} />{(points > 0 || quote?.pointsUsed > 0) && <div className="flex justify-between gap-3"><dt className="text-stone-500">Đổi điểm thưởng ({quote?.pointsUsed ?? points})</dt><dd className="text-primary">{quote ? currency(-Math.abs(Number(quote.pointsDiscount || 0))) : '—'}</dd></div>}<div className="flex justify-between gap-3"><dt className="text-stone-500">Phí nhận hàng</dt><dd>{quote ? currency(quote.shippingFee) : '—'}</dd></div></dl>
    <div className="purchase-total" aria-live="polite"><div><span>Tổng tiền</span><strong key={total}>{currency(total)}</strong></div><p>{quote?.vatIncluded ? 'Đã gồm VAT và được làm tròn' : quote ? 'Giá được cửa hàng xác nhận' : 'Tạm tính, chờ đủ thông tin'}</p>{quote && <div className="purchase-saved"><span>Bạn đã tiết kiệm được</span><strong>{currency(quote.promotionDiscount + quote.pointsDiscount)}</strong></div>}</div>
  </aside><section className={`${purchasePanel} purchase-summary`} aria-label="Phương thức thanh toán"><h2>Chọn phương thức thanh toán</h2>{children}<div className="!mt-4 hidden lg:block">{action}</div><p className="purchase-note"><LockKeyhole size={16} />Đơn trực tuyến cần hoàn tất tại cổng thanh toán. Trạng thái tự cập nhật sau khi hệ thống xác minh.</p></section></div>
    <div className="purchase-bar lg:hidden"><div className="!mx-auto flex max-w-2xl items-center gap-3"><div className="min-w-0 flex-1"><span className="text-xs text-stone-600">{quote ? 'Tổng thanh toán' : 'Tạm tính'}</span><strong className="block text-lg text-primary">{currency(total)}</strong></div><div>{action}</div></div></div></>;
}
