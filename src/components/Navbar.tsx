import React from 'react';
import Link from 'next/link';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <Link href="/">Trang chủ</Link>
      <Link href="/gioi-thieu">Giới thiệu</Link>
      <Link href="/san-pham">Sản phẩm</Link>
      <Link href="/tin-tuc">Tin tức</Link>
      <Link href="/lien-he">Liên hệ</Link>
      <Link href="/gio-hang">Giỏ hàng</Link>
    </nav>
  );
};

export default Navbar;
