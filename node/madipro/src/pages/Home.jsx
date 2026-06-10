import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { productService } from '../services';
import './Home.css';

const categories = [
  { title: 'Medicines',     icon: 'capsule', cat: 'Medicines' },
  { title: 'Health Care',   icon: 'heart',   cat: 'Health Care' },
  { title: 'Personal Care', icon: 'care',    cat: 'Personal Care' },
  { title: 'Baby Care',     icon: 'baby',    cat: 'Baby Care' },
  { title: 'Devices',       icon: 'device',  cat: 'Devices' },
  { title: 'Wellness',      icon: 'leaf',    cat: 'Wellness' },
];

const serviceCards = [
  { title: 'Upload Prescription', text: 'Upload & get medicines delivered at home', icon: 'prescription' },
  { title: 'Order & Relax',       text: "We'll take care of the rest",              icon: 'scooter' },
  { title: 'Quick Delivery',      text: 'Fast & safe delivery to your doorstep',    icon: 'box' },
  { title: 'Customer Support',    text: 'We are here to help you 24/7',             icon: 'headset' },
];

function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="sk-img" />
      <div className="sk-body">
        <div className="sk-line sk-short" /><div className="sk-line sk-long" />
        <div className="sk-line sk-med" /><div className="sk-line sk-btn" />
      </div>
    </div>
  );
}

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    productService.getAll({ inStock: true, limit: 8 })
      .then((d) => setFeatured(d.products))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Hero />

      <section className="home-section">
        <div className="section-heading">
          <h2>Shop By Category</h2>
          <Link to="/products">View All</Link>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <Link to={`/products?category=${c.cat}`} className="category-card" key={c.title}>
              <span className={`category-art ${c.icon}`} />
              <h3>{c.title}</h3>
            </Link>
          ))}
        </div>
        <div className="service-grid">
          {serviceCards.map((card) => (
            <article className="service-card" key={card.title}>
              <span className={`service-art ${card.icon}`} />
              <div><h3>{card.title}</h3><p>{card.text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <h2>Featured Products</h2>
          <Link to="/products">View All</Link>
        </div>
        <div className="products-grid">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : featured.map((p) => <ProductCard key={p._id} product={{ ...p, id: p._id }} />)
          }
        </div>
      </section>

      <section className="promo-banner">
        <div className="promo-content">
          <h2>Upload Your Prescription</h2>
          <p>Get medicines delivered at your doorstep. Upload prescription and we&apos;ll handle the rest.</p>
          <Link to="/upload-prescription" className="promo-btn">Upload Now</Link>
        </div>
      </section>
    </div>
  );
}
