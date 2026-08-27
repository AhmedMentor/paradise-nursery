import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import { formatCurrency } from './utils';
import Navbar from './Navbar';
import './CartItem.css';

function CartItem({ onContinueShopping, onHomeClick, onAboutClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Per-item subtotal
  const calculateItemSubtotal = (item) => item.cost * item.quantity;

  // Recomputed from cartItems on every render, so it always reflects the
  // latest Redux state after add / increment / decrement / delete.
  const calculateTotalAmount = () =>
    cartItems.reduce((total, item) => total + calculateItemSubtotal(item), 0);

  const calculateTotalQuantity = () =>
    cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const totalItemCount = calculateTotalQuantity();

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      // Quantity would drop to 0 — remove the item from the cart entirely.
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckoutShopping = () => {
    alert('Checkout — Coming Soon!');
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    onContinueShopping();
  };

  return (
    <div className="cart-page">
      <Navbar
        currentView="cart"
        onHomeClick={onHomeClick || handleContinueShopping}
        onShopClick={handleContinueShopping}
        onAboutClick={onAboutClick}
        onCartClick={() => {}}
        cartCount={totalItemCount}
      />
      <div className="cart-content">
      <header className="cart-header">
        <h1>Your Cart</h1>
        <p>{totalItemCount === 0 ? 'Your cart is empty.' : `${totalItemCount} item${totalItemCount > 1 ? 's' : ''} ready for checkout`}</p>
      </header>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Looks like you haven't added any plants yet.</p>
          <button className="continue-btn" onClick={handleContinueShopping}>
            Browse Plants
          </button>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => (
              <div className="cart-row" key={item.name}>
                <img className="cart-thumb" src={item.image} alt={item.name} />
                <div className="cart-row-info">
                  <h3>{item.name}</h3>
                  <p className="unit-price">{formatCurrency(item.cost)} each</p>
                </div>
                <div className="qty-control">
                  <button onClick={() => handleDecrement(item)} aria-label={`Decrease ${item.name} quantity`}>
                    &minus;
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrement(item)} aria-label={`Increase ${item.name} quantity`}>
                    +
                  </button>
                </div>
                <p className="row-subtotal">{formatCurrency(calculateItemSubtotal(item))}</p>
                <button className="delete-btn" onClick={() => handleRemove(item)} aria-label={`Remove ${item.name}`}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="cart-total-row">
              <span>Total Amount</span>
              <span className="cart-total-amount">{formatCurrency(calculateTotalAmount())}</span>
            </div>
            <div className="cart-actions">
              <button className="continue-btn" onClick={handleContinueShopping}>
                Continue Shopping
              </button>
              <button className="checkout-btn" onClick={handleCheckoutShopping}>
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
      </div>
    </div>
  );
}

export default CartItem;
