import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useToastStore } from '../store/toastStore';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const addItem    = useCartStore((s) => s.addItem);
  const items      = useCartStore((s) => s.items);
  const toggle     = useWishlistStore((s) => s.toggle);
  const isWished   = useWishlistStore((s) => s.has(product.id));
  const toast      = useToastStore((s) => s.show);
  const inCart     = items.some((i) => i.id === product.id);
  const discount   = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const reviewCount = product.numReviews ?? product.reviews?.length ?? 0;
  const [adding, setAdding] = useState(false);

  const handleAddToCart = () => {
    if (!product.inStock || adding) return;
    if (product.prescription) {
      toast(`${product.name} requires a prescription. Please upload your prescription first.`, 'info');
      return;
    }
    setAdding(true);
    addItem(product);
    toast(`${product.name} added to cart`, 'success');
    setTimeout(() => setAdding(false), 1200);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggle(product);
    toast(isWished ? 'Removed from wishlist' : 'Added to wishlist', isWished ? 'info' : 'success');
  };

  return (
    <article className="product-card" aria-label={product.name}>
      <Link to={`/products/${product.id}`} className="product-img-wrap" tabIndex={-1}>
        <div className="product-img-placeholder">
          <span className="product-icon-art" aria-hidden="true" />
          {discount > 0 && <span className="discount-badge" aria-label={`${discount}% off`}>{discount}% OFF</span>}
          {product.prescription && <span className="rx-badge" title="Prescription required">Rx</span>}
          {!product.inStock && <div className="out-of-stock-overlay" aria-label="Out of stock">Out of Stock</div>}
        </div>
      </Link>

      <button
        className={`wishlist-btn ${isWished ? 'wished' : ''}`}
        onClick={handleWishlist}
        aria-label={isWished ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={isWished}
      >
        {isWished ? '\u2665' : '\u2661'}
      </button>

      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <div className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
          <span className="stars" aria-hidden="true">
            {[1,2,3,4,5].map((n) => (
              <span key={n} style={{ color: n <= Math.floor(product.rating) ? '#f59e0b' : '#ddd' }}>{'\u2605'}</span>
            ))}
          </span>
          <span className="review-count">({reviewCount})</span>
        </div>
        <div className="product-price">
          <span className="price">{'\u20b9'}{product.price}</span>
          {product.mrp > product.price && <span className="mrp">{'\u20b9'}{product.mrp}</span>}
        </div>
        <button
          className={`add-cart-btn ${inCart ? 'in-cart' : ''} ${adding ? 'adding' : ''}`}
          disabled={!product.inStock}
          onClick={handleAddToCart}
          aria-label={inCart ? `${product.name} added to cart` : `Add ${product.name} to cart`}
        >
          {!product.inStock ? 'Out of Stock' : adding ? 'Adding...' : inCart ? '\u2713 Added' : '+ Add to Cart'}
        </button>
      </div>
    </article>
  );
}
