import React from 'react';
import Link from 'next/link';
import { FaLeaf, FaCarrot, FaAppleWhole, FaFish } from 'react-icons/fa6';
import { GiMushroom, GiShrimp, GiCrab, GiSquid } from 'react-icons/gi';

interface CategoryItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  theme: 'green' | 'blue';
  iconColor: string;
}

const categories: CategoryItem[] = [
  // Hàng 1: Nông sản - Icon xanh lá
  { id: 'rau-xanh', name: 'Rau xanh', icon: <FaLeaf />, theme: 'green', iconColor: '#16A34A' },
  { id: 'cu-qua', name: 'Củ quả', icon: <FaCarrot />, theme: 'green', iconColor: '#16A34A' },
  { id: 'trai-cay', name: 'Trái cây', icon: <FaAppleWhole />, theme: 'green', iconColor: '#16A34A' },
  { id: 'nam', name: 'Nấm', icon: <GiMushroom />, theme: 'green', iconColor: '#16A34A' },
  // Hàng 2: Hải sản - Icon xanh nước
  { id: 'ca', name: 'Cá', icon: <FaFish />, theme: 'blue', iconColor: '#0284C7' },
  { id: 'tom', name: 'Tôm', icon: <GiShrimp />, theme: 'blue', iconColor: '#0284C7' },
  { id: 'cua', name: 'Cua', icon: <GiCrab />, theme: 'blue', iconColor: '#0284C7' },
  { id: 'muc', name: 'Mực', icon: <GiSquid />, theme: 'blue', iconColor: '#0284C7' },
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
              href={`/san-pham?category=${cat.id}`}
              className={`cat-card cat-card-${cat.theme}`}
            >
              <div className="cat-icon-wrapper">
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
