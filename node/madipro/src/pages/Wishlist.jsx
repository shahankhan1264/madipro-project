import { Link } from 'react-router-dom';
import { useWishlistStore } from '../store/wishlistStore';
import ProductCard from '../components/ProductCard';
import './Wishlist.css';

export default function Wishlist() {
  const items = useWishlistStore((s) => s.items);

  if (items.length === 0) {
    return (
      <div className="wishlist-empty" role="status">
        <div className="wishlist-empty-icon" aria-hidden="true">{'\u2661'}</div>
        <h2>Your wishlist is empty</h2>
        <p>Save products you love by clicking the heart icon</p>
        <Link to="/products" className="shop-now-btn">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <h1>My Wishlist <span>({items.length} item{items.length !== 1 ? 's' : ''})</span></h1>
      <div className="wishlist-grid">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
