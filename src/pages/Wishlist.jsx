
import React from 'react';

function Wishlist({ items, onRemove, onAddToCart }) {
  return (
    <section className="wishlist-page">
      <h2>My Wishlist ♡</h2>

      {items.length === 0 ? (
        <p>Your wishlist is empty. Save your favourite products!</p>
      ) : (
        <div className="product-grid">
          {items.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                {product.image}
              </div>

              <h3>{product.name}</h3>

              <p>₹{product.price}</p>

              <button
                onClick={() => onAddToCart(product)}
              >
                Add to Cart
              </button>

              <button
                className="remove-btn"
                onClick={() => onRemove(product.id)}
              >
                Remove ♡
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;
