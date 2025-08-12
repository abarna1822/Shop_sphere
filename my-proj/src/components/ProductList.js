// ProductList.js
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './ProductList.css';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const location = useLocation();

  // Extract the category from the URL query parameters
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get('category');

  useEffect(() => {
    // Simulated fetched products data
    const fetchedProducts = [
      {
        id: 'tshirt',
        name: 'Customizable T-Shirt',
        price: 700,
        description: 'Design your own T-shirt with custom text and images.',
        image: '/images/tshirt3.webp',
        category: 'tshirt',
      },
      {
        id: 'mug',
        name: 'Customizable Mug',
        price: 600,
        description: 'Personalize a mug with your favorite design.',
        image: '/images/mugs2.jpeg',
        category: 'mug',
      },
      {
        id: 'pillow',
        name: 'Customizable Pillow',
        price: 500,
        description: 'Add custom text and color to make your pillow unique.',
        image: '/images/pillow3.jpg',
        category: 'pillow',
      },
    ];

    // Filter products based on the selected category, if any
    const filteredProducts = category
      ? fetchedProducts.filter((product) => product.category === category)
      : fetchedProducts;

    setProducts(filteredProducts);
  }, [category]);

  return (
    <div className="product-list">
      <h2>Our Products</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="image-container">
              <img src={product.image} alt={product.name} className="product-image" />
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p>Price: ${product.price}</p>
              <Link to={`/products/${product.id}`} className="btn">
                View Details
              </Link>
              <Link to={`/products/${product.id}/customize`} className="btn customize-btn">
                Customize Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
