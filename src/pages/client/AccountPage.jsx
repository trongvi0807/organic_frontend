import { Link, useLocation } from 'react-router-dom';
import { UserRound, LogOut, ArrowUpRight, CircleAlert } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { hasRole, dashboardPath } from '@/lib/permissions';
import { DEMO_MODE } from '@/services/api';
import { ProfilePanel } from '@/components/customers/ProfilePanel';
import { CustomerAccountNav } from '@/components/account/CustomerAccountNav';
import { ChangePasswordCard } from '@/components/auth/ChangePasswordCard';
import { PushNotificationSettings } from '@/components/customers/PushNotificationSettings';
import { GoogleAccountLink } from '@/components/auth/GoogleAccountLink';
import { loginReturnPath } from '@/lib/loginReturn';
import '@/styles/customer-account.css';

export default function AccountPage() {
  const { user, isStaff } = useAuth();
  const { state } = useLocation();
  const profileReturnTo = state?.profileReturnTo ? loginReturnPath(user, state.profileReturnTo) : null;
  const customer = hasRole(user, 'CUSTOMER'), selfProfile = customer && !DEMO_MODE;
  return <div className="container account-page account-space">
    {customer && <CustomerAccountNav />}
    <header className="account-greeting"><div><h1>Xin chào, {user.fullName || user.username}.</h1><p>Cập nhật thông tin cá nhân và địa chỉ nhận hàng của bạn.</p></div>
      <div className="account-greeting-actions"><Link to={isStaff ? dashboardPath(user) : '/san-pham'} className="account-shop">{isStaff ? 'Không gian quản lý' : 'Khám phá sản phẩm'} <ArrowUpRight size={17} /></Link><Link className="account-logout" to="/dang-xuat"><LogOut size={17} />Đăng xuất</Link></div>
    </header>
    {user.profileCompletionRequired && <p role="status" className="account-notice"><CircleAlert size={20} aria-hidden="true" />Bổ sung họ tên và số điện thoại trong hồ sơ trước khi đặt hàng.</p>}
    {profileReturnTo && profileReturnTo !== '/tai-khoan' && !user.profileCompletionRequired && <Link className="account-resume" to={profileReturnTo}>Tiếp tục thao tác trước đó <ArrowUpRight size={17} /></Link>}
    {selfProfile ? <ProfilePanel self /> : <section className="account-card account-basic"><span className="auth-leaf"><UserRound size={27} /></span><div className="account-details"><div><span>Tên đăng nhập</span><strong>{user.username}</strong></div><div><span>Email</span><strong>{user.email || 'Chưa cung cấp'}</strong></div><div><span>Vai trò</span><strong>{user.roles?.join(', ')}</strong></div></div>{DEMO_MODE && <p className="form-note">Chức năng cập nhật hồ sơ hiện chưa sẵn sàng. Vui lòng thử lại sau.</p>}</section>}
    <h2 className="account-group-title">Bảo mật & thông báo</h2>
    <div className="account-settings">{customer && <ChangePasswordCard />}<GoogleAccountLink />{customer && <PushNotificationSettings />}</div>
  </div>;
}
