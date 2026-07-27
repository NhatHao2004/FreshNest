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
    id: 'tom-su',
    name: 'Tôm sú',
    price: 320000,
    description: 'Tôm sú tươi sống, thịt chắc ngọt, đánh bắt tự nhiên.',
    imageUrl: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=600&q=80',
    category: 'Tôm',
  },
  {
    id: 'muc-la',
    name: 'Mực lá tươi',
    price: 280000,
    description: 'Mực lá mi nhon, thịt dày và giòn ngọt.',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    category: 'Mực',
  },
  {
    id: 'dau-tay',
    name: 'Dâu tây hữu cơ',
    price: 150000,
    description: 'Dâu tây đỏ mọng, chua nhẹ ngọt thanh đạt chuẩn VietGAP.',
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80',
    category: 'Trái cây',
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
