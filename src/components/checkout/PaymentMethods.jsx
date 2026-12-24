import { paymentNames } from '@/lib/checkout';
import { PaymentBrand } from './PaymentBrand';

function paymentDescription(key, fulfillment) {
  if (key === 'cod') return fulfillment === 'pickup' ? 'Thanh toán khi đến nhận hàng theo lịch đã xác nhận' : 'Thanh toán khi nhận được hàng';
  if (key === 'payos') return 'Quét VietQR trên payOS · Tự cập nhật khi nhận đủ tiền';
  if (key === 'vnpay') return 'Thanh toán qua ngân hàng / ví trên VNPay';
  return 'Xác nhận giao dịch tại cổng thanh toán bảo mật';
}

export function PaymentMethods({ methods, value, onChange, disabled, fulfillment }) {
  return <fieldset disabled={disabled} aria-label="Chọn phương thức thanh toán">
    <div className="pay-options">{Object.entries(paymentNames).map(([key, label]) => <label key={key} className={`pay-option${value === key ? ' is-chosen' : ''}${methods[key] ? '' : ' is-off'}`}>
      <PaymentBrand gateway={key} className="!h-12 !w-16 !rounded-xl" />
      <span><strong>{key === 'cod' && fulfillment === 'pickup' ? 'Thanh toán tại cửa hàng' : label}</strong><small>{!methods[key] ? 'Hiện chưa khả dụng' : paymentDescription(key, fulfillment)}</small></span>
      <input type="radio" name="payment-method" required value={key} checked={value === key} disabled={!methods[key]} onChange={() => onChange(key)} />
    </label>)}</div>
  </fieldset>;
}
