
import React from 'react';

function Header({
  onWishlistClick,
  onCartClick,
  cartCount,
  wishlistCount
}) {
  return (
    <header className="main-header">

      <div className="brand">
        <h1>
          All-in-One <span>Mart</span>
        </h1>
        <p>Shop. Save. Smile.</p>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search for products, brands and more..."
        />
        <button type="button">Search</button>
      </div>

      <div className="header-actions">
        <button type="button" className="login-btn">
          Login
        </button>

        <button
          type="button"
          className="wishlist-btn"
          onClick={onWishlistClick}
        >
          ♡ Wishlist ({wishlistCount})
        </button>

        <button
          type="button"
          className="cart-btn"
          onClick={onCartClick}
        >
          🛒 Cart ({cartCount})
        </button>
      </div>

    </header>
  );
}

export default Header;
