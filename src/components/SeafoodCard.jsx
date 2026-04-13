import { Link } from 'react-router-dom';
import { formatPrice } from '../data/seafood';
import './SeafoodCard.css';

export default function SeafoodCard({ item, index = 0 }) {
  const ratingStars = (rating) => {
    return '★'.repeat(Math.floor(rating)) + (rating % 1 ? '½' : '');
  };

  const categoryColor = {
    'Cá': '#00ffc8',
    'Tôm': '#ff9f43',
    'Cua - Ghẹ': '#ff6b6b',
    'Nhuyễn thể': '#a29bfe',
  };

  const color = categoryColor[item.category] || '#00c6ff';

  return (
    <article
      className="seafood-card"
      style={{ animationDelay: `${index * 0.08}s`, '--accent': color }}
      id={`seafood-card-${item.id}`}
    >
      {/* Top badges */}
      <div className="seafood-card__badges">
        <span className="seafood-card__category" style={{ color, borderColor: color + '44', background: color + '14' }}>
          {item.category}
        </span>
        {item.featured && (
          <span className="seafood-card__featured">⭐ Nổi bật</span>
        )}
        {!item.inStock && (
          <span className="seafood-card__out">Hết hàng</span>
        )}
      </div>

      {/* Emoji display */}
      <div className="seafood-card__img-wrap">
        <div className="seafood-card__emoji">{item.emoji}</div>
        <div className="seafood-card__glow" style={{ background: color }} />
      </div>

      {/* Content */}
      <div className="seafood-card__body">
        <h3 className="seafood-card__name">{item.name}</h3>
        <p className="seafood-card__name-en">{item.nameEn}</p>

        <p className="seafood-card__origin">📍 {item.origin}</p>

        <p className="seafood-card__desc">{item.description.slice(0, 90)}...</p>

        {/* Tags */}
        <div className="seafood-card__tags">
          {item.tags.slice(0, 2).map(tag => (
            <span key={tag} className="seafood-card__tag">{tag}</span>
          ))}
        </div>

        {/* Rating */}
        <div className="seafood-card__rating">
          <span className="seafood-card__stars">{ratingStars(item.rating)}</span>
          <span className="seafood-card__rating-num">{item.rating}</span>
          <span className="seafood-card__reviews">({item.reviews} đánh giá)</span>
        </div>

        {/* Price & CTA */}
        <div className="seafood-card__footer">
          <div>
            <span className="seafood-card__price">{formatPrice(item.price)}</span>
            <span className="seafood-card__unit">/{item.unit}</span>
          </div>
          <Link
            to={`/products/${item.id}`}
            className={`btn seafood-card__btn ${!item.inStock ? 'seafood-card__btn--disabled' : ''}`}
            id={`card-detail-btn-${item.id}`}
          >
            {item.inStock ? 'Xem chi tiết' : 'Hết hàng'}
          </Link>
        </div>
      </div>
    </article>
  );
}
