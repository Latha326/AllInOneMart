
import React, { useState } from 'react';

function Header({
  onWishlistClick,
  onCartClick,
  onRegisterClick,
  onLoginClick,
  onLogout,
  loggedInCustomer,
  cartCount,
  wishlistCount,
  searchText,
  onSearchTextChange,
  onSearch
}) {
  const [accountOpen, setAccountOpen] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch();
  }

  const customerName =
    loggedInCustomer?.fullName ||
    loggedInCustomer?.name ||
    loggedInCustomer?.username ||
    'Customer';

  const customerEmail = loggedInCustomer?.email || '';

  function handleLogout() {
    setAccountOpen(false);
    onLogout();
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

        {!loggedInCustomer ? (
          <>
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
          </>
        ) : (
          <div className="account-menu">

            <button
              type="button"
              className="account-btn"
              onClick={() => setAccountOpen(!accountOpen)}
            >
              <span>👤</span> {customerName} ▾
            </button>

            {accountOpen && (
              <div className="account-dropdown">

                <div className="account-info">
                  <strong>{customerName}</strong>
                  <p>{customerEmail}</p>
                </div>

                <hr />

                <button
                  type="button"
                  onClick={handleLogout}
                  className="logout-btn"
                >
                  Logout
                </button>

              </div>
            )}

          </div>
        )}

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
