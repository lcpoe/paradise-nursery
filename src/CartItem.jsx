
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  removeItem,
  updateQuantity,
} from './CartSlice.jsx';

function CartItem({ onContinueShopping }) {
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cartItems.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    );
  };

  const calculateTotalQuantity = () => {
    return cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  };

  const calculateItemTotal = (item) => {
    return item.price * item.quantity;
  };

  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1,
      })
    );
  };

  const handleDecrement = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity - 1,
      })
    );
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.id));
  };

  const handleCheckout = () => {
    alert('Coming Soon');
  };

  const handleImageError = (event) => {
    const fallback =
      'https://placehold.co/400x300/D8F3DC/1B4332?text=Plant';

    if (event.currentTarget.src !== fallback) {
      event.currentTarget.src = fallback;
    }
  };

  return (
    <div className="cart-page">
      <h1>Your Shopping Cart</h1>

      <div className="cart-summary">
        <p>
          Total Plants: {calculateTotalQuantity()}
        </p>

        <p className="cart-total">
          Total Cart Amount: $
          {calculateTotalAmount().toFixed(2)}
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>
            Explore our plant collection and add
            your favorite plants to the cart.
          </p>
        </div>
      ) : (
        cartItems.map((item) => (
          <div
            className="cart-item"
            key={item.id}
          >
            <img
              className="cart-item-image"
              src={item.image}
              alt={item.name}
              onError={handleImageError}
            />

            <div className="cart-item-details">
              <h3>{item.name}</h3>

              <p>
                Unit Price: $
                {item.price.toFixed(2)}
              </p>

              <div className="quantity-controls">
                <button
                  onClick={() =>
                    handleDecrement(item)
                  }
                  aria-label={`Decrease ${item.name} quantity`}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    handleIncrement(item)
                  }
                  aria-label={`Increase ${item.name} quantity`}
                >
                  +
                </button>
              </div>

              <p className="item-total">
                Total: $
                {calculateItemTotal(item).toFixed(2)}
              </p>

              <button
                className="delete-button"
                onClick={() => handleRemove(item)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}

      <div className="cart-actions">
        <button
          className="continue-shopping-button"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>

        <button
          className="checkout-button"
          onClick={handleCheckout}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}

export default CartItem;
