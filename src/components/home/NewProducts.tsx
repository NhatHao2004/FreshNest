import React from 'react';
import Link from 'next/link';
import ProductCard from '../product/ProductCard';
import { Product } from '../../types';
import { ArrowRight, Sparkles } from 'lucide-react';

const newProductsList: Product[] = [
  {
    id: 'rau-muong',
    name: 'Rau muống hữu cơ',
    price: 18000,
    description: 'Rau muống non xanh, trồng theo phương pháp thủy canh sạch.',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80',
    category: 'Rau xanh',
  },
  {
    id: 'ca-hoi',
    name: 'Cá hồi Na Uy',
    price: 450000,
    description: 'Phi lê cá hồi tươi nhập khẩu trực tiếp hàng ngày.',
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    category: 'Hải sản',
  },
  {
    id: 'ca-rot',
    name: 'Cà rốt Đà Lạt',
    price: 25000,
    description: 'Cà rốt củ nhỏ giòn ngọt, giàu vitamin A.',
    imageUrl: 'https://images.unsplash.com/photo-1598170845058-12ef4a45753b?auto=format&fit=crop&w=600&q=80',
    category: 'Củ quả',
  },
  {
    id: 'cua-ca-mau',
    name: 'Cua thịt Cà Mau',
    price: 390000,
    description: 'Cua biển thịt chắc ngọt, bao ăn 1 đổi 1.',
    imageUrl: 'https://images.unsplash.com/photo-1559737671-67858c2184d0?auto=format&fit=crop&w=600&q=80',
    category: 'Cua',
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
