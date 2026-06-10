import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useToastStore } from '../store/toastStore';
import { useAuthStore } from '../store/authStore';
import { productService } from '../services';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

const API_ROOT = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');

function SkeletonDetail() {
  return (
    <div className="detail-skeleton" aria-hidden="true">
      <div className="sk-img-lg" />
      <div className="sk-info">
        {[80, 200, 120, 60, 100, 160].map((w, i) => (
          <div key={i} className="sk-line" style={{ width: w }} />
        ))}
      </div>
    </div>
  );
}

function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="star-picker" role="radiogroup" aria-label="Rating">
      {[1,2,3,4,5].map((n) => (
        <button key={n} type="button"
          className={`star-btn ${n <= (hover || value) ? 'lit' : ''}`}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)}
          aria-label={`${n} star${n > 1 ? 's' : ''}`} aria-pressed={n === value}>
          &#9733;
        </button>
      ))}
    </div>
  );
}

export default function ProductDetail() {
  const { id }   = useParams();
  const addItem  = useCartStore((s) => s.addItem);
  const items    = useCartStore((s) => s.items);
  const toggle   = useWishlistStore((s) => s.toggle);
  const isWished = useWishlistStore((s) => s.has(id));
  const toast    = useToastStore((s) => s.show);
  const { user } = useAuthStore();

  const [product, setProduct]     = useState(null);
  const [related, setRelated]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [qty, setQty]             = useState(1);
  const [added, setAdded]         = useState(false);
  const [reviews, setReviews]     = useState([]);
  const [newReview, setNewReview] = useState({ rating: 0, comment: '' });
  const [reviewErr, setReviewErr] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true); setError('');
      try {
        const data = await productService.getOne(id);
        setProduct(data.product);
        setReviews(data.product.reviews || []);
        // fetch related
        const rel = await productService.getAll({ category: data.product.category, limit: 4 });
        setRelated(rel.products.filter((p) => p._id !== id).slice(0, 4));
      } catch (err) {
        setError(err.message || 'Product not found');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <div className="detail-page"><SkeletonDetail /></div>;
  if (error)   return <div className="not-found-page"><h2>{error}</h2><Link to="/products">Back to Products</Link></div>;
  if (!product) return null;

  const inCart   = items.some((i) => i.id === product._id);
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '0.0';

  const handleAddToCart = () => {
    if (product.prescription) {
      toast(`${product.name} requires a prescription. Please upload your prescription first.`, 'info');
      return;
    }
    for (let i = 0; i < qty; i++) addItem({ ...product, id: product._id });
    setAdded(true);
    toast(`${product.name} added to cart`, 'success');
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlist = () => {
    toggle({ ...product, id: product._id });
    toast(isWished ? 'Removed from wishlist' : 'Saved to wishlist', isWished ? 'info' : 'success');
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) return setReviewErr('Please login to submit a review');
    if (!newReview.rating) return setReviewErr('Please select a rating');
    if (!newReview.comment.trim()) return setReviewErr('Please write a comment');
    setSubmitting(true);
    try {
      await productService.addReview(id, newReview);
      setReviews([{ _id: Date.now(), name: user.name, rating: newReview.rating, createdAt: new Date().toISOString(), comment: newReview.comment }, ...reviews]);
      setNewReview({ rating: 0, comment: '' });
      setReviewErr('');
      toast('Review submitted!', 'success');
    } catch (err) {
      setReviewErr(err.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="detail-page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link> <span aria-hidden="true"> / </span>
        <Link to="/products">Products</Link> <span aria-hidden="true"> / </span>
        <Link to={`/products?category=${product.category}`}>{product.category}</Link> <span aria-hidden="true"> / </span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="detail-grid">
        <div className="detail-img-wrap">
          <div className="detail-img-placeholder" aria-label={`Image of ${product.name}`}>
            {product.image
              ? <img src={`${API_ROOT}/uploads/${product.image}`} alt={product.name} className="detail-real-img" />
              : <span className="detail-img-art" aria-hidden="true" />
            }
          </div>
          {discount > 0 && <span className="detail-discount">{discount}% OFF</span>}
          {product.prescription && <div className="rx-notice" role="note">&#9888; Prescription Required</div>}
        </div>

        <div className="detail-info">
          <span className="detail-brand">{product.brand}</span>
          <h1 className="detail-name">{product.name}</h1>

          <div className="detail-rating" aria-label={`Rated ${avgRating} out of 5`}>
            <span className="stars" aria-hidden="true">
              {[1,2,3,4,5].map((n) => <span key={n} style={{ color: n <= Math.round(+avgRating) ? '#f59e0b' : '#ddd' }}>&#9733;</span>)}
            </span>
            <span>{avgRating} &bull; {reviews.length} reviews</span>
          </div>

          <div className="detail-price-row">
            <span className="detail-price">&#8377;{product.price}</span>
            {product.mrp > product.price && <span className="detail-mrp">&#8377;{product.mrp}</span>}
            {discount > 0 && <span className="detail-save">Save &#8377;{product.mrp - product.price}</span>}
          </div>

          <div className="detail-stock">
            {product.inStock ? <span className="in-stock">&#10003; In Stock</span> : <span className="out-stock">&#10007; Out of Stock</span>}
          </div>

          <p className="detail-desc">{product.description}</p>
          {product.dosage && <div className="detail-dosage"><strong>Dosage:</strong> {product.dosage}</div>}

          <div className="detail-actions">
            <div className="qty-control" role="group" aria-label="Quantity">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">&#8722;</button>
              <span aria-live="polite">{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase">+</button>
            </div>
            <button className={`detail-add-btn ${added ? 'added' : ''}`} disabled={!product.inStock} onClick={handleAddToCart}>
              {added ? '✓ Added!' : inCart ? 'Add More' : 'Add to Cart'}
            </button>
            <Link to="/cart" className="detail-buy-btn">Buy Now</Link>
            <button className={`detail-wish-btn ${isWished ? 'wished' : ''}`} onClick={handleWishlist}
              aria-label={isWished ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={isWished}>
              {isWished ? '♥' : '♡'}
            </button>
          </div>

          <div className="detail-badges">
            <span>&#128737; 100% Genuine</span>
            <span>&#128666; Fast Delivery</span>
            <span>&#8617; Easy Returns</span>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="reviews-section" aria-labelledby="reviews-heading">
        <h2 id="reviews-heading">Customer Reviews</h2>
        <div className="reviews-summary">
          <div className="avg-rating">
            <span className="avg-num">{avgRating}</span>
            <div className="avg-stars" aria-hidden="true">
              {[1,2,3,4,5].map((n) => <span key={n} style={{ color: n <= Math.round(+avgRating) ? '#f59e0b' : '#ddd' }}>&#9733;</span>)}
            </div>
            <span className="avg-count">{reviews.length} reviews</span>
          </div>
          <div className="rating-bars">
            {[5,4,3,2,1].map((star) => {
              const count = reviews.filter((r) => r.rating === star).length;
              const pct   = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
              return (
                <div key={star} className="rating-bar-row">
                  <span>{star} &#9733;</span>
                  <div className="rating-bar-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                    <div className="rating-bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span>{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="reviews-list">
          {reviews.map((r) => (
            <div key={r._id} className="review-card">
              <div className="review-header">
                <div className="reviewer-avatar" aria-hidden="true">{r.name?.[0]}</div>
                <div><strong>{r.name}</strong><span className="review-date">{new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span></div>
                <div className="review-stars">
                  {[1,2,3,4,5].map((n) => <span key={n} style={{ color: n <= r.rating ? '#f59e0b' : '#ddd' }}>&#9733;</span>)}
                </div>
              </div>
              <p className="review-comment">{r.comment}</p>
            </div>
          ))}
        </div>

        <div className="write-review">
          <h3>Write a Review</h3>
          {!user && <p className="review-login-note"><Link to="/login">Login</Link> to submit a review</p>}
          <form onSubmit={submitReview} noValidate>
            <div className="form-group">
              <label>Your Rating</label>
              <StarRating value={newReview.rating} onChange={(v) => setNewReview({ ...newReview, rating: v })} />
            </div>
            <div className="form-group">
              <label htmlFor="review-comment">Your Review</label>
              <textarea id="review-comment" rows={4} placeholder="Share your experience..."
                value={newReview.comment} onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })} disabled={!user} />
            </div>
            {reviewErr && <p className="review-err" role="alert">{reviewErr}</p>}
            <button type="submit" className="submit-review-btn" disabled={!user || submitting}>
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        </div>
      </section>

      {related.length > 0 && (
        <section className="related-section" aria-labelledby="related-heading">
          <h2 id="related-heading">Related Products</h2>
          <div className="related-grid">
            {related.map((p) => <ProductCard key={p._id} product={{ ...p, id: p._id }} />)}
          </div>
        </section>
      )}
    </div>
  );
}
