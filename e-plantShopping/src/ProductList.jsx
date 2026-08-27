import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import { productCategories } from './productData';
import { formatCurrency } from './utils';
import Navbar from './Navbar';
import './ProductList.css';

function ProductList({ onCartClick, onHomeClick, onAboutClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Explicit total-quantity calculation, re-run on every render so the
  // badge always reflects the current Redux state (add / increment /
  // decrement / delete all funnel through this).
  const calculateTotalQuantity = () =>
    cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const totalItemCount = calculateTotalQuantity();

  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleCartClick = () => {
    onCartClick();
  };

  const handleHomeClick = () => {
    onHomeClick();
  };

  return (
    <div className="product-page">
      <Navbar
        currentView="shop"
        onHomeClick={handleHomeClick}
        onShopClick={() => {}}
        onAboutClick={onAboutClick}
        onCartClick={handleCartClick}
        cartCount={totalItemCount}
      />

      <div className="product-intro">
        <h1>Our Plants</h1>
        <p>Every plant below is greenhouse-raised and ready for a new home.</p>
      </div>

      {productCategories.map((group) => (
        <section className="category-block" key={group.category}>
          <h2 className="category-title">{group.category}</h2>
          <div className="plant-grid">
            {group.plants.map((plant) => {
              const added = isInCart(plant.name);
              return (
                <div className="plant-card" key={plant.name}>
                  <div className="plant-thumb">
                    <img src={plant.image} alt={plant.name} />
                  </div>
                  <h3>{plant.name}</h3>
                  <p className="plant-price">{formatCurrency(plant.cost)}</p>
                  <button
                    className={`add-btn ${added ? 'added' : ''}`}
                    disabled={added}
                    onClick={() => handleAddToCart(plant)}
                  >
                    {added ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
