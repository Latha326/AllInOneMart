
import React from 'react';

function Hero({ onExplore }) {
  return (
    <section className="hero">
      <h2>Welcome to All-in-One Mart!</h2>

      <p>Everything you need, all in one place.</p>

      <button type="button" onClick={onExplore}>
        Explore Products
      </button>
    </section>
  );
}

export default Hero;
