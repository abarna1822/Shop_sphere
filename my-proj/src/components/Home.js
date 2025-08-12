// Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1>Welcome to the Custom Product Store</h1>
          <p>Create your own personalized products. Add text, images, and choose your style!</p>
          <Link to="/products" className="btn">
            Start Shopping
          </Link>
        </div>
      </header>

      {/* Categories Section */}
      <section className="categories">
        <h2>Shop by Categories</h2>
        <div className="category-list">
          <div className="category-item">
            <img src="/images/category1.png" alt="Apparel" />
            <h3>T-shirt</h3>
            <Link to="/products?category=tshirt" className="btn">
              Shop T-shirt
            </Link>
          </div>
          <div className="category-item">
            <img src="/images/category2.jpg" alt="Home Decor" />
            <h3>Mugs</h3>
            <Link to="/products?category=mug" className="btn">
              Shop Mug
            </Link>
          </div>
          <div className="category-item">
            <img src="/images/category3.png" alt="Accessories" />
            <h3>Pillows</h3>
            <Link to="/products?category=pillow" className="btn">
              Shop Pillow
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="featured-list">
          <div className="product-card">
            <img src="/images/tshirt3.webp" alt="Customizable T-Shirt" />
            <h3>Customizable T-Shirt</h3>
            <p>Design your own T-shirt with custom text and images.</p>
            <Link to="/products/tshirt" className="btn">
              Customize Now
            </Link>
          </div>
          <div className="product-card">
            <img src="/images/mug3.png" alt="Custom Mug" />
            <h3>Custom Mug</h3>
            <p>Personalize a mug with your favorite design.</p>
            <Link to="/products/mug" className="btn">
              Customize Now
            </Link>
          </div>
          <div className="product-card">
            <img src="/images/pillow3.jpg" alt="Custom Pillow" />
            <h3>Custom Pillow</h3>
            <p>Add custom text and color to make your pillow unique.</p>
            <Link to="/products/pillow" className="btn">
              Customize Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
