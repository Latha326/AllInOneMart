
import React, { useState, useEffect } from 'react';
import { getProductRating } from '../utils/productRatings';

export const products = [
  {
    id: 1,
    name: 'Premium Basmati Rice 5kg',
    category: 'Grocery',
    price: 450,
    image: '🍚',
    description: 'Premium quality long-grain basmati rice.',
    rating: 4.5,
    reviewCount: 125,
    stock: 25,
    images: [
      '/images/products/rice-1.jpg',
      '/images/products/rice-2.jpg',
      '/images/products/rice-3.jpg'
    ]
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 1299,
    image: '🎧',
    description: 'High-quality wireless headphones with clear sound.',
    rating: 4.3,
    reviewCount: 89,
    stock: 3,
    images: [
      '/images/products/headphones-1.jpg',
      '/images/products/headphones-2.jpg',
      '/images/products/headphones-3.jpg'
    ]
  },
  {
    id: 3,
    name: 'Men Casual T-Shirt',
    category: 'Fashion',
    price: 599,
    image: '👕',
    description: 'Comfortable casual cotton T-shirt for everyday wear.',
    rating: 4.1,
    reviewCount: 64,
    stock: 0,
    images: [
      '/images/products/tshirt-1.jpg',
      '/images/products/tshirt-2.jpg',
      '/images/products/tshirt-3.jpg'
    ]
  },
  {
    id: 4,
    name: 'Kitchen Cookware Set',
    category: 'Home & Kitchen',
    price: 1499,
    image: '🍳',
    description: 'Durable cookware set for everyday cooking.',
    rating: 4.6,
    reviewCount: 112,
    stock: 15,
    images: [
      '/images/products/cookware-1.jpg',
      '/images/products/cookware-2.jpg',
      '/images/products/cookware-3.jpg'
    ]
  },
  {
    id: 5,
    name: 'Daily Face Wash',
    category: 'Beauty',
    price: 199,
    image: '🧴',
    description: 'Gentle daily face wash for clean and fresh skin.',
    rating: 4.2,
    reviewCount: 75,
    stock: 2,
    images: [
      '/images/products/facewash-1.jpg',
      '/images/products/facewash-2.jpg',
      '/images/products/facewash-3.jpg'
    ]
  },
  {
    id: 6,
    name: 'Smart Watch',
    category: 'Mobiles',
    price: 1999,
    image: '⌚',
    description: 'Smart watch with useful everyday features.',
    rating: 4.4,
    reviewCount: 156,
    stock: 12,
    images: [
      '/images/products/watch-1.jpg',
      '/images/products/watch-2.jpg',
      '/images/products/watch-3.jpg'
    ]
  },
  {
    id: 7,
    name: 'Mixer Grinder',
    category: 'Appliances',
    price: 2499,
    image: '🥤',
    description: 'Powerful mixer grinder for everyday kitchen needs.',
    rating: 4.5,
    reviewCount: 93,
    stock: 0,
    images: [
      '/images/products/mixer-1.jpg',
      '/images/products/mixer-2.jpg',
      '/images/products/mixer-3.jpg'
    ]
  },
  {
    id: 8,
    name: 'Cooking Oil 1L',
    category: 'Grocery',
    price: 160,
    image: '🫗',
    description: 'Quality cooking oil for everyday use.',
    rating: 4.0,
    reviewCount: 48,
    stock: 30,
    images: [
      '/images/products/oil-1.jpg',
      '/images/products/oil-2.jpg',
      '/images/products/oil-3.jpg'
    ]
  }
];

function Products({
  selectedCategory,
  searchQuery = '',
  sortBy = 'default',
  onSortChange,
  onAddToCart,
  onAddToWishlist,
  onViewDetails
}) {

  // Price filter state
  const [priceRange, setPriceRange] = useState('all');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);

  // Refresh ratings when customer reviews change
  const [ratingsVersion, setRatingsVersion] = useState(0);

  // Products displayed per page
  const productsPerPage = 4;

  // Listen for rating updates from other components
  useEffect(() => {

    const handleStorageChange = () => {
      setRatingsVersion((previous) => previous + 1);
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };

  }, []);

  // Reset pagination when filters or sorting change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, sortBy, priceRange]);

  // FILTER PRODUCTS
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

  // SORT PRODUCTS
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

  // PAGINATION CALCULATIONS
  const totalPages = Math.ceil(
    sortedProducts.length / productsPerPage
  );

  const startIndex = (currentPage - 1) * productsPerPage;

  const displayedProducts = sortedProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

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
            onChange={(event) => onSortChange?.(event.target.value)}
          >
            <option value="default">Sort By: Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name-az">Name: A to Z</option>
            <option value="name-za">Name: Z to A</option>
          </select>

        </div>
      </div>

      {/* PRODUCT GRID */}

      <div className="product-grid">

        {displayedProducts.map((product) => {

          const productRating = getProductRating(product);

          return (

            <div className="product-card" key={product.id}>

              <div
                className="product-image clickable-product"
                onClick={() => onViewDetails?.(product)}
              >
                <img
                  src={product.images?.[0]}
                  alt={product.name}
                  onError={(event) => {
                    event.currentTarget.style.display = 'none';
                  }}
                />
              </div>

              <h3
                className="clickable-product"
                onClick={() => onViewDetails?.(product)}
              >
                {product.name}
              </h3>

              <p>{product.description}</p>

              <p>Category: {product.category}</p>

              {/* DYNAMIC PRODUCT RATINGS */}

              <div className="product-rating">

                <span className="rating-stars">
                  {'★'.repeat(Math.round(productRating.rating))}
                  {'☆'.repeat(5 - Math.round(productRating.rating))}
                </span>

                <span className="rating-value">
                  {productRating.rating} / 5
                </span>

                <span className="review-count">
                  ({productRating.reviewCount} reviews)
                </span>

              </div>

              <h3>₹{product.price}</h3>

              {/* PRODUCT STOCK STATUS */}

              <div className="stock-status">

                {product.stock === 0 ? (
                  <span className="out-of-stock">
                    Out of Stock
                  </span>
                ) : product.stock <= 5 ? (
                  <span className="limited-stock">
                    Only {product.stock} left!
                  </span>
                ) : (
                  <span className="in-stock">
                    In Stock ({product.stock} available)
                  </span>
                )}

              </div>

              {/* ADD TO CART */}

              <button
                onClick={() => onAddToCart?.(product)}
                disabled={product.stock === 0}
                className={
                  product.stock === 0 ? 'disabled-cart-btn' : ''
                }
              >
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>

              {/* WISHLIST */}

              <button
                className="wishlist-btn"
                onClick={() => onAddToWishlist?.(product)}
              >
                ♡ Wishlist
              </button>

              {/* VIEW DETAILS */}

              <button
                className="view-details-btn"
                onClick={() => onViewDetails?.(product)}
              >
                View Details
              </button>

            </div>

          );
        })}

      </div>

      {/* PRODUCT PAGINATION */}

      {totalPages > 1 && (
        <div className="pagination">

          <button
            onClick={() => setCurrentPage((previous) => previous - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (

            <button
              key={page}
              className={currentPage === page ? 'active-page' : ''}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>

          ))}

          <button
            onClick={() => setCurrentPage((previous) => previous + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>

        </div>
      )}

      {/* EMPTY RESULTS */}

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
