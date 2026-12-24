
import React, { useState } from 'react';

export const products = [
  {
    id: 1,
    name: 'Premium Basmati Rice 5kg',
    category: 'Grocery',
    price: 450,
    image: '🍚',
    description: 'Premium quality long-grain basmati rice.'
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 1299,
    image: '🎧',
    description: 'Comfortable wireless headphones.'
  },
  {
    id: 3,
    name: 'Men Casual T-Shirt',
    category: 'Fashion',
    price: 599,
    image: '👕',
    description: 'Comfortable everyday casual wear.'
  },
  {
    id: 4,
    name: 'Kitchen Cookware Set',
    category: 'Home & Kitchen',
    price: 1499,
    image: '🍳',
    description: 'Useful cookware set for your kitchen.'
  },
  {
    id: 5,
    name: 'Daily Face Wash',
    category: 'Beauty',
    price: 199,
    image: '🧴',
    description: 'Daily skincare face wash.'
  },
  {
    id: 6,
    name: 'Smart Watch',
    category: 'Mobiles',
    price: 1999,
    image: '⌚',
    description: 'Smart watch for everyday use.'
  },
  {
    id: 7,
    name: 'Mixer Grinder',
    category: 'Appliances',
    price: 2499,
    image: '🥤',
    description: 'Multipurpose kitchen mixer grinder.'
  },
  {
    id: 8,
    name: 'Cooking Oil 1L',
    category: 'Grocery',
    price: 160,
    image: '🫗',
    description: 'Quality cooking oil for daily use.'
  }
];

function Products({
  selectedCategory,
  searchQuery,
  sortBy,
  onSortChange,
  onAddToCart,
  onAddToWishlist,
  onViewDetails
}) {

  // Price filter state
  const [priceRange, setPriceRange] = useState('all');

  // Filter products by category, search and price
  const filteredProducts = products.filter((product) => {

    const searchValue = searchQuery.trim().toLowerCase();

    const matchesCategory = selectedCategory
      ? product.category === selectedCategory
      : true;

    const matchesSearch = searchValue
      ? (
          product.name.toLowerCase().includes(searchValue) ||
          product.category.toLowerCase().includes(searchValue) ||
          product.description.toLowerCase().includes(searchValue)
        )
      : true;

    let matchesPrice = true;

    if (priceRange === 'below-500') {
      matchesPrice = product.price < 500;
    }

    if (priceRange === '500-1000') {
      matchesPrice = product.price >= 500 && product.price <= 1000;
    }

    if (priceRange === '1000-5000') {
      matchesPrice = product.price > 1000 && product.price <= 5000;
    }

    if (priceRange === '5000-10000') {
      matchesPrice = product.price > 5000 && product.price <= 10000;
    }

    if (priceRange === 'above-10000') {
      matchesPrice = product.price > 10000;
    }

    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Sort filtered products
  const sortedProducts = [...filteredProducts];

  if (sortBy === 'price-low') {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sortBy === 'price-high') {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  if (sortBy === 'name-az') {
    sortedProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sortBy === 'name-za') {
    sortedProducts.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  return (
    <section className="products-page">

      <h2>
        {searchQuery
          ? `Search Results for "${searchQuery}"`
          : selectedCategory || 'All Products'}
      </h2>

      <div className="product-toolbar">

        <p>{sortedProducts.length} product(s) found</p>

        <div className="product-filters">

          {/* PRICE FILTER */}

          <select
            value={priceRange}
            onChange={(event) => setPriceRange(event.target.value)}
          >
            <option value="all">All Prices</option>
            <option value="below-500">Below ₹500</option>
            <option value="500-1000">₹500 - ₹1,000</option>
            <option value="1000-5000">₹1,000 - ₹5,000</option>
            <option value="5000-10000">₹5,000 - ₹10,000</option>
            <option value="above-10000">Above ₹10,000</option>
          </select>

          {/* PRODUCT SORTING */}

          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="default">Sort By: Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name-az">Name: A to Z</option>
            <option value="name-za">Name: Z to A</option>
          </select>

        </div>

      </div>

      <div className="product-grid">

        {sortedProducts.map((product) => (

          <div className="product-card" key={product.id}>

            <div
              className="product-image clickable-product"
              onClick={() => onViewDetails(product)}
            >
              {product.image}
            </div>

            <h3
              className="clickable-product"
              onClick={() => onViewDetails(product)}
            >
              {product.name}
            </h3>

            <p>{product.description}</p>

            <p>Category: {product.category}</p>

            <h3>₹{product.price}</h3>

            <button
              onClick={() => onAddToCart(product)}
            >
              Add to Cart
            </button>

            <button
              className="wishlist-btn"
              onClick={() => onAddToWishlist(product)}
            >
              ♡ Wishlist
            </button>

            <button
              className="view-details-btn"
              onClick={() => onViewDetails(product)}
            >
              View Details
            </button>

          </div>

        ))}

      </div>

      {sortedProducts.length === 0 && (
        <div className="search-empty-state">
          <h3>No products found!</h3>
          <p>Try another product name, category or price range.</p>
        </div>
      )}

    </section>
  );
}

export default Products;
