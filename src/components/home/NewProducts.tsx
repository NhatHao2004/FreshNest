import React from 'react';
import Link from 'next/link';
import ProductCard from '../product/ProductCard';
import { Product } from '../../types';
import { ArrowRight, Sparkles } from 'lucide-react';

const newProductsList: Product[] = [
  {
    id: 'ca-chua',
    name: 'Cà chua',
    price: 30000,
    description: 'Cà chua mọng nước, thu hoạch tươi mỗi ngày.',
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80',
    category: 'Củ quả',
  },
  {
    id: 'muc-la',
    name: 'Mực lá tươi',
    price: 280000,
    description: 'Mực lá tươi vừa cập bến, thịt dày và giòn ngọt.',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    category: 'Mực',
  },
];

const NewProducts: React.FC = () => {
  return (
    <section className="new-products-section">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Sản phẩm mới</h2>
            <p className="section-subtitle">Nông hải sản tươi sống mới thu hoạch trong ngày</p>
          </div>
          <Link href="/san-pham?filter=new" className="view-all-link">
            <span>Khám phá thêm</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid-4">
          {newProductsList.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewProducts;
