import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getFeatured, formatPrice } from '../data/seafood';
import SeafoodCard from '../components/SeafoodCard';
import './Home.css';

export default function Home() {
  const featured = getFeatured();
  const [count, setCount] = useState({ products: 0, origins: 0, rating: 0 });

  // Animate counters
  useEffect(() => {
    const duration = 1500;
    const targets = { products: 20, origins: 15, rating: 49 };
    const start = Date.now();

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount({
        products: Math.floor(ease * targets.products),
        origins: Math.floor(ease * targets.origins),
        rating: Math.floor(ease * targets.rating),
      });
      if (progress === 1) clearInterval(timer);
    }, 16);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="home" id="home-page">
      {/* Hero */}
      <section className="hero" id="hero-section">
        <div className="hero__bg-circles">
          <div className="hero__circle hero__circle--1" />
          <div className="hero__circle hero__circle--2" />
          <div className="hero__circle hero__circle--3" />
        </div>

        <div className="container hero__inner">
          <div className="hero__content">
            <div className="hero__badge">🌊 Hải sản tươi sống mỗi ngày</div>
            <h1 className="hero__title">
              Khám Phá<br />
              <span className="hero__title-accent">Thế Giới</span><br />
              Hải Sản
            </h1>
            <p className="hero__desc">
              Hơn 20 loại hải sản tươi sống, chất lượng cao từ khắp vùng biển Việt Nam.
              Đặc sản địa phương đến hải sản nhập khẩu cao cấp — tất cả trong một nơi.
            </p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn-primary" id="hero-cta-primary">
                🐟 Khám phá ngay
              </Link>
              <Link to="/about" className="btn btn-outline" id="hero-cta-secondary">
                Tìm hiểu thêm
              </Link>
            </div>

            {/* Stats */}
            <div className="hero__stats">
              <div className="hero__stat" id="stat-products">
                <span className="hero__stat-num">{count.products}+</span>
                <span className="hero__stat-label">Loại hải sản</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat" id="stat-origins">
                <span className="hero__stat-num">{count.origins}+</span>
                <span className="hero__stat-label">Vùng xuất xứ</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat" id="stat-rating">
                <span className="hero__stat-num">{(count.rating / 10).toFixed(1)}★</span>
                <span className="hero__stat-label">Đánh giá TB</span>
              </div>
            </div>
          </div>

          <div className="hero__visual" id="hero-visual">
            <div className="hero__visual-ring" />
            <div className="hero__visual-ring hero__visual-ring--2" />
            <div className="hero__emojis">
              {['🦞', '🐟', '🦐', '🦀', '🦑', '🦪', '🐠', '🐡'].map((e, i) => (
                <span
                  key={i}
                  className="hero__float-emoji"
                  style={{
                    '--delay': `${i * 0.4}s`,
                    '--angle': `${i * 45}deg`,
                    '--dist': `${130 + (i % 2) * 30}px`,
                  }}
                >{e}</span>
              ))}
              <div className="hero__center-emoji">🌊</div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="hero__wave">
          <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill="var(--color-bg)" />
          </svg>
        </div>
      </section>

      {/* Features */}
      <section className="section features" id="features-section">
        <div className="container">
          <div className="features__grid">
            {[
              { icon: '🌊', title: 'Tươi Sống 100%', desc: 'Hải sản được đánh bắt và vận chuyển trong ngày, đảm bảo độ tươi tối đa.' },
              { icon: '🚚', title: 'Giao Hàng Nhanh', desc: 'Giao hàng trong 2–4 giờ, bảo quản lạnh suốt quá trình vận chuyển.' },
              { icon: '✅', title: 'Chất Lượng Kiểm Định', desc: 'Tất cả sản phẩm qua kiểm định an toàn thực phẩm và đảm bảo nguồn gốc.' },
              { icon: '💎', title: 'Giá Tốt Nhất', desc: 'Giá trực tiếp từ ngư dân, không qua trung gian, tiết kiệm tối đa.' },
            ].map((f, i) => (
              <div key={i} className="feature-card glass" id={`feature-card-${i}`}>
                <div className="feature-card__icon">{f.icon}</div>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" id="featured-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">⭐ Nổi bật</div>
            <h2 className="section-title">Hải Sản Được Yêu Thích</h2>
            <p className="section-sub">Những loại hải sản được đánh giá cao nhất bởi hàng nghìn khách hàng</p>
          </div>

          <div className="products-grid" id="featured-products-grid">
            {featured.map((item, i) => (
              <SeafoodCard key={item.id} item={item} index={i} />
            ))}
          </div>

          <div className="section-cta">
            <Link to="/products" className="btn btn-primary" id="home-view-all-btn">
              🌊 Xem tất cả hải sản
            </Link>
          </div>
        </div>
      </section>

      {/* Categories section */}
      <section className="section categories-section" id="categories-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">🗂️ Danh mục</div>
            <h2 className="section-title">Khám Phá Theo Loại</h2>
          </div>
          <div className="categories-grid">
            {[
              { label: 'Cá', icon: '🐟', desc: '8 loại cá', color: '#00ffc8' },
              { label: 'Tôm', icon: '🦐', desc: '4 loại tôm', color: '#ff9f43' },
              { label: 'Cua - Ghẹ', icon: '🦀', desc: '2 loại cua, ghẹ', color: '#ff6b6b' },
              { label: 'Nhuyễn thể', icon: '🦪', desc: '6 loại', color: '#a29bfe' },
            ].map((cat, i) => (
              <Link
                key={i}
                to={`/products?cat=${encodeURIComponent(cat.label)}`}
                className="cat-card glass"
                id={`cat-card-${cat.label}`}
                style={{ '--cat-color': cat.color }}
              >
                <div className="cat-card__icon">{cat.icon}</div>
                <h3 className="cat-card__label">{cat.label}</h3>
                <p className="cat-card__desc">{cat.desc}</p>
                <span className="cat-card__arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner" id="cta-banner">
        <div className="container">
          <div className="cta-banner__inner glass">
            <div className="cta-banner__content">
              <h2 className="cta-banner__title">🦞 Sẵn sàng thưởng thức hải sản?</h2>
              <p className="cta-banner__sub">Đặt hàng ngay hôm nay và nhận ưu đãi giao hàng miễn phí cho đơn từ 500.000đ</p>
            </div>
            <Link to="/products" className="btn btn-primary cta-banner__btn" id="cta-banner-btn">
              Mua ngay
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
