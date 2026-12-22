
import React from 'react';

function CategoryCard({ category, onClick }) {
  return (
    <div className="category-card">
      <h3>{category}</h3>

      <button type="button" onClick={onClick}>
        Explore Products →
      </button>
    </div>
  );
}

export default CategoryCard;
