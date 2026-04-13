import { Link, NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Logo */}
        <Link to="/" className="navbar__logo" id="navbar-logo">
          <span className="navbar__logo-icon">🐟</span>
          <div>
            <span className="navbar__logo-title">SeaFood</span>
            <span className="navbar__logo-sub">Shop</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__nav" id="navbar-desktop-nav">
          <NavLink to="/" end className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`} id="nav-home">
            🏠 Trang chủ
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`} id="nav-products">
            🐠 Hải sản
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`} id="nav-about">
            ℹ️ Giới thiệu
          </NavLink>
        </nav>

        {/* CTA */}
        <Link to="/products" className="btn btn-primary navbar__cta" id="navbar-cta">
          Đặt hàng ngay
        </Link>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          id="navbar-hamburger"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`} id="navbar-mobile-menu">
        <NavLink to="/" end className="navbar__mobile-link" id="mobile-nav-home">🏠 Trang chủ</NavLink>
        <NavLink to="/products" className="navbar__mobile-link" id="mobile-nav-products">🐠 Hải sản</NavLink>
        <NavLink to="/about" className="navbar__mobile-link" id="mobile-nav-about">ℹ️ Giới thiệu</NavLink>
        <Link to="/products" className="btn btn-primary" style={{ margin: '8px 24px', justifyContent: 'center' }} id="mobile-nav-cta">
          Đặt hàng ngay
        </Link>
      </div>
    </header>
  );
}
