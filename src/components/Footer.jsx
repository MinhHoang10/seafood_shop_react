import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__wave">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="rgba(7,20,40,0.8)" />
        </svg>
      </div>

      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span>🐟</span>
              <span>SeaFood Shop</span>
            </div>
            <p className="footer__desc">
              Khám phá thế giới hải sản phong phú — tươi sống, chất lượng cao, giao hàng tận nơi trên toàn quốc.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social" id="footer-facebook" title="Facebook">📘</a>
              <a href="#" className="footer__social" id="footer-instagram" title="Instagram">📸</a>
              <a href="#" className="footer__social" id="footer-zalo" title="Zalo">💬</a>
            </div>
          </div>

          {/* Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Danh mục</h4>
            <Link to="/products" className="footer__link" id="footer-link-all">🌊 Tất cả hải sản</Link>
            <Link to="/products?cat=Cá" className="footer__link" id="footer-link-fish">🐟 Các loại cá</Link>
            <Link to="/products?cat=Tôm" className="footer__link" id="footer-link-shrimp">🦐 Tôm</Link>
            <Link to="/products?cat=Cua - Ghẹ" className="footer__link" id="footer-link-crab">🦀 Cua - Ghẹ</Link>
            <Link to="/products?cat=Nhuyễn thể" className="footer__link" id="footer-link-mollusk">🦪 Nhuyễn thể</Link>
          </div>

          {/* Info */}
          <div className="footer__col">
            <h4 className="footer__col-title">Thông tin</h4>
            <Link to="/about" className="footer__link" id="footer-link-about">ℹ️ Giới thiệu</Link>
            <a href="#" className="footer__link" id="footer-link-policy">📋 Chính sách bảo mật</a>
            <a href="#" className="footer__link" id="footer-link-shipping">🚚 Chính sách vận chuyển</a>
            <a href="#" className="footer__link" id="footer-link-contact">📞 Liên hệ</a>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Liên hệ</h4>
            <p className="footer__contact-item">📍 123 Đường Biển Xanh, Q.1, TP.HCM</p>
            <p className="footer__contact-item">📞 1900 1234 (6h - 22h)</p>
            <p className="footer__contact-item">📧 info@seafoodshop.vn</p>
            <div className="footer__badge">
              <span>✅ Đảm bảo tươi sống</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2025 SeaFood Shop. Made with 💙 for seafood lovers.</p>
          <p className="footer__bottom-right">🐟 Hải sản tươi mỗi ngày 🦐</p>
        </div>
      </div>
    </footer>
  );
}
