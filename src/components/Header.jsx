
import React from 'react';

function Header({
  onWishlistClick,
  onCartClick,
  onRegisterClick,
  onLoginClick,
  cartCount,
  wishlistCount,
  searchText,
  onSearchTextChange,
  onSearch
}) {
  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  return (
    <header className="main-header">

      <div className="brand">
        <h1>
          All-in-One <span>Mart</span>
        </h1>
        <p>Shop. Save. Smile.</p>
      </div>

      <form className="search-box" onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder="Search for products, brands and more..."
          value={searchText}
          onChange={(event) =>
            onSearchTextChange(event.target.value)
          }
        />

        <button type="submit">
          Search
        </button>
      </form>

      <div className="header-actions">

        <button
          type="button"
          className="login-btn"
          onClick={onLoginClick}
        >
          Login
        </button>

        <button
          type="button"
          className="register-btn"
          onClick={onRegisterClick}
        >
          Register
        </button>

        <button
          type="button"
          className="wishlist-btn"
          onClick={onWishlistClick}
        >
          Wishlist ({wishlistCount})
        </button>

        <button
          type="button"
          className="cart-btn"
          onClick={onCartClick}
        >
          Cart ({cartCount})
        </button>

      </div>

    </header>
  );
}

export default Header;
