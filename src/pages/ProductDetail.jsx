import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { getById, formatPrice } from '../data/seafood';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = getById(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!item) {
    return (
      <div className="detail-notfound page-wrapper" id="detail-notfound">
        <div className="container">
          <div className="detail-notfound__inner">
            <span className="detail-notfound__icon">🌊</span>
            <h2>Không tìm thấy sản phẩm</h2>
            <p>Sản phẩm này không tồn tại hoặc đã bị xóa.</p>
            <Link to="/products" className="btn btn-primary" id="notfound-back-btn">Quay lại danh sách</Link>
          </div>
        </div>
      </div>
    );
  }

  const categoryColor = {
    'Cá': '#00ffc8', 'Tôm': '#ff9f43',
    'Cua - Ghẹ': '#ff6b6b', 'Nhuyễn thể': '#a29bfe',
  };
  const color = categoryColor[item.category] || '#00c6ff';

  const ratingStars = (r) => '★'.repeat(Math.floor(r)) + (r % 1 ? '½' : '') + '☆'.repeat(5 - Math.ceil(r));

  return (
    <main className="detail-page page-wrapper" id="detail-page">
      {/* Breadcrumb */}
      <div className="detail-breadcrumb" id="detail-breadcrumb">
        <div className="container">
          <div className="detail-breadcrumb__inner">
            <Link to="/" id="breadcrumb-home">Trang chủ</Link>
            <span>/</span>
            <Link to="/products" id="breadcrumb-products">Hải sản</Link>
            <span>/</span>
            <span className="detail-breadcrumb__current">{item.name}</span>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="detail-grid">
          {/* Left - Visual */}
          <div className="detail-visual" id="detail-visual">
            <div className="detail-visual__card glass" style={{ '--accent': color }}>
              <div className="detail-visual__glow" style={{ background: color }} />
              <div className="detail-visual__emoji">{item.emoji}</div>

              <div className="detail-visual__badges">
                <span className="detail-badge" style={{ color, borderColor: color + '44', background: color + '14' }}>
                  {item.category}
                </span>
                {item.featured && <span className="detail-badge--gold">⭐ Sản phẩm nổi bật</span>}
                {!item.inStock && <span className="detail-badge--out">❌ Hết hàng</span>}
              </div>

              {/* Nutrition card */}
              <div className="nutrition-box">
                <h4 className="nutrition-box__title">🥗 Dinh dưỡng (per 100g)</h4>
                <div className="nutrition-box__grid">
                  {Object.entries(item.nutrition).map(([k, v]) => (
                    <div key={k} className="nutrition-item">
                      <span className="nutrition-item__val">{v}</span>
                      <span className="nutrition-item__key">{nutriLabel(k)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Info */}
          <div className="detail-info" id="detail-info">
            <div className="detail-info__header">
              <h1 className="detail-info__name">{item.name}</h1>
              <p className="detail-info__name-en">{item.nameEn}</p>
            </div>

            {/* Rating */}
            <div className="detail-rating" id="detail-rating">
              <span className="detail-rating__stars">{ratingStars(item.rating)}</span>
              <span className="detail-rating__num">{item.rating}/5.0</span>
              <span className="detail-rating__reviews">({item.reviews} đánh giá)</span>
            </div>

            {/* Price */}
            <div className="detail-price-box glass" id="detail-price-box">
              <div className="detail-price">
                <span className="detail-price__label">Giá bán</span>
                <span className="detail-price__val">{formatPrice(item.price)}</span>
                <span className="detail-price__unit">/{item.unit}</span>
              </div>
              <div className={`detail-stock ${item.inStock ? 'detail-stock--in' : 'detail-stock--out'}`}>
                {item.inStock ? '✅ Còn hàng' : '❌ Hết hàng'}
              </div>
            </div>

            {/* Description */}
            <div className="detail-section">
              <h3 className="detail-section__title">📝 Mô tả</h3>
              <p className="detail-section__text">{item.description}</p>
            </div>

            {/* Info grid */}
            <div className="detail-meta" id="detail-meta">
              <div className="detail-meta__item">
                <span className="detail-meta__label">📍 Xuất xứ</span>
                <span className="detail-meta__val">{item.origin}</span>
              </div>
              <div className="detail-meta__item">
                <span className="detail-meta__label">📅 Mùa vụ</span>
                <span className="detail-meta__val">{item.season}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="detail-section">
              <h3 className="detail-section__title">🏷️ Đặc điểm</h3>
              <div className="detail-tags" id="detail-tags">
                {item.tags.map(tag => (
                  <span key={tag} className="detail-tag">{tag}</span>
                ))}
              </div>
            </div>

            {/* Cooking methods */}
            <div className="detail-section">
              <h3 className="detail-section__title">🍳 Cách chế biến</h3>
              <div className="detail-cook-methods" id="detail-cook-methods">
                {item.cookingMethods.map(m => (
                  <span key={m} className="detail-cook">{m}</span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="detail-cta" id="detail-cta">
              <button
                className={`btn btn-primary detail-cta__buy ${!item.inStock ? 'detail-cta__buy--disabled' : ''}`}
                disabled={!item.inStock}
                id="detail-order-btn"
              >
                {item.inStock ? '🛒 Thêm vào giỏ hàng' : '😔 Hết hàng'}
              </button>
              <button
                className="btn btn-outline"
                onClick={() => navigate(-1)}
                id="detail-back-btn"
              >
                ← Quay lại
              </button>
            </div>
          </div>
        </div>

        {/* Related hint */}
        <div className="detail-explore" id="detail-explore">
          <h3 className="detail-explore__title">🌊 Khám phá thêm hải sản cùng loại</h3>
          <Link to={`/products?cat=${encodeURIComponent(item.category)}`} className="btn btn-outline" id="detail-explore-btn">
            Xem tất cả {item.category} →
          </Link>
        </div>
      </div>
    </main>
  );
}

function nutriLabel(key) {
  const labels = { protein: 'Protein', fat: 'Chất béo', calories: 'Calories', omega3: 'Omega-3' };
  return labels[key] || key;
}
