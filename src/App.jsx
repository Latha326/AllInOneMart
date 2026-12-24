
import React, { useState, useEffect } from 'react';
import './App.css';

import Header from './components/Header';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryCard from './components/CategoryCard';
import Footer from './components/Footer';

import Products from './pages/Products';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';

function App() {
  const [page, setPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Search states
  const [searchText, setSearchText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Load saved cart and wishlist data
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('allinone-cart')) || [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('allinone-wishlist')) || [];
    } catch {
      return [];
    }
  });

  // Save cart and wishlist whenever they change
  useEffect(() => {
    localStorage.setItem('allinone-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('allinone-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const categories = [
    'Grocery',
    'Electronics',
    'Fashion',
    'Home & Kitchen',
    'Beauty',
    'Appliances',
    'Mobiles'
  ];

  // Search products
  function handleSearch() {
    setSearchQuery(searchText.trim());
    setSelectedCategory('');
    setPage('products');
  }

  // Add product to cart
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

  // Add product to wishlist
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

  // Remove product from cart
  function removeFromCart(id) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  }

  // Remove product from wishlist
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
        item.id === id
          ? { ...item, quantity }
          : item
      )
    );
  }

  // Category selection
  function handleCategorySelect(category) {
    setSelectedCategory(category);
    setSearchText('');
    setSearchQuery('');
    setPage('products');
  }

  // Total cart quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="app">

      <Header
        onWishlistClick={() => setPage('wishlist')}
        onCartClick={() => setPage('cart')}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        searchText={searchText}
        onSearchTextChange={setSearchText}
        onSearch={handleSearch}
      />

      <Navbar onCategorySelect={handleCategorySelect} />

      <main>

        {page === 'home' && (
          <>
            <Hero onExplore={() => {
              setSelectedCategory('');
              setSearchText('');
              setSearchQuery('');
              setPage('products');
            }} />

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

        {page === 'products' && (
          <Products
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onAddToCart={addToCart}
            onAddToWishlist={addToWishlist}
          />
        )}

        {page === 'cart' && (
          <Cart
            items={cart}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
          />
        )}

        {page === 'wishlist' && (
          <Wishlist
            items={wishlist}
            onRemove={removeFromWishlist}
            onAddToCart={addToCart}
          />
        )}

      </main>

      <Footer />

    </div>
  );
}

export default App;
