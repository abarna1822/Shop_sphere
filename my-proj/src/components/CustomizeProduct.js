import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Draggable from 'react-draggable';
import './CustomizeProduct.css';

const CustomizeProduct = ({ addToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [customization, setCustomization] = useState({
    text: '',
    color: '#000000',
    image: null,
    textSize: 20,
    imageSize: 100,
  });

  useEffect(() => {
    const products = [
      {
        id: 'tshirt',
        name: 'Customizable T-Shirt',
        price: 700,
        description: 'Design your own T-shirt with custom text and images.',
        image: "/images/tshirt3.webp",
      },
      { 
        id: 'mug',
        name: 'Customizable Mug',
        price: 350,
        description: 'Personalize a mug with your favorite design.',
        image: "/images/mug3.png",
      },
      {
        id: 'pillow',
        name: 'Customizable Pillow',
        price: 250,
        description: 'Add custom text and image to make your pillow unique.',
        image: "/images/pillow3.jpg",
      },
    ];

    const fetchedProduct = products.find((product) => product.id === id);
    if (fetchedProduct) {
      setProduct(fetchedProduct);
    }
  }, [id]);

  const handleTextChange = (e) => {
    setCustomization({ ...customization, text: e.target.value });
  };

  const handleColorChange = (e) => {
    setCustomization({ ...customization, color: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCustomization({ ...customization, image: URL.createObjectURL(file) });
    }
  };

  const handleTextSizeChange = (e) => {
    setCustomization({ ...customization, textSize: e.target.value });
  };

  const handleImageSizeChange = (e) => {
    setCustomization({ ...customization, imageSize: e.target.value });
  };

  const handleAddToCart = () => {
    if (product) {
      const customizedProduct = {
        ...product,
        customization,
      };
      addToCart(customizedProduct);
      alert(`The ${product.name} has been added to your cart with your customizations.`);
    }
  };

  if (!product) {
    return <p>Loading...</p>;
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-8">
          <div className="product-preview p-3 border">
            <img src={product.image} alt={product.name} className="img-fluid" />
            <Draggable>
              <div
                className="custom-text text-center"
                style={{
                  color: customization.color,
                  fontSize: `${customization.textSize}px`,
                }}
              >
                {customization.text}
              </div>
            </Draggable>
            {customization.image && (
              <Draggable>
                <img
                  src={customization.image}
                  alt="Custom Design"
                  className="custom-image img-fluid"
                  style={{
                    width: `${customization.imageSize}%`,
                  }}
                />
              </Draggable>
            )}
          </div>
        </div>

        <div className="col-md-4">
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>

          {/* Customization Options */}
          <div className="form-group">
            <label>Add Custom Text:</label>
            <input
              type="text"
              className="form-control"
              value={customization.text}
              onChange={handleTextChange}
              placeholder="Enter custom text"
            />
          </div>
          <div className="form-group">
            <label>Choose Text Color:</label>
            <input
              type="color"
              className="form-control"
              value={customization.color}
              onChange={handleColorChange}
            />
          </div>
          <div className="form-group">
            <label>Upload an Image:</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </div>
          <div className="form-group">
            <label>Text Size:</label>
            <input
              type="range"
              min="10"
              max="100"
              value={customization.textSize}
              onChange={handleTextSizeChange}
            />
          </div>
          <div className="form-group">
            <label>Image Size:</label>
            <input
              type="range"
              min="10"
              max="100"
              value={customization.imageSize}
              onChange={handleImageSizeChange}
            />
          </div>

          <button onClick={handleAddToCart} className="btn btn-primary">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default CustomizeProduct;
