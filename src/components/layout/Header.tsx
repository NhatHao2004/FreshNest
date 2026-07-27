import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Heart, ShoppingBag } from 'lucide-react';

const Header: React.FC = () => {
  const router = useRouter();

  const navLinks = [
    { name: 'Trang chủ', path: '/' },
    { name: 'Sản phẩm', path: '/san-pham' },
    { name: 'Tin tức', path: '/tin-tuc' },
    { name: 'Liên hệ', path: '/lien-he' },
  ];

  return (
    <header className="site-header">
      <div className="container header-container">
        {/* Logo */}
        <Link href="/" className="logo-brand">
          Fresh<span className="logo-accent">Nest</span>
        </Link>

        {/* Navigation Links */}
        <nav className="nav-menu">
          {navLinks.map((link) => {
            const isActive = router.pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Icons & Auth */}
        <div className="header-actions">
          <button className="icon-btn" title="Danh sách yêu thích" aria-label="Wishlist">
            <Heart size={18} />
            <span className="badge">0</span>
          </button>

          <Link href="/gio-hang" className="icon-btn" title="Giỏ hàng" aria-label="Cart">
            <ShoppingBag size={18} />
            <span className="badge">0</span>
          </Link>

          <Link href="/dang-nhap" className="login-btn">
            <span>Đăng nhập</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
