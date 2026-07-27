import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">

          <h1 className="hero-title">
            Thực Phẩm Sạch Và Tươi <br />
          </h1>

          <p className="hero-subtitle">
            Rau củ sạch - Hải sản tươi sống
          </p>

          <div className="hero-actions">
            <Link href="/san-pham" className="btn-black btn-large">
              <span>Mua ngay</span>
            </Link>
            <Link href="/gioi-thieu" className="btn-outline btn-large">
              <span>Tìm hiểu thêm</span>
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">5.000</span>
              <span className="stat-label">Khách hàng tin dùng</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Sạch và tươi</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-number">2 Giờ</span>
              <span className="stat-label">Giao hàng nhanh</span>
            </div>
          </div>
        </div>

        {/* Hero Visual Card / Image showcase */}
        <div className="hero-visual">
          <div className="visual-card visual-card-1">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80"
              alt="Rau củ sạch tươi"
              className="hero-img"
            />
            <div className="img-overlay">
              <span className="img-badge">Rau xanh sạch</span>
            </div>
          </div>

          <div className="visual-card visual-card-2">
            <img
              src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
              alt="Hải sản tươi sống"
              className="hero-img"
            />
            <div className="img-overlay">
              <span className="img-badge">Hải sản tươi sống</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
