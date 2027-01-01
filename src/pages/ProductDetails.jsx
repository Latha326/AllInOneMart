
import React, { useState } from 'react';
import ProductReviews from './ProductReviews';
import { getProductRating } from '../utils/productRatings';

function ProductDetails({
  product,
  onBack,
  onAddToCart,
  onAddToWishlist,
  onReviewsChange
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  if (!product) {
    return <p>Product not found.</p>;
  }

  // Get product rating and review count
  const productRating = getProductRating(product);

  // Use product images when available.
  // Keep the existing emoji as a fallback.
  const images = product.images?.length
    ? product.images
    : [];

  const currentImage = images[selectedImage];

  const roundedRating = Math.max(
    0,
    Math.min(5, Math.round(productRating.rating || 0))
  );

  return (
    <section className="product-details-page">

      <button className="back-btn" onClick={onBack}>
        ← Back to Products
      </button>

      <div className="product-details-container">

        {/* PRODUCT IMAGE GALLERY */}
        <div className="product-gallery">

          <div
            className="main-product-image"
            onClick={() => {
              if (currentImage) setIsZoomed(true);
            }}
          >
            {currentImage ? (
              <img
                src={currentImage}
                alt={product.name}
              />
            ) : (
              <span className="product-image-fallback">
                {product.image}
              </span>
            )}
          </div>

          {images.length > 1 && (
            <div className="product-thumbnails">
              {images.map((image, index) => (
                <button
                  key={index}
                  className={
                    selectedImage === index
                      ? 'thumbnail active-thumbnail'
                      : 'thumbnail'
                  }
                  onClick={() => {
                    setSelectedImage(index);
                    setIsZoomed(false);
                  }}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          )}

        </div>

        {/* PRODUCT INFORMATION */}
        <div className="product-details-info">

          <p className="product-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <div className="product-rating">

            <span className="rating-stars">
              {'★'.repeat(roundedRating)}
              {'☆'.repeat(5 - roundedRating)}
            </span>

            <span className="rating-value">
              {productRating.rating} / 5
            </span>

            <span className="review-count">
              ({productRating.reviewCount} reviews)
            </span>

          </div>

          <h2>₹{product.price}</h2>

          <p className="product-description">
            {product.description}
          </p>

          <p>Product ID: {product.id}</p>

          {/* STOCK STATUS */}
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

          {/* PRODUCT ACTIONS */}
          <div className="product-details-actions">

            <button
              onClick={() => onAddToCart?.(product)}
              disabled={product.stock === 0}
              className={
                product.stock === 0
                  ? 'disabled-cart-btn'
                  : ''
              }
            >
              {product.stock === 0
                ? 'Out of Stock'
                : 'Add to Cart'}
            </button>

            <button
              className="wishlist-btn"
              onClick={() => onAddToWishlist?.(product)}
            >
              ♡ Add to Wishlist
            </button>

          </div>

        </div>

      </div>

      {/* IMAGE ZOOM */}
      {isZoomed && currentImage && (
        <div
          className="image-zoom-overlay"
          onClick={() => setIsZoomed(false)}
        >

          <button
            className="close-zoom"
            onClick={() => setIsZoomed(false)}
          >
            ×
          </button>

          <img
            src={currentImage}
            alt={product.name}
            onClick={(event) => event.stopPropagation()}
          />

        </div>
      )}

      {/* PRODUCT REVIEWS */}
      <ProductReviews
        productId={product.id}
        onReviewsChange={onReviewsChange}
      />

    </section>
  );
}

export default ProductDetails;
