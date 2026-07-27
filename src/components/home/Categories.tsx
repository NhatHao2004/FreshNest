import React from 'react';
import Link from 'next/link';
import { FaLeaf, FaCarrot, FaAppleWhole, FaFish } from 'react-icons/fa6';
import { GiMushroom, GiShrimp, GiCrab, GiSquid } from 'react-icons/gi';

interface CategoryItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  iconColor: string;
}

const categories: CategoryItem[] = [
  // 8 màu riêng biệt cho 8 icon
  { id: 'Rau xanh', name: 'Rau xanh', icon: <FaLeaf />, iconColor: '#16A34A' },
  { id: 'Củ quả', name: 'Củ quả', icon: <FaCarrot />, iconColor: '#EA580C' },
  { id: 'Trái cây', name: 'Trái cây', icon: <FaAppleWhole />, iconColor: '#DB2777' },
  { id: 'Nấm', name: 'Nấm', icon: <GiMushroom />, iconColor: '#92400E' },
  { id: 'Hải sản', name: 'Hải sản', icon: <FaFish />, iconColor: '#2563EB' },
  { id: 'Tôm', name: 'Tôm', icon: <GiShrimp />, iconColor: '#DC2626' },
  { id: 'Cua', name: 'Cua', icon: <GiCrab />, iconColor: '#7C3AED' },
  { id: 'Mực', name: 'Mực', icon: <GiSquid />, iconColor: '#ffc800ff' },
];

const Categories: React.FC = () => {
  return (
    <section className="categories-section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Danh mục sản phẩm</h2>
          </div>
        </div>

        <div className="categories-grid">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/san-pham?category=${encodeURIComponent(cat.id)}`}
              className="cat-card"
            >
              <div
                className="cat-icon-wrapper"
                style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0, 0, 0, 0.12)' }}
              >
                <span className="cat-icon" style={{ color: cat.iconColor }}>
                  {cat.icon}
                </span>
              </div>
              <h3 className="cat-name">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
