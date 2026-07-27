import React from 'react';
import Link from 'next/link';
import ProductCard from '../product/ProductCard';
import { Product } from '../../types';
import { ArrowRight } from 'lucide-react';

const featuredProductsList: Product[] = [
  {
    id: 'ca-chua',
    name: 'Cà chua',
    price: 30000,
    description: 'Cà chua mọng nước, nhiều dưỡng chất, thu hoạch tươi mỗi ngày.',
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80',
    category: 'Củ quả',
  },
  {
    id: 'muc-la',
    name: 'Mực lá tươi',
    price: 280000,
    description: 'Mực lá tươi vừa cập bến, thịt dày, ngọt lịm và giòn sần sật.',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    category: 'Mực',
  },
];

const FeaturedProducts: React.FC = () => {
  return (
    <section className="featured-section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Sản phẩm nổi bật</h2>
            <p className="section-subtitle">Các mặt hàng được khách hàng lựa chọn nhiều nhất</p>
          </div>
          <Link href="/san-pham" className="view-all-link">
            <span>Xem tất cả</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid-4">
          {featuredProductsList.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
