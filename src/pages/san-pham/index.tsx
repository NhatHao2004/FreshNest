import React, { useState, useMemo, useEffect, useRef } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Search, SlidersHorizontal, X, ChevronDown, LayoutGrid } from 'lucide-react';
import ProductCard from '../../components/product/ProductCard';
import { Product } from '../../types';
import { FaLeaf, FaCarrot, FaAppleWhole, FaFish } from 'react-icons/fa6';
import { GiMushroom, GiShrimp, GiCrab, GiSquid } from 'react-icons/gi';

// ─── Full product list ──────────────────────────────────────────────────────
const allProducts: Product[] = [
  { id: 'ca-chua', name: 'Cà chua', price: 30000, description: 'Cà chua mọng nước, thu hoạch tươi mỗi ngày.', imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80', category: 'Củ quả' },
  { id: 'muc-la', name: 'Mực lá tươi', price: 280000, description: 'Mực lá thịt dày, giòn ngọt.', imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80', category: 'Mực' },
];

// ─── Category config ─────────────────────────────────────────────────────────
const categoryList = [
  { id: 'Rau xanh', label: 'Rau xanh', icon: <FaLeaf />, color: '#16A34A', bgColor: '#DCFCE7' },
  { id: 'Củ quả', label: 'Củ quả', icon: <FaCarrot />, color: '#EA580C', bgColor: '#FFEDD5' },
  { id: 'Trái cây', label: 'Trái cây', icon: <FaAppleWhole />, color: '#DB2777', bgColor: '#FCE7F3' },
  { id: 'Nấm', label: 'Nấm', icon: <GiMushroom />, color: '#92400E', bgColor: '#FEF3C7' },
  { id: 'Hải sản', label: 'Hải sản', icon: <FaFish />, color: '#2563EB', bgColor: '#DBEAFE' },
  { id: 'Tôm', label: 'Tôm', icon: <GiShrimp />, color: '#DC2626', bgColor: '#FEE2E2' },
  { id: 'Cua', label: 'Cua', icon: <GiCrab />, color: '#7C3AED', bgColor: '#F3E8FF' },
  { id: 'Mực', label: 'Mực', icon: <GiSquid />, color: '#ffc800ff', bgColor: '#FEF9C3' },
];

const priceRanges = [
  { id: 'all', label: 'Tất cả', min: 0, max: Infinity },
  { id: '0-50', label: 'Dưới 50.000đ', min: 0, max: 50000 },
  { id: '50-150', label: '50.000 - 150.000đ', min: 50000, max: 150000 },
  { id: '150+', label: 'Trên 150.000đ', min: 150000, max: Infinity },
];

const sortOptions = [
  { id: 'default', label: 'Sắp xếp' },
  { id: 'price-asc', label: 'Giá thấp đến cao' },
  { id: 'price-desc', label: 'Giá cao đến thấp' },
];

export default function ProductsPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [sort, setSort] = useState('default');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [showPriceMenu, setShowPriceMenu] = useState(false);

  const toolbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (router.isReady && router.query.category) {
      const catParam = Array.isArray(router.query.category)
        ? router.query.category[0]
        : router.query.category;

      const found = categoryList.find(
        c => c.id.toLowerCase() === catParam.toLowerCase() ||
          c.id.toLowerCase().replace(/ /g, '-') === catParam.toLowerCase()
      );
      if (found) {
        setActiveCategory(found.id);
      }
    }
  }, [router.isReady, router.query.category]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(event.target as Node)) {
        setShowPriceMenu(false);
        setShowSortMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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
              <p className="page-desc">Rau củ sạch và hải sản tươi sống được tuyển chọn mỗi ngày</p>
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
                      <span className="fi-icon" style={{ color: '#111827' }}><LayoutGrid size={17} /></span>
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
            </aside>

            {/* ══ MAIN CONTENT ══════════════════════════════════════════ */}
            <div className="products-main">

              {/* Toolbar */}
              <div className="products-toolbar">
                <p className="result-count">
                  <strong>{filtered.length}</strong> sản phẩm
                </p>

                <div className="toolbar-controls" ref={toolbarRef}>
                  {/* Khoảng giá dropdown (bên trái khung Mặc định) */}
                  <div className="dropdown-wrap">
                    <button
                      className={`sort-btn ${priceRange !== 'all' ? 'active-filter' : ''}`}
                      onClick={() => { setShowPriceMenu(v => !v); setShowSortMenu(false); }}
                      id="price-trigger"
                    >
                      <span>{priceRange === 'all' ? 'Mức giá' : selectedRange.label}</span>
                      <ChevronDown size={14} className={`sort-chevron ${showPriceMenu ? 'open' : ''}`} />
                    </button>
                    {showPriceMenu && (
                      <ul className="sort-menu">
                        {priceRanges.map(r => (
                          <li key={r.id}>
                            <button
                              className={`sort-option ${priceRange === r.id ? 'active' : ''}`}
                              onClick={() => { setPriceRange(r.id); setShowPriceMenu(false); }}
                            >
                              {r.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Sort dropdown (Khung Mặc định) */}
                  <div className="sort-wrap">
                    <button
                      className="sort-btn"
                      onClick={() => { setShowSortMenu(v => !v); setShowPriceMenu(false); }}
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
          background: #FEF2F2;
          border: none;
          border-radius: 50%;
          color: #EF4444;
          cursor: pointer;
          transition: var(--transition);
        }

        .sb-clear:hover {
          background: #FEE2E2;
          color: #DC2626;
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
          font-size: 1.1rem;
          width: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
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

        /* Toolbar Controls */
        .toolbar-controls {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .dropdown-wrap,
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

        .sort-btn.active-filter {
          border-color: #22C55E;
          color: #15803D;
          background: #F0FDF4;
          font-weight: 600;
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
