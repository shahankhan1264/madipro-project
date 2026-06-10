import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { orderService, prescriptionService } from '../services';
import './Orders.css';

const TRACK_STEPS = ['Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
const statusColor  = { Delivered: '#2e7d32', 'Out for Delivery': '#e65100', Shipped: '#1565c0', Processing: '#6a1b9a', Packed: '#00838f', Cancelled: '#c62828' };
const rxStatusColor = { Fulfilled: '#2e7d32', 'Under Review': '#e65100', Pending: '#1565c0', Rejected: '#c62828' };

function OrderSkeleton() {
  return (
    <div className="order-card" aria-hidden="true">
      {[1,2,3].map((i) => <div key={i} className="sk-line" style={{ height: 16, marginBottom: 12, borderRadius: 6, background: 'linear-gradient(90deg,#f0f2f5 25%,#e8eaed 50%,#f0f2f5 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.4s infinite' }} />)}
    </div>
  );
}

export default function Orders() {
  const { user }  = useAuthStore();
  const [tab, setTab]         = useState('orders');
  const [expanded, setExpanded] = useState(null);
  const [orders, setOrders]   = useState([]);
  const [rxList, setRxList]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      setLoading(true); setError('');
      try {
        const [ordersData, rxData] = await Promise.all([
          orderService.getMy(),
          prescriptionService.getMy(),
        ]);
        setOrders(ordersData.orders);
        setRxList(rxData.prescriptions);
      } catch (err) {
        setError(err.message || 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  if (!user) {
    return (
      <div className="orders-empty">
        <div className="empty-icon" aria-hidden="true">&#128274;</div>
        <h2>Please login to view orders</h2>
        <Link to="/login" className="login-link">Login</Link>
      </div>
    );
  }

  const getTrackStep = (status) => TRACK_STEPS.indexOf(status);

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      <div className="orders-tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'orders'} className={`orders-tab ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>
          &#128230; Orders {!loading && `(${orders.length})`}
        </button>
        <button role="tab" aria-selected={tab === 'prescriptions'} className={`orders-tab ${tab === 'prescriptions' ? 'active' : ''}`} onClick={() => setTab('prescriptions')}>
          &#128138; Prescriptions {!loading && `(${rxList.length})`}
        </button>
      </div>

      {error && <div className="orders-error" role="alert">&#9888; {error}</div>}

      {tab === 'orders' && (
        <div role="tabpanel">
          {loading ? (
            <div className="orders-list">{Array.from({ length: 3 }).map((_, i) => <OrderSkeleton key={i} />)}</div>
          ) : orders.length === 0 ? (
            <div className="orders-empty">
              <div className="empty-icon" aria-hidden="true">&#128230;</div>
              <h2>No orders yet</h2>
              <p>Start shopping to see your orders here</p>
              <Link to="/products" className="shop-btn">Shop Now</Link>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => {
                const trackStep = getTrackStep(order.orderStatus);
                return (
                  <div className="order-card" key={order._id}>
                    <div className="order-header">
                      <div>
                        <span className="order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
                        <span className="order-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>
                      <span className="order-status" style={{ color: statusColor[order.orderStatus] || '#555' }}>
                        &#9679; {order.orderStatus}
                      </span>
                    </div>

                    <div className="order-items">
                      {order.items.map((item) => (
                        <span key={item._id}>{item.name} x{item.qty}</span>
                      ))}
                    </div>

                    <div className="order-footer">
                      <span className="order-address">&#128205; {order.deliveryAddress.city}, {order.deliveryAddress.state}</span>
                      <span className="order-total">Total: <strong>&#8377;{order.grandTotal}</strong></span>
                    </div>

                    <button className="track-toggle" onClick={() => setExpanded(expanded === order._id ? null : order._id)} aria-expanded={expanded === order._id}>
                      {expanded === order._id ? '▲ Hide Tracking' : '▼ Track Order'}
                    </button>

                    {expanded === order._id && (
                      <div className="track-bar" role="list" aria-label="Order tracking">
                        {TRACK_STEPS.map((step, i) => (
                          <div key={step} className="track-item" role="listitem">
                            <div className={`track-dot ${i <= trackStep ? 'done' : ''} ${i === trackStep ? 'current' : ''}`} aria-hidden="true" />
                            {i < TRACK_STEPS.length - 1 && <div className={`track-line-v ${i < trackStep ? 'done' : ''}`} aria-hidden="true" />}
                            <span className={`track-label ${i <= trackStep ? 'done' : ''} ${i === trackStep ? 'current' : ''}`}>
                              {step}
                              {i === trackStep && <span className="track-current-badge">Current</span>}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'prescriptions' && (
        <div role="tabpanel">
          {loading ? (
            <div className="orders-list">{Array.from({ length: 2 }).map((_, i) => <OrderSkeleton key={i} />)}</div>
          ) : rxList.length === 0 ? (
            <div className="orders-empty">
              <div className="empty-icon" aria-hidden="true">&#128138;</div>
              <h2>No prescriptions uploaded</h2>
              <Link to="/upload-prescription" className="shop-btn">Upload Prescription</Link>
            </div>
          ) : (
            <div className="rx-list">
              {rxList.map((rx) => (
                <div className="rx-status-card" key={rx._id}>
                  <div className="rx-status-header">
                    <div>
                      <span className="rx-id">Prescription #{rx._id.slice(-6).toUpperCase()}</span>
                      <span className="rx-date">{new Date(rx.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                    <span className="rx-status-badge" style={{ color: rxStatusColor[rx.status] || '#555' }}>
                      &#9679; {rx.status}
                    </span>
                  </div>
                  <div className="rx-file"><span>&#128196; {rx.file}</span></div>
                  {rx.adminNote && <p className="rx-note-msg">&#128172; {rx.adminNote}</p>}
                  {rx.status === 'Under Review' && <p className="rx-note-msg">&#8987; Our pharmacist is reviewing your prescription. We&apos;ll contact you within 30 minutes.</p>}
                  {rx.status === 'Fulfilled' && <p className="rx-note-msg fulfilled">&#10003; Your prescription has been fulfilled and medicines have been dispatched.</p>}
                </div>
              ))}
              <Link to="/upload-prescription" className="upload-more-btn">+ Upload Another Prescription</Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
