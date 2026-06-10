import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useToastStore } from '../store/toastStore';
import { orderService, couponService } from '../services';
import './Checkout.css';

const STEPS = ['Delivery', 'Payment', 'Confirm'];

export default function Checkout() {
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ name: '', phone: '', pincode: '', address: '', city: '', state: '' });
  const [payMethod, setPayMethod] = useState('cod');
  const [couponCode, setCouponCode] = useState('');
  const [couponData, setCouponData] = useState(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponMsg, setCouponMsg] = useState('');
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const { items, clearCart } = useCartStore();
  const toast = useToastStore((s) => s.show);
  const navigate = useNavigate();

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal > 499 ? 0 : 49;
  const couponAmt = couponData ? Math.round((subtotal * couponData.discount) / 100) : 0;
  const grandTotal = subtotal - couponAmt + delivery;

  const validateCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    setCouponMsg('');
    try {
      const data = await couponService.validate(couponCode, subtotal);
      setCouponData(data.coupon);
      setCouponMsg(`✓ ${data.coupon.discount}% off applied!`);
      toast(`Coupon applied - ${data.coupon.discount}% off`, 'success');
    } catch (err) {
      setCouponData(null);
      setCouponMsg(err.message || 'Invalid coupon');
    } finally {
      setCouponLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!items.length) {
      toast('Your cart is empty', 'error');
      return;
    }
    setPlacing(true);
    try {
      const orderPayload = {
        items: items.map((item) => ({ product: item.id || item._id, qty: item.qty })),
        deliveryAddress: address,
        paymentMethod: payMethod,
        ...(couponData && { couponCode: couponCode.toUpperCase() }),
      };
      const data = await orderService.place(orderPayload);
      setOrderId(data.order._id);
      clearCart();
      setPlaced(true);
      setTimeout(() => navigate('/orders'), 3000);
    } catch (err) {
      toast(err.message || 'Failed to place order', 'error');
    } finally {
      setPlacing(false);
    }
  };

  if (placed) {
    return (
      <div className="order-success">
        <div className="success-icon">✓</div>
        <h2>Order Placed Successfully!</h2>
        <p>Order ID: <strong>#{orderId.slice(-8).toUpperCase()}</strong></p>
        <p>You'll receive a confirmation shortly.</p>
        <p className="redirect-msg">Redirecting to orders...</p>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-steps">
        {STEPS.map((label, index) => (
          <div key={label} className={`step ${index === step ? 'active' : ''} ${index < step ? 'done' : ''}`}>
            <span className="step-num">{index < step ? '✓' : index + 1}</span>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="checkout-layout">
        <div className="checkout-form">
          {step === 0 && (
            <div className="form-section">
              <h3>Delivery Address</h3>
              {['name', 'phone', 'address', 'city', 'state', 'pincode'].map((field) => (
                <div className="form-group" key={field}>
                  <label htmlFor={`co-${field}`}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                  <input
                    id={`co-${field}`}
                    type={field === 'phone' || field === 'pincode' ? 'tel' : 'text'}
                    placeholder={`Enter ${field}`}
                    value={address[field]}
                    onChange={(e) => setAddress({ ...address, [field]: e.target.value })}
                  />
                </div>
              ))}
              <button
                className="next-btn"
                onClick={() => setStep(1)}
                disabled={!address.name || !address.phone || !address.address || !address.city}
              >
                Continue to Payment
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="form-section">
              <h3>Payment Method</h3>
              {[
                { value: 'cod', label: 'Cash on Delivery', desc: 'Pay when your order arrives' },
                { value: 'upi', label: 'UPI', desc: 'GPay, PhonePe, Paytm' },
                { value: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay' },
                { value: 'netbanking', label: 'Net Banking', desc: 'All major banks supported' },
              ].map((method) => (
                <label key={method.value} className={`payment-option ${payMethod === method.value ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="pay"
                    value={method.value}
                    checked={payMethod === method.value}
                    onChange={() => setPayMethod(method.value)}
                  />
                  <div><strong>{method.label}</strong><span>{method.desc}</span></div>
                </label>
              ))}

              <div className="coupon-row" style={{ marginTop: 20 }}>
                <input
                  type="text"
                  placeholder="Coupon code"
                  value={couponCode}
                  onChange={(e) => {
                    setCouponCode(e.target.value);
                    setCouponMsg('');
                    setCouponData(null);
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && validateCoupon()}
                  aria-label="Coupon code"
                />
                <button onClick={validateCoupon} className="apply-coupon-btn" disabled={couponLoading}>
                  {couponLoading ? '...' : 'Apply'}
                </button>
              </div>
              {couponMsg && <p className={`coupon-msg ${couponData ? 'ok' : 'err'}`} role="alert">{couponMsg}</p>}

              <div className="step-btns">
                <button className="back-btn" onClick={() => setStep(0)}>← Back</button>
                <button className="next-btn" onClick={() => setStep(2)}>Review Order</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="form-section">
              <h3>Order Review</h3>
              <div className="review-address">
                <strong>Delivering to:</strong>
                <p>{address.name} • {address.phone}</p>
                <p>{address.address}, {address.city}, {address.state} — {address.pincode}</p>
              </div>
              <div className="review-items">
                {items.map((item) => (
                  <div key={item.id || item._id} className="review-item">
                    <span>{item.name}</span>
                    <span>x{item.qty}</span>
                    <span>₹{item.price * item.qty}</span>
                  </div>
                ))}
              </div>
              <div className="step-btns">
                <button className="back-btn" onClick={() => setStep(1)}>← Back</button>
                <button className="place-order-btn" onClick={handlePlaceOrder} disabled={placing}>
                  {placing ? 'Placing...' : `Place Order • ₹${grandTotal}`}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="checkout-summary">
          <h3>Price Details</h3>
          <div className="summary-row"><span>Items ({items.reduce((sum, item) => sum + item.qty, 0)})</span><span>₹{subtotal}</span></div>
          {couponAmt > 0 && <div className="summary-row savings"><span>Coupon ({couponData?.discount}%)</span><span>−₹{couponAmt}</span></div>}
          <div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? <span className="free">FREE</span> : `₹${delivery}`}</span></div>
          <div className="summary-divider" />
          <div className="summary-row total"><span>Total Amount</span><span>₹{grandTotal}</span></div>
        </div>
      </div>
    </div>
  );
}
