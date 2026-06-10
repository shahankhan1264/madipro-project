import { useState, useCallback } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useWishlistStore } from '../store/wishlistStore';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/products?category=Medicines',     label: 'Medicines' },
  { to: '/products?category=Health+Care',   label: 'Health Care' },
  { to: '/products?category=Personal+Care', label: 'Personal Care' },
  { to: '/products?category=Baby+Care',     label: 'Baby Care' },
  { to: '/products?category=Devices',       label: 'Devices' },
  { to: '/products?category=Wellness',      label: 'Wellness' },
  { to: '/upload-prescription',             label: 'Upload Rx' },
];

export default function Navbar() {
  const items        = useCartStore((s) => s.items);
  const cartCount    = items.reduce((sum, i) => sum + i.qty, 0);
  const wishCount    = useWishlistStore((s) => s.items.length);
  const { user, logout } = useAuthStore();
  const navigate     = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = useCallback(() => { logout(); navigate('/'); }, [logout, navigate]);

  const handleSearch = useCallback((e) => {
    e.preventDefault();
    const q = e.target.q.value.trim();
    if (q) navigate(`/products?search=${encodeURIComponent(q)}`);
  }, [navigate]);

  return (
    <>
      <header className="top-header">
        <Link className="brand" to="/" aria-label="madipro home">
          <span className="brand-mark">+</span>
          <span>
            <span className="brand-name">madi<span>pro</span></span>
            <span className="brand-subtitle">Medical Store</span>
          </span>
        </Link>

        <form className="search-box" onSubmit={handleSearch} role="search">
          <label htmlFor="nav-search" className="sr-only">Search medicines and products</label>
          <input id="nav-search" name="q" type="search" placeholder="Search medicines, products..." autoComplete="off" />
          <button type="submit" aria-label="Search">
            <span className="icon-search" aria-hidden="true" />
          </button>
        </form>

        <nav className="quick-actions" aria-label="Quick links">
          <Link to="/orders">
            <span className="quick-icon truck-icon" aria-hidden="true" />
            Track Order
          </Link>

          {user ? (
            <div className="user-menu">
              <Link to="/profile">
                <span className="quick-icon user-icon" aria-hidden="true" />
                {user.name.split(' ')[0]}
              </Link>
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </div>
          ) : (
            <Link to="/login">
              <span className="quick-icon user-icon" aria-hidden="true" />
              Account
            </Link>
          )}

          <Link to="/wishlist" className="icon-link" aria-label={`Wishlist, ${wishCount} items`}>
            <span className="quick-icon heart-nav-icon" aria-hidden="true" />
            {wishCount > 0 && <span className="badge">{wishCount}</span>}
            Wishlist
          </Link>

          <Link className="cart-link" to="/cart" aria-label={`Cart, ${cartCount} items`}>
            <span className="quick-icon cart-icon" aria-hidden="true" />
            {cartCount > 0 && <span className="cart-count" aria-hidden="true">{cartCount}</span>}
            Cart
          </Link>
        </nav>
      </header>

      <nav className="main-nav" aria-label="Primary navigation">
        <button
          className="category-menu"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className="hamburger" aria-hidden="true" />
          Categories
          <span className={`chevron ${menuOpen ? 'open' : ''}`} aria-hidden="true" />
        </button>

        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
        {NAV_LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="mobile-menu" role="menu">
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setMenuOpen(false)}>{l.label}</NavLink>
          ))}
        </div>
      )}
    </>
  );
}
