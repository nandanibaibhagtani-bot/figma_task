import React from 'react';
import { Link } from 'react-router-dom';
import { FiX, FiTrash2 } from 'react-icons/fi';
import './CartDrawer.css';

const CartDrawer = ({ isOpen, onClose, cartItems, onRemoveItem }) => {
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className={`cart-drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button className="close-drawer-btn" onClick={onClose}><FiX /></button>
        </div>

        <div className="cart-items-list">
          {cartItems.length === 0 ? (
            <p className="empty-cart-text">Your cart is empty.</p>
          ) : (
            cartItems.map((item, index) => (
              <div className="cart-item" key={index}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p>{item.quantity} x <span className="item-price">Rs. {item.price.toLocaleString()}.00</span></p>
                </div>
                <button className="remove-item-btn" onClick={() => onRemoveItem(index)}>
                  <FiTrash2 />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="subtotal-row">
            <span>Subtotal</span>
            <span className="subtotal-amount">Rs. {subtotal.toLocaleString()}.00</span>
          </div>
          <div className="cart-actions-row">
            <Link to="/cart" onClick={onClose} className="cart-action-btn">Cart</Link>
            <Link to="/checkout" onClick={onClose} className="cart-action-btn">Checkout</Link>
            <Link to="/comparison" onClick={onClose} className="cart-action-btn">Comparison</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;