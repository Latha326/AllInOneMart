
import React, { useState, useEffect } from 'react';

function ProductReviews({ productId, onReviewsChange }) {
  // Store customer reviews
  const [reviews, setReviews] = useState([]);

  // Review form states
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [customerName, setCustomerName] = useState('');

  // Load reviews whenever productId changes
  useEffect(() => {
    const savedReviews = localStorage.getItem(
      `product-reviews-${productId}`
    );

    try {
      setReviews(savedReviews ? JSON.parse(savedReviews) : []);
    } catch (error) {
      console.error('Unable to load product reviews:', error);
      setReviews([]);
    }
  }, [productId]);

  // Submit customer review
  const handleSubmitReview = (event) => {
    event.preventDefault();

    if (!customerName.trim() || !reviewText.trim()) {
      alert('Please enter your name and review.');
      return;
    }

    const newReview = {
      id: Date.now(),
      customerName: customerName.trim(),
      rating,
      comment: reviewText.trim(),
      date: new Date().toLocaleDateString()
    };

    const updatedReviews = [newReview, ...reviews];

    // Update state
    setReviews(updatedReviews);

    // Save reviews in localStorage
    localStorage.setItem(
      `product-reviews-${productId}`,
      JSON.stringify(updatedReviews)
    );

    // Notify parent component that reviews changed
    onReviewsChange?.();

    // Reset form
    setCustomerName('');
    setReviewText('');
    setRating(5);

    alert('Your review has been submitted!');
  };

  return (
    <section className="product-reviews">

      <h2>Customer Reviews</h2>

      {/* WRITE REVIEW FORM */}

      <form onSubmit={handleSubmitReview}>

        <h3>Write a Review</h3>

        <label>Your Name</label>

        <input
          type="text"
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          placeholder="Enter your name"
        />

        <label>Your Rating</label>

        <div className="review-rating-input">

          {[1, 2, 3, 4, 5].map((star) => (

            <button
              type="button"
              key={star}
              onClick={() => setRating(star)}
              className={
                star <= rating ? 'selected-star' : ''
              }
            >
              ★
            </button>

          ))}

        </div>

        <label>Your Review</label>

        <textarea
          value={reviewText}
          onChange={(event) => setReviewText(event.target.value)}
          placeholder="Write your product experience..."
          rows="4"
        />

        <button type="submit">
          Submit Review
        </button>

      </form>

      {/* CUSTOMER REVIEW LIST */}

      <div className="customer-review-list">

        <h3>What Customers Say ({reviews.length})</h3>

        {reviews.length === 0 ? (

          <p>
            No customer reviews yet. Be the first to review!
          </p>

        ) : (

          reviews.map((review) => (

            <div
              className="customer-review-card"
              key={review.id}
            >

              <h4>{review.customerName}</h4>

              <div className="review-stars">
                {'★'.repeat(review.rating)}
                {'☆'.repeat(5 - review.rating)}
              </div>

              <p>{review.comment}</p>

              <small>{review.date}</small>

            </div>

          ))

        )}

      </div>

    </section>
  );
}

export default ProductReviews;
