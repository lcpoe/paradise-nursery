
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="app">
      {currentPage === 'home' ? (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>

            <p>Where Greenery Meets Serenity</p>

            <button
              className="get-started-button"
              onClick={() => navigateTo('plants')}
            >
              Get Started
            </button>
          </div>

          <AboutUs />
        </div>
      ) : (
        <>
          <nav className="navbar">
            <div className="brand">
              🌿 Paradise Nursery
            </div>

            <div className="nav-links">
              <button
                onClick={() => navigateTo('home')}
              >
                Home
              </button>

              <button
                onClick={() => navigateTo('plants')}
              >
                Plants
              </button>

              <button
                className="cart-button"
                onClick={() => navigateTo('cart')}
                aria-label={`Shopping cart, ${totalQuantity} items`}
              >
                🛒{' '}
                <span className="cart-count">
                  {totalQuantity}
                </span>
              </button>
            </div>
          </nav>

          <main>
            {currentPage === 'plants' && (
              <ProductList />
            )}

            {currentPage === 'cart' && (
              <CartItem
                onContinueShopping={() =>
                  navigateTo('plants')
                }
              />
            )}
          </main>
        </>
      )}
    </div>
  );
}

export default App;
