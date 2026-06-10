import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link className="brand" to="/">
            <span className="brand-mark">+</span>
            <span>
              <span className="brand-name">madi<span>pro</span></span>
              <span className="brand-subtitle">Medical Store</span>
            </span>
          </Link>
          <p>Your trusted online pharmacy. Order medicines and health products with fast delivery at your doorstep.</p>
          <div className="social-links">
            <a href="/" aria-label="Facebook">f</a>
            <a href="/" aria-label="Instagram">in</a>
            <a href="/" aria-label="Twitter">tw</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/products">All Products</Link>
          <Link to="/upload-prescription">Upload Prescription</Link>
          <Link to="/orders">Track Order</Link>
        </div>

        <div className="footer-col">
          <h4>Categories</h4>
          <Link to="/products?category=Medicines">Medicines</Link>
          <Link to="/products?category=Health Care">Health Care</Link>
          <Link to="/products?category=Personal Care">Personal Care</Link>
          <Link to="/products?category=Baby Care">Baby Care</Link>
          <Link to="/products?category=Devices">Devices</Link>
          <Link to="/products?category=Wellness">Wellness</Link>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>📞 1800-123-4567</p>
          <p>✉️ support@madipro.com</p>
          <p>🕐 Mon–Sat, 9am–6pm</p>
          <h4 style={{ marginTop: '18px' }}>We Accept</h4>
          <div className="payment-badges">
            <span>UPI</span>
            <span>Card</span>
            <span>COD</span>
            <span>Net Banking</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} madipro Medical Store. All rights reserved.</p>
        <div>
          <a href="/">Privacy Policy</a>
          <a href="/">Terms of Service</a>
          <a href="/">Refund Policy</a>
        </div>
      </div>
    </footer>
  );
}
