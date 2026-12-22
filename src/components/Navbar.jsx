
import React from 'react';

function Navbar({ onCategorySelect }) {
  const categories = [
    'Grocery',
    'Electronics',
    'Fashion',
    'Home & Kitchen',
    'Beauty',
    'Appliances',
    'Mobiles'
  ];

  return (
    <nav className="categories">
      {categories.map((category) => (
        <button
          type="button"
          key={category}
          onClick={() => onCategorySelect?.(category)}
        >
          {category}
        </button>
      ))}
    </nav>
  );
}

export default Navbar;
