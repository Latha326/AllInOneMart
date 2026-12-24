
import React from 'react';

function ProductDetails({
  product,
  onBack,
  onAddToCart,
  onAddToWishlist
}) {
  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <section className="product-details-page">

      <button
        className="back-btn"
        onClick={onBack}
      >
        ← Back to Products
      </button>

      <div className="product-details-container">

        <div className="product-details-image">
          {product.image}
        </div>

        <div className="product-details-info">

          <p className="product-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <h2>₹{product.price}</h2>

          <p className="product-description">
            {product.description}
          </p>

          <p>
            Product ID: {product.id}
          </p>

          <div className="product-details-actions">

            <button
              onClick={() => onAddToCart(product)}
            >
              Add to Cart
            </button>

            <button
              className="wishlist-btn"
              onClick={() => onAddToWishlist(product)}
            >
              ♡ Add to Wishlist
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ProductDetails;
