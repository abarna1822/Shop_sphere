import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProductDetails.css';

const ProductDetails = ({ addToCart, customizations }) => {
  const { id } = useParams(); // Extracting the product ID from the URL
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // Simulate fetching product data based on the ID
    const products = [
      {
        id: 'tshirt',
        name: 'Customizable T-Shirt',
        price: 700,
        description: 'Design your own T-shirt with custom text and images.',
        image: "/images/tshirt3.webp",
        customizationOptions: [
          {
            type: 'text',
            label: 'Add Custom Text',
          },
          {
            type: 'color',
            label: 'Choose Color',
          },
          {
            type: 'image',
            label: 'Upload Custom Image',
          },
        ],
      },
      {
        id: 'mug',
        name: 'Customizable Mug',
        price: 350,
        description: 'Personalize a mug with your favorite design.',
        image: "/images/mug3.png",
        customizationOptions: [
          {
            type: 'text',
            label: 'Add Custom Text',
          },
          {
            type: 'color',
            label: 'Choose Color',
          },
          {
            type: 'image',
            label: 'Upload Custom Image',
          },
        ],
      },
      {
        id: 'pillow',
        name: 'Customizable Pillow',
        price: 250,
        description: 'Add custom text and color to make your pillow unique.',
        image: "/images/pillow3.jpg",
        customizationOptions: [
          {
            type: 'text',
            label: 'Add Custom Text',
          },
          {
            type: 'color',
            label: 'Choose Color',
          },
          {
            type: 'image',
            label: 'Upload Custom Image',
          },
        ],
      },
    ];

    const fetchedProduct = products.find((product) => product.id === id);
    if (fetchedProduct) {
      setProduct(fetchedProduct);
    }
  }, [id]);

  const handleAddToCart = () => {
    // Add product to the cart
    addToCart(product, customizations[id] || {});
    alert(`${product.name} has been added to your cart.`);
  };

  if (!product) {
    return <p>Loading...</p>;
  }

  return (
    <div className="product-details">
      <div className="product-container">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-info">
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>
          <button onClick={handleAddToCart} className="btn add-to-cart">
            Add to Cart
          </button>
          <Link to={`/products/${id}/customize`} className="btn customize-now">
            Customize Now
          </Link>
          {product.customizationOptions.map((option, index) => (
            <p key={index}>{option.label}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
