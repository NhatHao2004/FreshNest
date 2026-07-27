import React from 'react';
import Link from 'next/link';
import { MapPin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="footer-main container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <h3 className="logo-brand">Fresh<span>Nest</span></h3>
            <p className="brand-desc">
              Cung cấp rau củ quả sạch và hải sản tươi sống, được tuyển chọn từ những nguồn cung uy tín, mang đến bữa ăn an toàn, dinh dưỡng và chất lượng mỗi ngày.
            </p>
          </div>

          {/* Right Group: Quick Links + Contact */}
          <div className="footer-right">
            {/* Quick Links */}
            <div className="footer-col">
              <h4 className="col-title">Liên kết nhanh</h4>
              <ul>
                <li><Link href="/">Trang chủ</Link></li>
                <li><Link href="/san-pham">Sản phẩm</Link></li>
                <li><Link href="/tin-tuc">Tin tức</Link></li>
                <li><Link href="/lien-he">Liên hệ</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-col">
              <h4 className="col-title">Thông tin liên hệ</h4>
              <ul className="contact-list">
                <li>
                  <span>Địa chỉ: Ấp 1, Xã Phong Thạnh, Tỉnh Vĩnh Long</span>
                </li>
                <li>
                  <span>Email: nhathao21112004@gmail.com</span>
                </li>
                <li>
                  <span>Hotline: 0337048780</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>FreshNest</p>
          <div className="bottom-links">
            <Link href="#">Chính sách bảo mật</Link>
            <Link href="#">Điều khoản sử dụng</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .site-footer {
          background-color: #FFFFFF;
          border-top: 1px solid var(--border-color);
          margin-top: 5rem;
        }

        .footer-benefits {
          border-bottom: 1px solid var(--border-color);
          padding: 2.5rem 0;
          background-color: #FAFAFA;
        }

        .benefit-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--text-main);
        }

        .benefit-item h4 {
          font-size: 0.95rem;
          font-weight: 600;
        }

        .benefit-item p {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .footer-main {
          padding-top: 4rem;
          padding-bottom: 2rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 3rem;
          align-items: start;
        }

        .footer-right {
          display: flex;
          gap: 2.5rem;
          align-items: flex-start;
        }

        .logo-brand {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 1rem;
        }

        .logo-brand span {
          color: #10B981;
        }

        .brand-desc {
          color: var(--text-muted);
          font-size: 0.9rem;
          line-height: 1.6;
          text-align: justify;
        }

        .col-title {
          font-size: 0.95rem;
          font-weight: 700;
          margin-bottom: 1.25rem;
          letter-spacing: -0.01em;
        }

        .footer-col ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-col a {
          color: var(--text-muted);
          font-size: 0.9rem;
          transition: var(--transition);
        }

        .footer-col a:hover {
          color: var(--text-main);
        }

        .contact-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .social-links {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .social-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border: 1px solid var(--border-color);
          border-radius: 6px;
          color: var(--text-main) !important;
          font-size: 0.85rem;
          font-weight: 500;
          transition: var(--transition);
          width: fit-content;
        }

        .social-btn:hover {
          background-color: var(--hover-bg);
        }

        .footer-bottom {
          margin-top: 3.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-color);
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .bottom-links {
          display: flex;
          gap: 1.5rem;
        }

        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
