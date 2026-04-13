import { categories } from '../data/seafood';
import './FilterBar.css';

export default function FilterBar({ activeCategory, onCategoryChange, searchQuery, onSearchChange, resultCount }) {
  return (
    <div className="filterbar" id="filterbar">
      {/* Search input */}
      <div className="filterbar__search-wrap">
        <span className="filterbar__search-icon">🔍</span>
        <input
          id="filterbar-search"
          type="text"
          className="filterbar__search"
          placeholder="Tìm kiếm hải sản..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button className="filterbar__clear" onClick={() => onSearchChange('')} id="filterbar-clear">✕</button>
        )}
      </div>

      {/* Category pills */}
      <div className="filterbar__cats" id="filterbar-categories">
        {categories.map(cat => (
          <button
            key={cat}
            id={`filter-cat-${cat.replace(/\s/g, '-')}`}
            className={`filterbar__cat ${activeCategory === cat ? 'filterbar__cat--active' : ''}`}
            onClick={() => onCategoryChange(cat)}
          >
            {catIcon(cat)} {cat}
          </button>
        ))}
      </div>

      {/* Result count */}
      {resultCount !== undefined && (
        <p className="filterbar__count" id="filterbar-count">
          Tìm thấy <strong>{resultCount}</strong> loại hải sản
        </p>
      )}
    </div>
  );
}

function catIcon(cat) {
  const icons = { 'Tất cả': '🌊', 'Cá': '🐟', 'Tôm': '🦐', 'Cua - Ghẹ': '🦀', 'Nhuyễn thể': '🦪' };
  return icons[cat] || '🐠';
}
