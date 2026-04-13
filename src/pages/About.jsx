import { Link } from 'react-router-dom';
import './About.css';

export default function About() {
  return (
    <main className="about-page page-wrapper" id="about-page">
      {/* About Hero */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero__content">
            <span className="section-tag">ℹ️ Giới thiệu</span>
            <h1 className="about-hero__title">Câu Chuyện Của Chúng Tôi</h1>
            <p className="about-hero__sub">
              Mang hương vị biển cả tươi ngon nhất từ ngư dân đến bàn ăn của mọi gia đình Việt.
            </p>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Mission Section */}
        <section className="about-section glass" id="mission-section">
          <div className="about-section__grid">
            <div className="about-section__visual">
              <span className="about-section__emoji">🌊</span>
            </div>
            <div className="about-section__content">
              <h2 className="about-section__title">Sứ Mệnh</h2>
              <p className="about-section__text">
                Tại SeaFood Shop, chúng tôi tin rằng ai cũng xứng đáng được thưởng thức hải sản chất lượng cao. 
                Sứ mệnh của chúng tôi là minh bạch hóa nguồn gốc, đảm bảo chất lượng và hỗ trợ ngư dân Việt Nam 
                bằng cách kết nối trực tiếp họ với người tiêu dùng.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section about-values">
          <div className="section-header">
            <h2 className="section-title">Giá Trị Cốt Lõi</h2>
          </div>
          <div className="values-grid">
            {[
              { icon: '💎', title: 'Chất Lượng', desc: 'Chỉ những sản phẩm tốt nhất mới được chọn lựa.' },
              { icon: '🤝', title: 'Tận Tâm', desc: 'Phục vụ khách hàng như người thân trong gia đình.' },
              { icon: '🌍', title: 'Bền Vững', desc: 'Tôn trọng hệ sinh thái biển và khai thác có trách nhiệm.' },
              { icon: '🛡️', title: 'An Toàn', desc: 'Quy trình bảo quản nghiêm ngặt, đảm bảo vệ sinh ATTP.' }
            ].map((v, i) => (
              <div key={i} className="value-card glass" id={`value-card-${i}`}>
                <div className="value-card__icon">{v.icon}</div>
                <h3 className="value-card__title">{v.title}</h3>
                <p className="value-card__desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team/Contact Callout */}
        <section className="about-cta glass" id="about-cta">
          <h2 className="about-cta__title">Bạn muốn hợp tác?</h2>
          <p className="about-cta__text">
            Chúng tôi luôn chào đón các đối tác cung ứng hải sản sạch và các cộng tác viên đam mê ẩm thực biển.
          </p>
          <div className="about-cta__btns">
            <a href="mailto:contact@seafoodshop.vn" className="btn btn-primary" id="about-mail-btn">📧 Gửi Email</a>
            <a href="tel:19001234" className="btn btn-outline" id="about-tel-btn">📞 Gọi ngay</a>
          </div>
        </section>
      </div>
    </main>
  );
}
