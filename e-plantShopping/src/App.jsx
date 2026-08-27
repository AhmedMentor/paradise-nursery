import React, { useState } from 'react';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import CartItem from './CartItem';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
    setShowCart(false);
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
    setShowProductList(true);
  };

  if (showCart) {
    return (
      <>
        <CartItem
          onContinueShopping={handleContinueShopping}
          onHomeClick={handleHomeClick}
          onAboutClick={() => setShowAbout(true)}
        />
        {showAbout && <AboutUs onClose={() => setShowAbout(false)} />}
      </>
    );
  }

  if (showProductList) {
    return (
      <>
        <ProductList
          onCartClick={handleCartClick}
          onHomeClick={handleHomeClick}
          onAboutClick={() => setShowAbout(true)}
        />
        {showAbout && <AboutUs onClose={() => setShowAbout(false)} />}
      </>
    );
  }

  return (
    <div className="landing background-image">
      <div className="landing-overlay">
        <p className="landing-eyebrow">Est. 2015 &middot; Islamabad</p>
        <h1 className="landing-title">Paradise Nursery</h1>
        <p className="landing-tagline">
          Greenhouse-raised houseplants, delivered to your door with the care
          they deserve.
        </p>
        <div className="landing-actions">
          <button className="get-started-btn" onClick={handleGetStartedClick}>
            Get Started
          </button>
          <button className="about-link" onClick={() => setShowAbout(true)}>
            About Us
          </button>
        </div>
      </div>

      {showAbout && <AboutUs onClose={() => setShowAbout(false)} />}
    </div>
  );
}

export default App;
