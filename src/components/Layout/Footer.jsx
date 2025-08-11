import { Link } from "react-router-dom"
import "./Footer.css"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">MarketPlace</h3>
            <p className="footer-description">
              Eng yaxshi mahsulotlarni eng qulay narxlarda. Bizning onlayn do'konimizda har qanday ehtiyojingiz uchun
              mahsulot toping.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">
                📘
              </a>
              <a href="#" className="social-link">
                📷
              </a>
              <a href="#" className="social-link">
                🐦
              </a>
              <a href="#" className="social-link">
                📺
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Tez havolalar</h4>
            <ul className="footer-links">
              <li>
                <Link to="/products">Mahsulotlar</Link>
              </li>
              <li>
                <Link to="/categories">Kategoriyalar</Link>
              </li>
              <li>
                <Link to="/about">Biz haqimizda</Link>
              </li>
              <li>
                <Link to="/contact">Aloqa</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Mijozlar uchun</h4>
            <ul className="footer-links">
              <li>
                <Link to="/help">Yordam</Link>
              </li>
              <li>
                <Link to="/shipping">Yetkazib berish</Link>
              </li>
              <li>
                <Link to="/returns">Qaytarish</Link>
              </li>
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Aloqa ma'lumotlari</h4>
            <div className="contact-info">
              <p>📞 +998 90 123 45 67</p>
              <p>✉️ info@marketplace.uz</p>
              <p>📍 Toshkent, O'zbekiston</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 MarketPlace. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
