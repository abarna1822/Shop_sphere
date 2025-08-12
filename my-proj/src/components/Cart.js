import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Cart.css';

const Cart = ({ cartItems, setCartItems }) => {
  const [orderDetails, setOrderDetails] = useState({
    name: '',
    address: '',
    paymentMethod: 'Credit Card',
  });
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Function to generate a random order ID
  const generateOrderId = () => {
    return `ORD-${Math.random().toString(36).substr(2, 9)}-${Date.now()}`;
  };

  // Function to remove item from cart
  const removeFromCart = (index) => {
    const newCartItems = [...cartItems];
    newCartItems.splice(index, 1);
    setCartItems(newCartItems);
  };

  // Calculate the total price of the cart
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price, 0).toFixed(2);
  };

  // Handle order details input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderDetails({
      ...orderDetails,
      [name]: value,
    });
  };

  // Function to handle order submission
  const handleCheckout = async () => {
    try {
      const orderData = {
        product: cartItems,
        name: orderDetails.name,
        address: orderDetails.address,
        paymentMethod: orderDetails.paymentMethod,
        date: new Date().toISOString(),
      };

      // Send order to the server
      await axios.post('http://localhost:3000/orders', orderData);

      // Generate a random unique order ID
      const uniqueOrderId = generateOrderId();
      setOrderId(uniqueOrderId);

      // Clear the cart after successful order
      setCartItems([]);
      setIsOrderPlaced(true);
    } catch (error) {
      console.error('Error placing order:', error);
      window.alert('There was an issue placing your order. Please try again.');
    }
  };

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {isOrderPlaced ? (
        <div className="order-success">
          <h3>Thank you for your order!</h3>
          <p>Your product has been successfully shipped!</p>
          <p>Order ID: <strong>{orderId}</strong></p>
          <Link to="/products" className="btn browse-products-btn">Continue Shopping</Link>
        </div>
      ) : cartItems.length === 0 ? (
        <p>Your cart is empty. <Link to="/products">Browse products</Link></p>
      ) : (
        <div>
          <ul className="cart-items">
            {cartItems.map((item, index) => (
              <li key={index} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  {item.customization && (
                    <div className="cart-item-customization">
                      <p>Text: {item.customization.text}</p>
                      <p>Color: <span style={{ backgroundColor: item.customization.color }} className="color-swatch"></span></p>
                      {item.customization.image && (
                        <img src={item.customization.image} alt="Custom Design" style={{ width: '50px', height: '50px' }} />
                      )}
                    </div>
                  )}
                  <p>Price: ${item.price}</p>
                  <button onClick={() => removeFromCart(index)} className="btn remove-item">
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          
          {/* Order Details Form */}
          <div className="order-details">
            <h3>Order Details</h3>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={orderDetails.name}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="address"
              placeholder="Delivery Address"
              value={orderDetails.address}
              onChange={handleInputChange}
            />
            <select
              name="paymentMethod"
              value={orderDetails.paymentMethod}
              onChange={handleInputChange}
            >
              <option value="Credit Card">Credit Card</option>
              <option value="PayPal">PayPal</option>
              <option value="Cash on Delivery">Cash on Delivery</option>
            </select>
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <h3>Total: ${calculateTotal()}</h3>
            <button onClick={handleCheckout} className="btn checkout-btn">
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
