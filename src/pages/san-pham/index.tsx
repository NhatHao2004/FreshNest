import React, { useState, useMemo } from 'react';
import Head from 'next/head';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';
import { Product } from '../../types';
import { FaLeaf, FaCarrot, FaAppleWhole, FaFish } from 'react-icons/fa6';
import { GiMushroom, GiShrimp, GiCrab, GiSquid } from 'react-icons/gi';
import { MdApps } from 'react-icons/md';

// ─── Full product list ──────────────────────────────────────────────────────
const allProducts: Product[] = [
  { id: 'ca-chua', name: 'Cà chua', price: 30000, description: 'Cà chua mọng nước, thu hoạch tươi mỗi ngày.', imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80', category: 'Củ quả' },
  { id: 'rau-muong', name: 'Rau muống', price: 15000, description: 'Rau muống xanh mướt, giòn tươi.', imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80', category: 'Rau xanh' },
  { id: 'tom-su', name: 'Tôm sú', price: 320000, description: 'Tôm sú tươi sống, thịt chắc ngọt.', imageUrl: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=600&q=80', category: 'Tôm' },
  { id: 'muc-la', name: 'Mực lá tươi', price: 280000, description: 'Mực lá thịt dày, giòn ngọt.', imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80', category: 'Mực' },
  { id: 'dau-tay', name: 'Dâu tây hữu cơ', price: 150000, description: 'Dâu tây đỏ mọng, chua nhẹ ngọt thanh.', imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80', category: 'Trái cây' },
  { id: 'ca-basa', name: 'Cá basa phi lê', price: 120000, description: 'Cá basa phi lê sạch, không xương, thịt mềm.', imageUrl: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=600&q=80', category: 'Hải sản' },
  { id: 'nam-huong', name: 'Nấm hương', price: 85000, description: 'Nấm hương thơm ngậy, bổ dưỡng.', imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80', category: 'Nấm' },
  { id: 'cua-bien', name: 'Cua biển', price: 450000, description: 'Cua biển tươi sống, nhiều gạch và thịt chắc.', imageUrl: 'https://images.unsplash.com/photo-1550461716-dbf266b2a8a7?auto=format&fit=crop&w=600&q=80', category: 'Cua' },
  { id: 'carrot', name: 'Cà rốt', price: 20000, description: 'Cà rốt tươi giòn, giàu beta-carotene.', imageUrl: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80', category: 'Củ quả' },
  { id: 'xoai', name: 'Xoài cát Hòa Lộc', price: 95000, description: 'Xoài thơm ngọt, đặc sản Tiền Giang.', imageUrl: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=600&q=80', category: 'Trái cây' },
  { id: 'rau-cai', name: 'Cải xanh', price: 18000, description: 'Cải xanh non mướt, sạch không phun thuốc.', imageUrl: 'https://images.unsplash.com/photo-1556801712-76c2e5d08d0f?auto=format&fit=crop&w=600&q=80', category: 'Rau xanh' },
  { id: 'tom-the', name: 'Tôm thẻ chân trắng', price: 220000, description: 'Tôm thẻ nuôi sạch, tươi nguyên.', imageUrl: 'https://images.unsplash.com/photo-1624728405132-e3c4c4ba57f7?auto=format&fit=crop&w=600&q=80', category: 'Tôm' },
];

// ─── Category config ─────────────────────────────────────────────────────────
const categoryList = [
  { id: 'Rau xanh', label: 'Rau xanh', icon: <FaLeaf />, color: '#111827' },
  { id: 'Củ quả', label: 'Củ quả', icon: <FaCarrot />, color: '#111827' },
  { id: 'Trái cây', label: 'Trái cây', icon: <FaAppleWhole />, color: '#111827' },
  { id: 'Nấm', label: 'Nấm', icon: <GiMushroom />, color: '#111827' },
  { id: 'Hải sản', label: 'Hải sản', icon: <FaFish />, color: '#111827' },
  { id: 'Tôm', label: 'Tôm', icon: <GiShrimp />, color: '#111827' },
  { id: 'Cua', label: 'Cua', icon: <GiCrab />, color: '#111827' },
  { id: 'Mực', label: 'Mực', icon: <GiSquid />, color: '#111827' },
];

const priceRanges = [
  { id: 'all', label: 'Tất cả', min: 0, max: Infinity },
  { id: '0-50', label: 'Dưới 50.000đ', min: 0, max: 50000 },
  { id: '50-150', label: '50.000 – 150.000đ', min: 50000, max: 150000 },
  { id: '150+', label: 'Trên 150.000đ', min: 150000, max: Infinity },
];

const sortOptions = [
  { id: 'default', label: 'Mặc định' },
  { id: 'price-asc', label: 'Giá thấp đến cao' },
  { id: 'price-desc', label: 'Giá cao đến thấp' },
];

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [sort, setSort] = useState('default');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const selectedRange = priceRanges.find(r => r.id === priceRange)!;
  const selectedSort = sortOptions.find(s => s.id === sort)!;

  const filtered = useMemo(() => {
    let list = allProducts.filter(p => {
      const matchCat = activeCategory ? p.category === activeCategory : true;
      const matchPrice = p.price >= selectedRange.min && p.price <= selectedRange.max;
      const matchQ = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchPrice && matchQ;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'name-asc') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'vi'));

    return list;
  }, [search, activeCategory, priceRange, sort, selectedRange]);

  const clearFilters = () => {
    setSearch('');
    setActiveCategory('');
    setPriceRange('all');
    setSort('default');
  };

  const hasFilters = search || activeCategory || priceRange !== 'all' || sort !== 'default';

  return (
    <>
      <Head>
        <title>FreshNest – Sản Phẩm</title>
        <meta name="description" content="Khám phá toàn bộ rau củ sạch và hải sản tươi sống tại FreshNest." />
      </Head>

      <main className="products-page">
        <div className="container">

          {/* ── Page Header ── */}
          <div className="page-header">
            <div>
              <h1 className="page-title">Sản Phẩm</h1>
              <p className="page-desc">Rau củ sạch và hải sản tươi sống - tuyển chọn mỗi ngày</p>
            </div>

            {/* Search */}
            <label className="search-bar-wrap" htmlFor="products-search">
              <span className="sb-icon-wrap">
                <Search size={15} />
              </span>
              <input
                id="products-search"
                type="text"
                className="search-bar-input"
                placeholder="Tìm sản phẩm"
                value={search}
                onChange={e => setSearch(e.target.value)}
                autoComplete="off"
              />
              {search && (
                <button className="sb-clear" onClick={() => setSearch('')} aria-label="Xóa">
                  <X size={13} />
                </button>
              )}
            </label>
          </div>

          <div className="products-layout">

            {/* ══ SIDEBAR ══════════════════════════════════════════════ */}
            <aside className="products-sidebar">

              {/* Categories */}
              <div className="sidebar-block">
                <p className="sidebar-label">Danh mục</p>
                <ul className="filter-list">
                  <li>
                    <button
                      className={`filter-item ${!activeCategory ? 'active' : ''}`}
                      onClick={() => setActiveCategory('')}
                    >
                      <span className="fi-icon" style={{ color: '#111827' }}><MdApps /></span>
                      Tất cả
                      <span className="fi-count">{allProducts.length}</span>
                    </button>
                  </li>
                  {categoryList.map(cat => {
                    const count = allProducts.filter(p => p.category === cat.id).length;
                    return (
                      <li key={cat.id}>
                        <button
                          className={`filter-item ${activeCategory === cat.id ? 'active' : ''}`}
                          onClick={() => setActiveCategory(activeCategory === cat.id ? '' : cat.id)}
                        >
                          <span className="fi-icon" style={{ color: cat.color }}>{cat.icon}</span>
                          {cat.label}
                          <span className="fi-count">{count}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Price range */}
              <div className="sidebar-block">
                <p className="sidebar-label">Khoảng giá</p>
                <ul className="filter-list">
                  {priceRanges.map(r => (
                    <li key={r.id}>
                      <button
                        className={`filter-item ${priceRange === r.id ? 'active' : ''}`}
                        onClick={() => setPriceRange(r.id)}
                      >
                        <span className={`fi-radio ${priceRange === r.id ? 'checked' : ''}`} />
                        {r.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* ══ MAIN CONTENT ══════════════════════════════════════════ */}
            <div className="products-main">

              {/* Toolbar */}
              <div className="products-toolbar">
                <p className="result-count">
                  <strong>{filtered.length}</strong> sản phẩm
                </p>

                {/* Sort dropdown */}
                <div className="sort-wrap">
                  <button
                    className="sort-btn"
                    onClick={() => setShowSortMenu(v => !v)}
                    id="sort-trigger"
                  >
                    {selectedSort.label}
                    <ChevronDown size={14} className={`sort-chevron ${showSortMenu ? 'open' : ''}`} />
                  </button>
                  {showSortMenu && (
                    <ul className="sort-menu">
                      {sortOptions.map(o => (
                        <li key={o.id}>
                          <button
                            className={`sort-option ${sort === o.id ? 'active' : ''}`}
                            onClick={() => { setSort(o.id); setShowSortMenu(false); }}
                          >
                            {o.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Grid */}
              {filtered.length > 0 ? (
                <div className="products-grid">
                  {filtered.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <span className="empty-icon">🔍</span>
                  <p className="empty-title">Không tìm thấy sản phẩm</p>
                  <p className="empty-sub">Thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
                  <button className="btn-outline" onClick={clearFilters}>Xóa bộ lọc</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        /* ── Page wrapper ── */
        .products-page {
          padding: 1rem 0 1rem;
        }

        /* ── Page header ── */
        .page-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1.5rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .page-title {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--text-main);
        }

        .page-desc {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin-top: 0.25rem;
        }

        /* ── Search bar ── */
        .search-bar-wrap {
          display: flex;
          align-items: center;
          gap: 0;
          width: 300px;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          background: #fff;
          overflow: hidden;
          transition: var(--transition);
        }

        .search-bar-wrap:focus-within {
          border-color: #22C55E;
          box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1);
        }

        .sb-icon-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 0 0 12px;
          color: #9CA3AF;
          flex-shrink: 0;
          pointer-events: none;
        }

        .search-bar-input {
          flex: 1;
          min-width: 0;
          padding: 0.6rem 0.5rem 0.6rem 0.5rem;
          border: none;
          outline: none;
          font-size: 0.88rem;
          color: var(--text-main);
          background: transparent;
          font-family: inherit;
          -webkit-appearance: none;
          appearance: none;
        }

        .search-bar-input::placeholder {
          color: #9CA3AF;
          opacity: 1;
        }

        .sb-clear {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          margin-right: 6px;
          flex-shrink: 0;
          background: var(--hover-bg);
          border: none;
          border-radius: 50%;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition);
        }

        .sb-clear:hover {
          background: var(--border-color);
          color: var(--text-main);
        }

        /* ── Layout ── */
        .products-layout {
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 2rem;
          align-items: start;
        }

        /* ══ SIDEBAR ══════════════════════ */
        .products-sidebar {
          position: sticky;
          top: 88px;
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 1.25rem;
          background: #fff;
        }

        .sidebar-block {
          margin-bottom: 1.5rem;
        }

        .sidebar-block:last-child {
          margin-bottom: 0;
        }

        .sidebar-title {
          font-size: 0.88rem;
          font-weight: 700;
          color: var(--text-main);
          display: flex;
          align-items: center;
          gap: 0.4rem;
          margin-bottom: 0.75rem;
        }

        .sidebar-label {
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          margin-bottom: 0.6rem;
        }

        .clear-filters {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-size: 0.78rem;
          color: #EF4444;
          background: #FEF2F2;
          border: 1px solid #FCA5A5;
          border-radius: 6px;
          padding: 0.25rem 0.6rem;
          cursor: pointer;
          transition: var(--transition);
          margin-top: 0.25rem;
        }

        .clear-filters:hover {
          background: #FEE2E2;
        }

        /* Filter list */
        .filter-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .filter-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.45rem 0.6rem;
          border-radius: 7px;
          font-size: 0.875rem;
          color: var(--text-muted);
          background: transparent;
          border: none;
          cursor: pointer;
          text-align: left;
          transition: var(--transition);
          font-family: inherit;
        }

        .filter-item:hover {
          background: var(--hover-bg);
          color: var(--text-main);
        }

        .filter-item.active {
          background: #F3F4F6;
          color: var(--text-main);
          font-weight: 600;
        }

        .fi-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .fi-icon {
          font-size: 0.95rem;
          display: flex;
          flex-shrink: 0;
        }

        .fi-count {
          margin-left: auto;
          font-size: 0.75rem;
          color: var(--text-muted);
          background: var(--hover-bg);
          padding: 1px 6px;
          border-radius: 10px;
          font-weight: 500;
        }

        .fi-radio {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 2px solid var(--border-color);
          flex-shrink: 0;
          transition: var(--transition);
        }

        .fi-radio.checked {
          border-color: #111827;
          background: #111827;
          box-shadow: inset 0 0 0 2px #fff;
        }

        /* ══ MAIN ══════════════════════════ */
        .products-main {
          min-width: 0;
        }

        /* Toolbar */
        .products-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
        }

        .result-count {
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .result-count strong {
          color: var(--text-main);
        }

        /* Sort */
        .sort-wrap {
          position: relative;
        }

        .sort-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.45rem 0.85rem;
          border: 1px solid var(--border-color);
          border-radius: 7px;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-main);
          background: #fff;
          cursor: pointer;
          transition: var(--transition);
          font-family: inherit;
        }

        .sort-btn:hover {
          border-color: var(--text-main);
        }

        .sort-chevron {
          transition: transform 0.2s;
        }

        .sort-chevron.open {
          transform: rotate(180deg);
        }

        .sort-menu {
          position: absolute;
          right: 0;
          top: calc(100% + 6px);
          background: #fff;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
          padding: 0.4rem;
          min-width: 200px;
          z-index: 50;
          list-style: none;
        }

        .sort-option {
          width: 100%;
          text-align: left;
          padding: 0.5rem 0.75rem;
          border-radius: 6px;
          font-size: 0.875rem;
          color: var(--text-muted);
          background: transparent;
          border: none;
          cursor: pointer;
          font-family: inherit;
          transition: var(--transition);
        }

        .sort-option:hover {
          background: var(--hover-bg);
          color: var(--text-main);
        }

        .sort-option.active {
          color: #15803D;
          font-weight: 600;
          background: #F0FDF4;
        }

        /* Products grid */
        .products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }

        /* Empty state */
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 5rem 0;
          gap: 0.75rem;
          text-align: center;
        }

        .empty-icon {
          font-size: 3rem;
        }

        .empty-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .empty-sub {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }

        /* ── Responsive ── */
        @media (max-width: 960px) {
          .products-layout {
            grid-template-columns: 1fr;
          }

          .products-sidebar {
            position: static;
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .page-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .search-bar-wrap {
            width: 100%;
          }

          .products-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
