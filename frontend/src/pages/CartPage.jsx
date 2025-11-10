import React from 'react';
import { useCart } from '../contexts/CartContext.jsx';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="container">
      <h1 className="page-title">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add some products to get started!</p>
        </div>
      ) : (
        <div className="grid">
          {cartItems.map((i) => (
            <div key={i._id} className="card">
              <div className="card-body cart-item">
                {i.imageUrl && <img src={i.imageUrl} alt={i.name} />}
                <div>
                  <div className="card-title">{i.name}</div>
                  <div className="price">${i.price}</div>
                  <div className="cart-controls">
                    <button className="btn" onClick={() => updateQuantity(i._id, i.quantity - 1)}>-</button>
                    <span>{i.quantity}</span>
                    <button className="btn" onClick={() => updateQuantity(i._id, i.quantity + 1)}>+</button>
                  </div>
                </div>
                <div style={{ display: 'grid', gap: 8, justifyItems: 'end' }}>
                  <button className="btn" onClick={() => removeFromCart(i._id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
          <div className="cart-total">Total: ${total.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}
