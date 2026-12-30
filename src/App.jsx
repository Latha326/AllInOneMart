
import React, { useState, useEffect } from 'react';
import './App.css';

import {
  validateToken,
  clearAuthData
} from './services/api';

import Header from './components/Header';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryCard from './components/CategoryCard';
import Footer from './components/Footer';

import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Register from './pages/Register';
import Login from './pages/Login';

function App() {
  const [page, setPage] = useState('home');

  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [registeredCustomer, setRegisteredCustomer] = useState(null);
  const [loggedInCustomer, setLoggedInCustomer] = useState(null);

  const [authLoading, setAuthLoading] = useState(true);

  // Review refresh state
  const [reviewsVersion, setReviewsVersion] = useState(0);

  function handleReviewsChange() {
    setReviewsVersion((previous) => previous + 1);
  }

  // Search states
  const [searchText, setSearchText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // Load saved cart
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('allinone-cart')) || [];
    } catch {
      return [];
    }
  });

  // Load saved wishlist
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('allinone-wishlist')) || [];
    } catch {
      return [];
    }
  });

  // Validate saved JWT token when application starts
  useEffect(() => {
    let isMounted = true;

    async function checkAuthentication() {
      try {
        const customer = await validateToken();

        if (isMounted) {
          if (customer) {
            setLoggedInCustomer({
              id: customer.id,
              fullName: customer.full_name,
              email: customer.email,
              mobile: customer.mobile,
            });
          } else {
            setLoggedInCustomer(null);
          }
        }
      } catch (error) {
        console.error('Token validation failed:', error);

        if (isMounted) {
          setLoggedInCustomer(null);
        }
      } finally {
        if (isMounted) {
          setAuthLoading(false);
        }
      }
    }

    checkAuthentication();

    return () => {
      isMounted = false;
    };
  }, []);

  // Save cart
  useEffect(() => {
    localStorage.setItem('allinone-cart', JSON.stringify(cart));
  }, [cart]);

  // Save wishlist
  useEffect(() => {
    localStorage.setItem(
      'allinone-wishlist',
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  const categories = [
    'Grocery',
    'Electronics',
    'Fashion',
    'Home & Kitchen',
    'Beauty',
    'Appliances',
    'Mobiles',
  ];

  // Search products
  function handleSearch() {
    setSearchQuery(searchText.trim());
    setSelectedCategory('');
    setPage('products');
  }

  // Add to cart
  function addToCart(product) {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  }

  // Add to wishlist
  function addToWishlist(product) {
    setWishlist((previousWishlist) => {
      const alreadyExists = previousWishlist.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        return previousWishlist;
      }

      return [...previousWishlist, product];
    });
  }

  // Remove from cart
  function removeFromCart(id) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  }

  // Remove from wishlist
  function removeFromWishlist(id) {
    setWishlist((previousWishlist) =>
      previousWishlist.filter((item) => item.id !== id)
    );
  }

  // Update cart quantity
  function updateQuantity(id, quantity) {
    if (quantity < 1) return;

    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  }

  // Select category
  function handleCategorySelect(category) {
    setSelectedCategory(category);
    setSearchText('');
    setSearchQuery('');
    setPage('products');
  }

  // Open product details
  function handleViewDetails(product) {
    setSelectedProduct(product);
    setPage('details');
  }

  // Back to products
  function handleBackToProducts() {
    setPage('products');
  }

  // Handle successful customer registration
  function handleRegister(customer) {
    setRegisteredCustomer(customer);

    alert(
      `Welcome to All-in-One Mart, ${
        customer?.fullName || customer?.name || 'Customer'
      }!`
    );

    setPage('home');
  }

  // Handle successful customer login
  function handleLogin(customer) {
    if (!customer || !customer.email) {
      alert('Unable to identify the logged-in customer.');
      return;
    }

    setLoggedInCustomer(customer);

    alert(
      `Welcome back to All-in-One Mart, ${
        customer.fullName || customer.email
      }!`
    );

    setPage('home');
  }

  // Handle customer logout
  function handleLogout() {
    clearAuthData();

    setLoggedInCustomer(null);
    setPage('home');

    alert('You have successfully logged out.');
  }

  // Total cart quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Wait until backend token validation finishes
  if (authLoading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          fontWeight: '500',
        }}
      >
        Checking your login session...
      </div>
    );
  }

  return (
    <div className="app">

      <Header
        onWishlistClick={() => setPage('wishlist')}
        onCartClick={() => setPage('cart')}
        onRegisterClick={() => setPage('register')}
        onLoginClick={() => setPage('login')}
        onLogout={handleLogout}
        loggedInCustomer={loggedInCustomer}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        searchText={searchText}
        onSearchTextChange={setSearchText}
        onSearch={handleSearch}
      />

      <Navbar onCategorySelect={handleCategorySelect} />

      <main>

        {/* Home Page */}
        {page === 'home' && (
          <>
            <Hero
              onExplore={() => {
                setSelectedCategory('');
                setSearchText('');
                setSearchQuery('');
                setPage('products');
              }}
            />

            <section className="products" id="categories">
              <h2>Shop by Category</h2>

              <div className="category-grid">
                {categories.map((category) => (
                  <CategoryCard
                    key={category}
                    category={category}
                    onClick={() => handleCategorySelect(category)}
                  />
                ))}
              </div>
            </section>
          </>
        )}

        {/* Products Page */}
        {page === 'products' && (
          <Products
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onViewDetails={handleViewDetails}
            onAddToCart={addToCart}
            onAddToWishlist={addToWishlist}
          />
        )}

        {/* Product Details Page */}
        {page === 'details' && (
          <ProductDetails
            product={selectedProduct}
            onBack={handleBackToProducts}
            onAddToCart={addToCart}
            onAddToWishlist={addToWishlist}
            onReviewsChange={handleReviewsChange}
            reviewsVersion={reviewsVersion}
          />
        )}

        {/* Cart Page */}
        {page === 'cart' && (
          <Cart
            items={cart}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
          />
        )}

        {/* Wishlist Page */}
        {page === 'wishlist' && (
          <Wishlist
            items={wishlist}
            onRemove={removeFromWishlist}
            onAddToCart={addToCart}
          />
        )}

        {/* Register Page */}
        {page === 'register' && (
          <Register
            onRegister={handleRegister}
            onLogin={() => setPage('login')}
          />
        )}

        {/* Login Page */}
        {page === 'login' && (
          <Login
            onLogin={handleLogin}
            onRegister={() => setPage('register')}
            onForgotPassword={() => {
              alert(
                'Forgot Password feature will be developed next.'
              );
            }}
          />
        )}

      </main>

      <Footer />

    </div>
  );
}

export default App;
