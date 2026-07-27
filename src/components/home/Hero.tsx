import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const heroSlides = [
  {
    src: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    title: 'Rau xanh sạch',
  },
  {
    src: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
    title: 'Củ quả mọng nước',
  },
  {
    src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    title: 'Hải sản tươi ngon',
  },
];

const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Thực Phẩm Sạch Và Tươi</h1>

          <p className="hero-subtitle">Rau củ sạch - Hải sản tươi sống</p>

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

        {/* Hero Visual Card / Single Image Slider */}
        <div className="hero-visual">
          <div className="visual-card single-visual-card">
            {heroSlides.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.title}
                className={`hero-img ${idx === index ? 'active' : ''}`}
              />
            ))}
            <div className="img-overlay">
              <span className="img-badge">{heroSlides[index].title}</span>
              <div className="slide-dots">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    className={`slide-dot ${idx === index ? 'active' : ''}`}
                    onClick={() => setIndex(idx)}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .single-visual-card {
          width: 100%;
          max-width: 500px;
          margin: 0 auto;
        }

        .hero-img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transition: opacity 0.8s ease-in-out, transform 4s linear;
          transform: scale(1);
        }

        .hero-img.active {
          opacity: 1;
          transform: scale(1.05);
        }

        .img-overlay {
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .slide-dots {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .slide-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
          border: none;
          padding: 0;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .slide-dot.active {
          width: 16px;
          border-radius: 4px;
          background: #ffffff;
        }
      `}</style>
    </section>
  );
};

export default Hero;
