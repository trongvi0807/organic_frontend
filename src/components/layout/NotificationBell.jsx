import { useEffect, useId, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, BellOff, Check, ChevronRight, Copy, Inbox, Leaf, LogIn, Package, Ticket, X, MessageCircle, RotateCcw } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useNotifications } from '@/contexts/NotificationContext';
import { hasRole, can } from '@/lib/permissions';
import { PushNotificationSettings } from '@/components/customers/PushNotificationSettings';
import { orderDateTime } from '@/lib/customerOrders';
import '@/styles/notification-panel.css';

const sources = { order: ['Đơn hàng', Package], product: ['Sản phẩm mới', Leaf], promotion: ['Ưu đãi', Ticket], stock: ['Cảnh báo kho', Bell], feedback: ['Phản hồi', MessageCircle], return: ['Đổi trả', RotateCcw] };
export function NotificationBell({ storefront = false }) {
  const { user } = useAuth(), inbox = useNotifications(), navigate = useNavigate();
  const [open, setOpen] = useState(false), [tab, setTab] = useState('all'), [error, setError] = useState(''), [busy, setBusy] = useState(false), [copied, setCopied] = useState('');
  const root = useRef(null), button = useRef(null), currentOwner = useRef(user?.username || 'guest'), titleId = useId();
  currentOwner.current = user?.username || 'guest';
  useEffect(() => {
    if (!open) return;
    const outside = (event) => { if (!root.current?.contains(event.target)) setOpen(false); };
    const escape = (event) => { if (event.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    document.addEventListener('pointerdown', outside); document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open]);
  useEffect(() => { setOpen(false); setTab('all'); setCopied(''); setError(''); }, [user?.username]);
  async function view(item) {
    if (busy) return; setBusy(true); setError(''); const owner = currentOwner.current;
    try { await inbox.markRead(item); if (currentOwner.current !== owner) return; setOpen(false); navigate(item.target); }
    catch { if (currentOwner.current === owner) setError('Chưa đánh dấu được thông báo. Vui lòng thử lại.'); }
    finally { setBusy(false); }
  }
  async function copy(code) {
    try { await navigator.clipboard.writeText(code); setCopied(code); setError(''); }
    catch { setError('Chưa sao chép được mã. Bạn có thể chọn và sao chép mã hiển thị trong thông báo.'); }
  }
  const items = inbox.items.filter((item) => tab === 'all' || item.source === tab);
  const staff = can(user, 'order.read');
  const categoryUnread = source => inbox.unreadByCategory?.[source] ?? inbox.items.filter(item => item.source === source && !item.read).length;
  const visibleSources = Object.entries(sources).filter(([source]) =>
    (staff && ['order', 'feedback', 'return'].includes(source)) ||
    (storefront && source !== 'stock') || inbox.items.some(item => item.source === source));
  return <div ref={root} className="relative"><button ref={button} type="button" className="icon-button relative" aria-label={inbox.unread ? `Thông báo, ${inbox.unread} tin chưa đọc` : 'Thông báo'} aria-haspopup="dialog" aria-expanded={open} onClick={() => { setOpen((value) => !value); setError(''); if (!open) inbox.reloadInbox({ background: true }); }}><Bell size={21} />{inbox.unread > 0 && <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full border border-white bg-red-500 px-1 text-[9px] font-semibold text-white motion-safe:animate-pulse" aria-hidden="true">{inbox.unread > 99 ? '99+' : inbox.unread}</span>}</button>
    {open && <section role="dialog" aria-labelledby={titleId} className="notice-panel">
      <header className="notice-head">
        <span className="notice-head-icon" aria-hidden="true"><Bell size={20} /></span>
        <div><h2 id={titleId}>Thông báo của bạn</h2><p>{inbox.unread ? `${inbox.unread} thông báo chưa đọc` : 'Bạn đã xem hết thông báo'}</p></div>
        <button type="button" className="notice-close" aria-label="Đóng thông báo" onClick={() => setOpen(false)}><X size={17} /></button>
      </header>
      <div className="notice-tabs" role="group" aria-label="Loại thông báo">{[['all', ['Tất cả', Inbox]], ...visibleSources].map(([key, [label, Icon]]) => {
        const count = key === 'all' ? 0 : categoryUnread(key);
        return <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}><Icon size={14} aria-hidden="true" />{label}{count > 0 && <span>{count > 99 ? '99+' : count}</span>}</button>;
      })}</div>
      <div className="notice-scroll">
        <div aria-live="polite">
          {inbox.inboxLoading && <p className="notice-message">Đang tải thông báo…</p>}
          {(error || inbox.inboxError) && <p role="status" className="notice-message notice-message--warning">{error || 'Một nguồn thông báo chưa cập nhật được. Vui lòng thử lại.'}</p>}
          {!inbox.inboxLoading && !items.length && <div className="notice-empty"><span aria-hidden="true"><BellOff size={26} strokeWidth={1.5} /></span><strong>Chưa có thông báo trong mục này.</strong><p>Khi có tin mới, bạn sẽ thấy ngay tại đây.</p></div>}
        </div>
        <ul className="notice-list" key={tab}>{items.map((item, index) => {
          const [label, Icon] = sources[item.source] || ['Cập nhật', Bell];
          // Product notices share one generic title, so lead with the product itself.
          const product = item.source === 'product' && item.message;
          return <li key={item.key} className={item.read ? '' : 'is-unread'} style={{ '--i': Math.min(index, 8) }}>
            <button type="button" className="notice-item" disabled={busy} onClick={() => view(item)}>
              <span className={`notice-icon notice-icon--${item.source}`} aria-hidden="true"><Icon size={18} /></span>
              <span className="notice-copy">
                <span className="notice-label">{label}{!item.read && <i aria-label="Chưa đọc" />}</span>
                <strong>{product ? item.message : item.title}</strong>
                <span className="notice-text">{product ? item.title : item.message}</span>
                {item.createdAt && <time>{orderDateTime(item.createdAt)}</time>}
              </span>
              <ChevronRight size={16} className="notice-arrow" aria-hidden="true" />
            </button>
            {item.promotionCode && <button type="button" className="notice-code" onClick={() => copy(item.promotionCode)}>{copied === item.promotionCode ? <Check size={13} /> : <Copy size={13} />}{copied === item.promotionCode ? 'Đã sao chép' : `Sao chép ${item.promotionCode}`}</button>}
          </li>;
        })}</ul>
        {hasRole(user, 'CUSTOMER') && <div className="notice-push"><PushNotificationSettings compact /></div>}
      </div>
      <footer className="notice-foot">
        {!user && <><p>Đăng nhập để xem mã giảm giá và theo dõi thông báo đơn hàng riêng của bạn.</p><Link className="notice-cta" to="/dang-nhap" onClick={() => setOpen(false)}><LogIn size={16} />Đăng nhập</Link></>}
        {hasRole(user, 'CUSTOMER') && <Link to="/don-hang" className="notice-cta" onClick={() => setOpen(false)}><Package size={16} />Xem đơn hàng của tôi</Link>}
        {hasRole(user, 'ADMIN', 'WAREHOUSE_STAFF') && <Link className="notice-cta" to="/admin/notifications" onClick={() => setOpen(false)}>Mở hộp thư cảnh báo kho</Link>}
        {user && <p>Thông báo được lưu theo tài khoản và tự cập nhật khi bạn đang mở website.</p>}
      </footer>
    </section>}
  </div>;
}
