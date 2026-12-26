
export function getProductRating(product) {
  if (!product) {
    return {
      rating: 0,
      reviewCount: 0
    };
  }

  let customerReviews = [];

  try {
    const savedReviews = localStorage.getItem(
      `product-reviews-${product.id}`
    );

    customerReviews = savedReviews
      ? JSON.parse(savedReviews)
      : [];

    if (!Array.isArray(customerReviews)) {
      customerReviews = [];
    }
  } catch (error) {
    console.error('Error loading reviews:', error);
    customerReviews = [];
  }

  // Existing sample rating and review count
  const existingRating = Number(product.rating) || 0;
  const existingCount = Number(product.reviewCount) || 0;

  // Calculate total rating including new customer reviews
  const customerRatingTotal = customerReviews.reduce(
    (total, review) => total + Number(review.rating || 0),
    0
  );

  const totalReviews = existingCount + customerReviews.length;

  const totalRating =
    (existingRating * existingCount) + customerRatingTotal;

  const averageRating = totalReviews > 0
    ? Number((totalRating / totalReviews).toFixed(1))
    : 0;

  return {
    rating: averageRating,
    reviewCount: totalReviews
  };
}
