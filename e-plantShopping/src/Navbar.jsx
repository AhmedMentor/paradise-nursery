import React from 'react';
import './Navbar.css';

function Navbar({ currentView, onHomeClick, onShopClick, onAboutClick, onCartClick, cartCount }) {
  return (
    <nav className="navbar">
      <button className="brand" onClick={onHomeClick}>
        <span className="brand-mark">&#127807;</span> Paradise Nursery
      </button>

      <div className="nav-links">
        <button
          className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
          onClick={onHomeClick}
        >
          Home
        </button>
        <button
          className={`nav-link ${currentView === 'shop' ? 'active' : ''}`}
          onClick={onShopClick}
        >
          Plants
        </button>
        <button className="nav-link" onClick={onAboutClick}>
          About Us
        </button>
        <button
          className="cart-icon-btn"
          onClick={onCartClick}
          aria-label="View cart"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="9" cy="21" r="1.4" fill="currentColor" stroke="none" />
            <circle cx="18" cy="21" r="1.4" fill="currentColor" stroke="none" />
            <path d="M2 3h2l2.4 12.2a2 2 0 0 0 2 1.6h7.4a2 2 0 0 0 2-1.6L21 7H6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
