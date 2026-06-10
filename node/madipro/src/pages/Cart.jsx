import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useToastStore } from '../store/toastStore';
import './Cart.css';

const COUPONS = { MEDI10: 10, FIRST20: 20, HEALTH15: 15 };

export default function Cart() {
  const { items, removeItem, updateQty, clearCart } = useCartStore();
  const toast = useToastStore((s) => s.show);
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');
  const [couponOk, setCouponOk] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const mrpTotal = items.reduce((sum, item) => sum + item.mrp * item.qty, 0);
  const savings = mrpTotal - subtotal;
  const couponAmt = Math.round((subtotal * discount) / 100);
  const delivery = subtotal > 499 ? 0 : 49;
  const total = subtotal - couponAmt + delivery;

  const handleRemove = (item) => {
    removeItem(item.id);
    toast(`${item.name} removed from cart`, 'info');
  };

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (COUPONS[code]) {
      setDiscount(COUPONS[code]);
      setCouponMsg(`Coupon applied! ${COUPONS[code]}% off`);
      setCouponOk(true);
      toast(`Coupon ${code} applied - ${COUPONS[code]}% off!`, 'success');
    } else {
      setDiscount(0);
      setCouponMsg('Invalid coupon code');
      setCouponOk(false);
    }
  };

  const removeCoupon = () => {
    setDiscount(0);
    setCoupon('');
    setCouponMsg('');
    setCouponOk(false);
  };

  if (items.length === 0) {
    return (
      <div className="empty-cart" role="status">
        <div className="empty-cart-icon" aria-hidden="true">{'\uD83D\uDED2'}</div>
        <h2>Your cart is empty</h2>
        <p>Add medicines and health products to your cart</p>
        <Link to="/products" className="shop-now-btn">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart <span>({items.length} item{items.length !== 1 ? 's' : ''})</span></h1>
        <button
          className="clear-cart-btn"
          onClick={() => {
            clearCart();
            toast('Cart cleared', 'info');
          }}
        >
          Clear Cart
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-img" aria-hidden="true">
                <span className="cart-item-art" />
              </div>
              <div className="cart-item-info">
                <span className="cart-item-brand">{item.brand}</span>
                <Link to={`/products/${item.id}`}><h3>{item.name}</h3></Link>
                <div className="cart-item-price">
                  <span className="price">{'\u20b9'}{item.price}</span>
                  {item.mrp > item.price && <span className="mrp">{'\u20b9'}{item.mrp}</span>}
                </div>
              </div>
              <div className="cart-item-controls">
                <div className="qty-control" role="group" aria-label={`Quantity for ${item.name}`}>
                  <button onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease quantity">
                    {'\u2212'}
                  </button>
                  <span aria-live="polite">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Increase quantity">
                    +
                  </button>
                </div>
                <span className="item-subtotal">{'\u20b9'}{item.price * item.qty}</span>
                <button className="remove-btn" onClick={() => handleRemove(item)} aria-label={`Remove ${item.name}`}>
                  {'\u2715'} Remove
                </button>
              </div>
            </div>
          ))}

          <div className="coupon-section">
            <h4>Have a coupon?</h4>
            {couponOk ? (
              <div className="coupon-applied">
                <span>{'\u2713'} Coupon <strong>{coupon.toUpperCase()}</strong> applied - {discount}% off</span>
                <button onClick={removeCoupon} className="remove-coupon-btn">Remove</button>
              </div>
            ) : (
              <div className="coupon-row">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={coupon}
                  onChange={(e) => {
                    setCoupon(e.target.value);
                    setCouponMsg('');
                  }}
                  aria-label="Coupon code"
                  onKeyDown={(e) => e.key === 'Enter' && applyCoupon()}
                />
                <button onClick={applyCoupon} className="apply-coupon-btn">Apply</button>
              </div>
            )}
            {couponMsg && (
              <p className={`coupon-msg ${couponOk ? 'ok' : 'err'}`} role="alert">{couponMsg}</p>
            )}
            <p className="coupon-hint">Try: MEDI10 {'\u2022'} FIRST20 {'\u2022'} HEALTH15</p>
          </div>
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>MRP Total</span><span>{'\u20b9'}{mrpTotal}</span></div>
          <div className="summary-row savings"><span>Product Discount</span><span>{'\u2212'}{'\u20b9'}{savings}</span></div>
          {couponAmt > 0 && (
            <div className="summary-row savings"><span>Coupon ({discount}%)</span><span>{'\u2212'}{'\u20b9'}{couponAmt}</span></div>
          )}
          <div className="summary-row">
            <span>Delivery</span>
            <span>{delivery === 0 ? <span className="free">FREE</span> : `\u20b9${delivery}`}</span>
          </div>
          {delivery > 0 && (
            <p className="free-delivery-hint">Add {'\u20b9'}{499 - subtotal} more for free delivery</p>
          )}
          <div className="summary-divider" />
          <div className="summary-row total"><span>Total</span><span>{'\u20b9'}{total}</span></div>
          {savings + couponAmt > 0 && (
            <p className="total-savings">You save {'\u20b9'}{savings + couponAmt} on this order!</p>
          )}
          <button className="checkout-btn" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
          <Link to="/products" className="continue-shopping">{'\u2190'} Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
