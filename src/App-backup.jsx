
import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>AllInOne Mart</h1>

        <input
          type="text"
          placeholder="Search for products, brands and more..."
        />

        <div className="header-actions">
          <button>Login</button>
          <button>Cart 🛒</button>
        </div>
      </header>

      <nav className="categories">
        <span>Grocery</span>
        <span>Electronics</span>
        <span>Fashion</span>
        <span>Home & Kitchen</span>
        <span>Beauty</span>
        <span>Appliances</span>
        <span>Mobiles</span>
      </nav>

      <main>
        <section className="hero">
          <h2>Welcome to AllInOne Mart!</h2>
          <p>Everything you need, all in one place.</p>
          <button>Explore Products</button>
        </section>

        <section className="products">
          <h2>Shop by Category</h2>

          <div className="category-grid">
            {[
              'Grocery',
              'Electronics',
              'Fashion',
              'Home & Kitchen',
              'Beauty',
              'Mobiles'
            ].map((category) => (
              <div className="category-card" key={category}>
                <h3>{category}</h3>
                <p>Explore Products →</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        © 2026 AllInOne Mart. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
