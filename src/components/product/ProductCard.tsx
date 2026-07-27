import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../../types';
import { formatCurrency } from '../../utils';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const toggleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  return (
    <div className="product-card">
      <Link href={`/san-pham/${product.id}`} className="card-link">
        {/* Image Container */}
        <div className="img-container">
          <img src={product.imageUrl} alt={product.name} className="product-img" />

          {/* Wishlist Button */}
          <button
            className={`wishlist-btn ${isLiked ? 'liked' : ''}`}
            onClick={toggleLike}
            title="Yêu thích"
            aria-label="Wishlist"
          >
            <Heart 
              size={16} 
              fill={isLiked ? '#EF4444' : 'none'} 
              color={isLiked ? '#EF4444' : '#666666'} 
            />
          </button>

          {/* Category Tag */}
          <span className="category-tag">{product.category}</span>
        </div>

        {/* Product Details */}
        <div className="product-info">
          <div className="card-name-price">
            <h3 className="product-name">{product.name}</h3>
            <div className="price-row">
              <span className="product-price">{formatCurrency(product.price)}</span>
              <span className="price-unit">/kg</span>
            </div>
          </div>

          <button className="btn-black btn-buy" onClick={handleAddToCart}>
            {isAdded ? (
              <>
                <Check size={15} />
                <span>Đã thêm</span>
              </>
            ) : (
              <>
                <ShoppingBag size={15} />
                <span>Mua ngay</span>
              </>
            )}
          </button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
