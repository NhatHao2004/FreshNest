import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import {
  ChevronRight,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  Snowflake,
  Heart,
  Share2,
  Plus,
  Minus,
  ShoppingBag,
  Check,
  CheckCircle,
  ThumbsUp,
  MapPin,
  Calendar,
  Award
} from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';
import { Product } from '../../types';

// Mock product dataset
const mockProducts: Record<string, {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  unit: string;
  description: string;
  category: string;
  rating: number;
  reviewCount: number;
  stock: number;
  origin: string;
  harvestDate: string;
  certifications: string[];
  images: string[];
  gallery: string[];
  nutrition: { label: string; value: string }[];
  storageInfo: string;
  detailsParagraphs: string[];
}> = {
  'ca-chua': {
    id: 'ca-chua',
    name: 'Cà Chua',
    price: 30000,
    originalPrice: 35000,
    unit: 'kg',
    description: 'Cà chua mọng nước, vị chua ngọt tự nhiên, thu hoạch thủ công mỗi sáng tại trang trại VietGAP Đà Lạt.',
    category: 'Củ quả',
    rating: 4.9,
    reviewCount: 128,
    stock: 85,
    origin: 'Đà Lạt',
    harvestDate: 'Hôm nay',
    certifications: ['VietGAP', 'Hữu cơ GlobalGAP', '100% An toàn'],
    images: [
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1546470427-f5b974b28f7d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1561136594-7f68413baa99?auto=format&fit=crop&w=900&q=80',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1546470427-f5b974b28f7d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1561136594-7f68413baa99?auto=format&fit=crop&w=900&q=80',
    ],
    nutrition: [
      { label: 'Năng lượng', value: '18 kcal / 100g' },
      { label: 'Vitamin C', value: '28% DV' },
      { label: 'Lycopene (Chống oxi hóa)', value: '2573 µg' },
      { label: 'Chất xơ', value: '1.2 g' },
      { label: 'Kali', value: '237 mg' },
      { label: 'Nước', value: '95%' },
    ],
    storageInfo: 'Bảo quản ở nhiệt độ phòng (20-25°C) đến khi chín mọng. Khi đã chín, giữ trong ngăn mát tủ lạnh (8-10°C) dùng trong 7-10 ngày.',
    detailsParagraphs: [
      'Cà chua hữu cơ Đà Lạt của FreshNest được trồng theo quy trình sinh học khép kín tại vùng cao nguyên Lạc Dương. Đất trồng giàu khoáng chất kết hợp nguồn nước suối tự nhiên giúp quả cà chua tích tụ lượng đường tự nhiên, tạo nên vị ngọt dịu và chua nhẹ đặc trưng.',
      'Sản phẩm không sử dụng bất kỳ hóa chất bảo quản hay thuốc bảo vệ thực vật tổng hợp nào. Quả được hái thủ công vào 5 giờ sáng hàng ngày khi còn đọng sương sớm, kiểm định nghiêm ngặt trước khi đóng gói và vận chuyển lạnh về kho trong vòng 3 giờ.',
      'Hàm lượng Lycopene dồi dào trong cà chua giúp bảo vệ sức khỏe tim mạch, làm đẹp da và ngăn ngừa lão hóa hiệu quả.'
    ]
  },
  'muc-la': {
    id: 'muc-la',
    name: 'Mực Lá Tươi',
    price: 280000,
    originalPrice: 310000,
    unit: 'kg',
    description: 'Mực lá tươi vừa cập bến, thịt dày, ngọt lịm và giòn sần sật.',
    category: 'Mực',
    rating: 4.9,
    reviewCount: 86,
    stock: 40,
    origin: 'Phú Quốc',
    harvestDate: 'Hôm nay',
    certifications: ['Đánh bắt tự nhiên', '100% Tươi sống'],
    images: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80',
    ],
    nutrition: [
      { label: 'Năng lượng', value: '92 kcal / 100g' },
      { label: 'Protein', value: '15.6 g' },
      { label: 'Chất béo', value: '1.4 g' },
      { label: 'Canxi', value: '32 mg' },
    ],
    storageInfo: 'Bảo quản ở ngăn đông tủ lạnh (-18°C) hoặc chế biến tươi ngay trong ngày.',
    detailsParagraphs: [
      'Mực lá tươi được đánh bắt trực tiếp tại vùng biển sạch Phú Quốc. Thịt mực dày, giòn ngọt tự nhiên, thích hợp làm các món hấp hành gừng, nướng sa tế hoặc xào rau củ.'
    ]
  }
};

// Related products
const relatedProductsList: Product[] = [
  { id: 'ca-chua', name: 'Cà chua', price: 30000, description: 'Cà chua mọng nước, tươi ngon.', imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80', category: 'Củ quả' },
  { id: 'muc-la', name: 'Mực lá tươi', price: 280000, description: 'Mực lá thịt dày, giòn ngọt.', imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80', category: 'Mực' },
];

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const productId = (typeof id === 'string' ? id : 'ca-chua');
  const product = mockProducts[productId] || mockProducts['ca-chua'];

  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'nutrition' | 'storage' | 'reviews'>('details');
  const [isLiked, setIsLiked] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  const handleAddToCart = () => {
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 3000);
  };

  return (
    <>
      <Head>
        <title>{product.name} | FreshNest</title>
        <meta name="description" content={product.description} />
      </Head>

      <div className="product-detail-page">
        <div className="container">

          {/* Breadcrumb */}
          <nav className="breadcrumb">
            <Link href="/san-pham" className="bc-item">Sản phẩm</Link>
            <ChevronRight size={14} className="bc-sep" />
            <span className="bc-item bc-cat">{product.category}</span>
            <ChevronRight size={14} className="bc-sep" />
            <span className="bc-item active">{product.name}</span>
          </nav>

          {/* Toast Alert */}
          {addedToast && (
            <div className="toast-notification">
              <span>Đã thêm vào giỏ hàng...</span>
            </div>
          )}

          {/* Product Overview Layout */}
          <div className="product-main-grid">

            {/* Left: Image Gallery */}
            <div className="product-gallery">
              <div className="main-image-box">
                <img
                  src={product.images[selectedImgIndex] || product.images[0]}
                  alt={product.name}
                  className="main-product-img"
                />
                <button
                  className={`wishlist-btn-large ${isLiked ? 'liked' : ''}`}
                  onClick={() => setIsLiked(!isLiked)}
                  aria-label="Thêm vào yêu thích"
                >
                  <Heart size={20} fill={isLiked ? '#EF4444' : 'none'} color={isLiked ? '#EF4444' : '#6B7280'} />
                </button>
              </div>
            </div>

            {/* Right: Product Info & Actions */}
            <div className="product-info-panel">

              <div className="title-price-row">
                <h1 className="product-title">{product.name}</h1>

                {/* Price */}
                <div className="price-container">
                  <span className="current-price">
                    {product.price.toLocaleString('vi-VN')}đ
                  </span>
                  <span className="price-unit-tag">/ {product.unit}</span>
                  {product.originalPrice && (
                    <>
                      <span className="original-price">
                        {product.originalPrice.toLocaleString('vi-VN')}đ
                      </span>
                      <span className="discount-tag">
                        -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="quantity-section">
                <span className="qty-label">Số lượng:</span>
                <div className="qty-picker">
                  <button
                    className="qty-btn"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus size={15} />
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <div className="total-calc">
                  <span className="total-label">Tổng tiền:</span>
                  <span className="total-val">
                    {(product.price * quantity).toLocaleString('vi-VN')}đ
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="action-buttons">
                <button className="btn-add-cart" onClick={handleAddToCart}>
                  <ShoppingBag size={18} />
                  <span>Thêm vào giỏ hàng</span>
                </button>
                <button className="btn-buy-now">
                  <span>Mua ngay</span>
                </button>
              </div>

            </div>
          </div>

          {/* Product Detail Tabs */}
          <div className="tabs-container">
            <div className="tabs-header">
              <button
                className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
                onClick={() => setActiveTab('details')}
              >
                Mô tả chi tiết
              </button>
              <button
                className={`tab-btn ${activeTab === 'nutrition' ? 'active' : ''}`}
                onClick={() => setActiveTab('nutrition')}
              >
                Giá trị dinh dưỡng
              </button>
              <button
                className={`tab-btn ${activeTab === 'storage' ? 'active' : ''}`}
                onClick={() => setActiveTab('storage')}
              >
                Hướng dẫn bảo quản
              </button>
              <button
                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Đánh giá ({product.reviewCount})
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'details' && (
                <div className="tab-panel">
                  <h3 className="panel-title">Chi Tiết Về {product.name}</h3>
                  {product.detailsParagraphs.map((paragraph, idx) => (
                    <p key={idx} className="tab-paragraph">{paragraph}</p>
                  ))}

                  <div className="cert-tags-row">
                    <span className="cert-title">Chứng nhận chất lượng:</span>
                    {product.certifications.map((cert, idx) => (
                      <span key={idx} className="cert-badge">
                        <Check size={13} /> {cert}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'nutrition' && (
                <div className="tab-panel">
                  <h3 className="panel-title">Bảng Thành Phần Dinh Dưỡng (Trên 100g)</h3>
                  <div className="nutrition-table">
                    {product.nutrition.map((item, idx) => (
                      <div key={idx} className="nutrition-row">
                        <span className="nut-label">{item.label}</span>
                        <span className="nut-value">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'storage' && (
                <div className="tab-panel">
                  <h3 className="panel-title">Cách Bảo Quản Tươi Lâu</h3>
                  <p className="tab-paragraph">{product.storageInfo}</p>
                  <div className="storage-tips-box">
                    <h4>Mẹo nhỏ từ FreshNest:</h4>
                    <ul>
                      <li>Không nên rửa trước khi cho vào tủ lạnh để tránh bị úng nước.</li>
                      <li>Để nguyên cuống giúp giữ độ mọng nước tự nhiên tốt hơn.</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="tab-panel">
                  <div className="reviews-summary-grid">
                    <div className="rating-overview">
                      <span className="big-rating">{product.rating}</span>
                      <div className="big-stars">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={18} fill="#F59E0B" color="#F59E0B" />
                        ))}
                      </div>
                      <span className="total-rev-text">{product.reviewCount} đánh giá thực tế</span>
                    </div>

                    <div className="reviews-list">
                      <div className="review-card">
                        <div className="rev-header">
                          <img
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                            alt="User avatar"
                            className="rev-avatar"
                          />
                          <div>
                            <h5 className="rev-name">Nguyễn Thị Minh</h5>
                            <div className="rev-stars">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} size={13} fill="#F59E0B" color="#F59E0B" />
                              ))}
                              <span className="rev-date">2 ngày trước</span>
                            </div>
                          </div>
                          <span className="verified-tag"><CheckCircle size={12} /> Đã mua hàng</span>
                        </div>
                        <p className="rev-comment">
                          Cà chua rất mọng nước và ngọt thanh tự nhiên! Giao hàng siêu nhanh chỉ tầm 1 tiếng rưỡi là nhận được rau củ tươi rói. Sẽ ủng hộ FreshNest lâu dài.
                        </p>
                      </div>

                      <div className="review-card">
                        <div className="rev-header">
                          <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
                            alt="User avatar"
                            className="rev-avatar"
                          />
                          <div>
                            <h5 className="rev-name">Trần Hoàng Nam</h5>
                            <div className="rev-stars">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} size={13} fill="#F59E0B" color="#F59E0B" />
                              ))}
                              <span className="rev-date">5 ngày trước</span>
                            </div>
                          </div>
                          <span className="verified-tag"><CheckCircle size={12} /> Đã mua hàng</span>
                        </div>
                        <p className="rev-comment">
                          Đóng gói túi giấy rất sạch sẽ và thân thiện môi trường. Cà chua dày thịt, nấu sốt mì Ý hay ăn sống làm salad đều tuyệt vời.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Related Products Grid */}
          <div className="related-section">
            <div className="section-header">
              <div>
                <h2 className="section-title">Sản Phẩm Tương Tự</h2>
                <p className="section-subtitle">Có thể bạn cũng thích những nông sản tươi này</p>
              </div>
              <Link href="/san-pham" className="view-all-link">
                Xem tất cả <ChevronRight size={15} />
              </Link>
            </div>

            <div className="products-grid">
              {relatedProductsList.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        .product-detail-page {
          padding: 1.5rem 0 3rem;
          background-color: #FFFFFF;
        }

        /* Breadcrumb */
        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .bc-item {
          color: var(--text-muted);
          transition: var(--transition);
        }

        .bc-item:hover {
          color: var(--text-main);
        }

        .bc-sep {
          color: #D1D5DB;
        }

        .bc-cat {
          font-weight: 500;
        }

        .bc-item.active {
          color: var(--text-main);
          font-weight: 600;
        }

        /* Toast notification */
        .toast-notification {
          position: fixed;
          top: 88px;
          right: 24px;
          z-index: 999;
          background: #FFFFFF;
          border: 1px solid #22C55E;
          box-shadow: 0 10px 25px rgba(34, 197, 94, 0.15);
          border-radius: 10px;
          padding: 0.85rem 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.9rem;
          color: var(--text-main);
          animation: slideIn 0.3s ease-out;
        }

        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        /* Main Grid */
        .product-main-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3.5rem;
          margin-bottom: 3.5rem;
        }

        /* Gallery */
        .product-gallery {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .main-image-box {
          position: relative;
          width: 100%;
          height: 480px;
          border-radius: 16px;
          overflow: hidden;
          background-color: var(--hover-bg);
          border: 1px solid var(--border-color);
        }

        .main-product-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .main-image-box:hover .main-product-img {
          transform: scale(1.03);
        }

        .organic-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: rgba(34, 197, 94, 0.92);
          backdrop-filter: blur(4px);
          color: #FFFFFF;
          font-size: 0.78rem;
          font-weight: 700;
          padding: 0.35rem 0.75rem;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          box-shadow: 0 4px 12px rgba(34, 197, 94, 0.25);
        }

        .wishlist-btn-large {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
        }

        .wishlist-btn-large:hover {
          transform: scale(1.08);
          border-color: #EF4444;
        }

        .thumbnails-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .thumb-btn {
          height: 95px;
          border-radius: 10px;
          overflow: hidden;
          border: 2px solid transparent;
          background: var(--hover-bg);
          cursor: pointer;
          padding: 0;
          transition: var(--transition);
        }

        .thumb-btn.active, .thumb-btn:hover {
          border-color: #22C55E;
        }

        .thumb-btn img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Product Info Panel */
        .product-info-panel {
          display: flex;
          flex-direction: column;
        }

        .meta-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .category-pill {
          background-color: #F3F4F6;
          color: var(--text-main);
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 0.25rem 0.7rem;
          border-radius: 6px;
        }

        .stock-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
          color: #15803D;
          background-color: #F0FDF4;
          padding: 0.25rem 0.7rem;
          border-radius: 20px;
          font-weight: 600;
        }

        .stock-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #22C55E;
        }

        .product-title {
          font-size: 2.1rem;
          font-weight: 800;
          color: var(--text-main);
          line-height: 1.25;
          letter-spacing: -0.02em;
          margin-bottom: 0.75rem;
        }

        .rating-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 1.25rem;
        }

        .stars-group {
          display: flex;
          align-items: center;
          gap: 0.15rem;
        }

        .rating-score {
          font-weight: 700;
          font-size: 0.9rem;
          margin-left: 0.25rem;
          color: var(--text-main);
        }

        .rating-count {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .price-container {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          padding: 0.5rem 0;
          margin-bottom: 1rem;
        }

        .current-price {
          font-size: 2rem;
          font-weight: 800;
          color: var(--text-main);
          letter-spacing: -0.02em;
        }

        .price-unit-tag {
          font-size: 0.95rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .original-price {
          font-size: 1.1rem;
          color: #9CA3AF;
          text-decoration: line-through;
          margin-left: 0.5rem;
        }

        .discount-tag {
          background-color: #EF4444;
          color: #FFFFFF;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.15rem 0.45rem;
          border-radius: 4px;
        }

        .short-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 1.25rem;
        }

        .origin-card {
          display: flex;
          justify-content: flex-end;
          gap: 1.5rem;
          padding: 0.5rem 0;
          margin-bottom: 1.25rem;
        }

        .origin-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
        }

        .origin-icon {
          color: #22C55E;
          flex-shrink: 0;
        }

        .info-label {
          color: var(--text-muted);
          margin-right: 0.35rem;
        }

        .info-val {
          font-weight: 600;
          color: var(--text-main);
        }

        /* Quantity section */
        .quantity-section {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .qty-label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .qty-picker {
          display: flex;
          align-items: center;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          overflow: hidden;
          background: #FFFFFF;
        }

        .qty-btn {
          width: 36px;
          height: 36px;
          background: transparent;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-main);
          cursor: pointer;
          transition: var(--transition);
        }

        .qty-btn:hover:not(:disabled) {
          background-color: var(--hover-bg);
        }

        .qty-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .qty-value {
          width: 44px;
          text-align: center;
          font-weight: 700;
          font-size: 0.95rem;
          color: var(--text-main);
        }

        .total-calc {
          margin-left: auto;
          display: flex;
          align-items: baseline;
          gap: 0.4rem;
        }

        .total-label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .total-val {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-main);
        }

        /* Action buttons */
        .action-buttons {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .btn-add-cart {
          background-color: #22C55E;
          color: #FFFFFF;
          border: none;
          height: 48px;
          border-radius: 8px;
          font-size: 0.95rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          cursor: pointer;
          transition: var(--transition);
        }

        .btn-add-cart:hover {
          background-color: #16A34A;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(34, 197, 94, 0.2);
        }

        .btn-buy-now {
          background-color: #0EA5E9;
          color: #FFFFFF;
          border: none;
          height: 48px;
          border-radius: 8px;
          font-size: 0.95rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
        }

        .btn-buy-now:hover {
          background-color: #0284C7;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(14, 165, 233, 0.25);
        }

        /* Trust Grid */
        .trust-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-color);
        }

        .trust-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .trust-icon {
          color: #22C55E;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .trust-item h4 {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 2px;
        }

        .trust-item p {
          font-size: 0.78rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        /* Tabs section */
        .tabs-container {
          margin-bottom: 4rem;
          border: 1px solid var(--border-color);
          border-radius: 16px;
          overflow: hidden;
          background: #FFFFFF;
        }

        .tabs-header {
          display: flex;
          border-bottom: 1px solid var(--border-color);
          background-color: #FAFAFA;
        }

        .tab-btn {
          flex: 1;
          padding: 1.1rem 1.5rem;
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-muted);
          background: transparent;
          border: none;
          border-bottom: 3px solid transparent;
          cursor: pointer;
          transition: var(--transition);
          text-align: center;
        }

        .tab-btn:hover {
          color: var(--text-main);
        }

        .tab-btn.active {
          color: #15803D;
          background: #FFFFFF;
          border-bottom-color: #22C55E;
          font-weight: 700;
        }

        .tab-content {
          padding: 2rem;
        }

        .panel-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 1rem;
        }

        .tab-paragraph {
          font-size: 0.95rem;
          color: #4B5563;
          line-height: 1.7;
          margin-bottom: 1rem;
        }

        .cert-tags-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-top: 1.5rem;
          flex-wrap: wrap;
        }

        .cert-title {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .cert-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          background: #F0FDF4;
          color: #15803D;
          border: 1px solid #BBF7D0;
          padding: 0.3rem 0.7rem;
          border-radius: 20px;
          font-size: 0.82rem;
          font-weight: 600;
        }

        /* Nutrition table */
        .nutrition-table {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem 2rem;
          max-width: 600px;
        }

        .nutrition-row {
          display: flex;
          justify-content: space-between;
          padding: 0.6rem 0;
          border-bottom: 1px dashed var(--border-color);
          font-size: 0.9rem;
        }

        .nut-label {
          color: var(--text-muted);
        }

        .nut-value {
          font-weight: 700;
          color: var(--text-main);
        }

        /* Storage tips */
        .storage-tips-box {
          background-color: #F9FAFB;
          border-left: 4px solid #22C55E;
          padding: 1.25rem;
          border-radius: 0 8px 8px 0;
          margin-top: 1.25rem;
        }

        .storage-tips-box h4 {
          font-size: 0.9rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: var(--text-main);
        }

        .storage-tips-box ul {
          padding-left: 1.25rem;
          font-size: 0.88rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* Reviews */
        .reviews-summary-grid {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 2.5rem;
        }

        .rating-overview {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          background-color: #FAFAFA;
          border-radius: 12px;
          border: 1px solid var(--border-color);
          text-align: center;
        }

        .big-rating {
          font-size: 3.5rem;
          font-weight: 900;
          color: var(--text-main);
          line-height: 1;
          margin-bottom: 0.5rem;
        }

        .big-stars {
          display: flex;
          gap: 0.2rem;
          margin-bottom: 0.5rem;
        }

        .total-rev-text {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .reviews-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .review-card {
          padding: 1.25rem;
          border: 1px solid var(--border-color);
          border-radius: 12px;
          background-color: #FFFFFF;
        }

        .rev-header {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin-bottom: 0.75rem;
        }

        .rev-avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          object-fit: cover;
        }

        .rev-name {
          font-size: 0.92rem;
          font-weight: 700;
          color: var(--text-main);

        }

        .rev-stars {
          display: flex;
          align-items: center;
          gap: 0.2rem;
          margin-top: 2px;
        }

        .rev-date {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-left: 0.5rem;
        }

        .verified-tag {
          margin-left: auto;
          font-size: 0.75rem;
          color: #15803D;
          background-color: #F0FDF4;
          padding: 0.2rem 0.55rem;
          border-radius: 12px;
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-weight: 600;
        }

        .rev-comment {
          font-size: 0.9rem;
          color: #374151;
          line-height: 1.6;
        }

        /* Related Section */
        .related-section {
          padding-top: 1rem;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        /* Responsive */
        @media (max-width: 960px) {
          .product-main-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .reviews-summary-grid {
            grid-template-columns: 1fr;
          }
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .action-buttons {
            grid-template-columns: 1fr;
          }
          .trust-grid {
            grid-template-columns: 1fr;
          }
          .nutrition-table {
            grid-template-columns: 1fr;
          }
          .products-grid {
            grid-template-columns: 1fr;
          }
          .tabs-header {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}
