import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import seafoodData from '../data/seafood';
import SeafoodCard from '../components/SeafoodCard';
import FilterBar from '../components/FilterBar';
import './Products.css';

export default function Products() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'Tất cả';

  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filtered = useMemo(() => {
    let result = seafoodData;

    // Filter by category
    if (activeCategory !== 'Tất cả') {
      result = result.filter(s => s.category === activeCategory);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.origin.toLowerCase().includes(q) ||
        s.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === 'price-asc')  result = [...result].sort((a,b) => a.price - b.price);
    if (sortBy === 'price-desc') result = [...result].sort((a,b) => b.price - a.price);
    if (sortBy === 'rating')     result = [...result].sort((a,b) => b.rating - a.rating);
    if (sortBy === 'reviews')    result = [...result].sort((a,b) => b.reviews - a.reviews);

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <main className="products-page page-wrapper" id="products-page">
      {/* Page header */}
      <div className="products-hero">
        <div className="products-hero__bg" />
        <div className="container">
          <div className="products-hero__content">
            <span className="section-tag">🌊 Danh sách</span>
            <h1 className="products-hero__title">Tất Cả Hải Sản</h1>
            <p className="products-hero__sub">
              Khám phá {seafoodData.length}+ loại hải sản tươi sống từ khắp vùng biển Việt Nam và thế giới
            </p>
          </div>
        </div>
      </div>

      <div className="container products-body">
        {/* Toolbar */}
        <div className="products-toolbar">
          <FilterBar
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            resultCount={filtered.length}
          />

          {/* Sort */}
          <div className="products-sort" id="products-sort">
            <label className="products-sort__label" htmlFor="sort-select">Sắp xếp:</label>
            <select
              id="sort-select"
              className="products-sort__select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="default">Mặc định</option>
              <option value="price-asc">Giá tăng dần</option>
              <option value="price-desc">Giá giảm dần</option>
              <option value="rating">Đánh giá cao nhất</option>
              <option value="reviews">Nhiều đánh giá nhất</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="products-grid" id="products-grid">
            {filtered.map((item, i) => (
              <SeafoodCard key={item.id} item={item} index={i} />
            ))}
          </div>
        ) : (
          <div className="products-empty" id="products-empty">
            <div className="products-empty__icon">🔍</div>
            <h3>Không tìm thấy kết quả</h3>
            <p>Thử tìm kiếm với từ khóa khác hoặc chọn danh mục khác</p>
            <button
              className="btn btn-outline"
              id="products-reset-btn"
              onClick={() => { setSearchQuery(''); setActiveCategory('Tất cả'); }}
            >
              Xem tất cả
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
