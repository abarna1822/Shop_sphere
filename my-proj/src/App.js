import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import Navbar from './components/Navbar';
import CustomizeProduct from './components/CustomizeProduct';
import Auth from './components/Login';
import Footer from './components/Footer'; 
import './App.css';

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [customizations, setCustomizations] = useState({});

  const addToCart = (product, customization = {}) => {
    const newProduct = { ...product, customization };
    setCartItems([...cartItems, newProduct]);
  };

  const removeFromCart = (index) => {
    const newCartItems = [...cartItems];
    newCartItems.splice(index, 1);
    setCartItems(newCartItems);
  };

  const handleCustomizationChange = (productId, customization) => {
    setCustomizations({ ...customizations, [productId]: customization });
  };
  return (
    <Router>
      <div className="App">
        <Navbar cartItems={cartItems}/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetails addToCart={addToCart} customizations={customizations} />} />
          <Route path="/products/:id/customize" element={<CustomizeProduct addToCart={addToCart} handleCustomizationChange={handleCustomizationChange} />} />
          <Route path="/cart" element={<Cart cartItems={cartItems} setCartItems={setCartItems} removeFromCart={removeFromCart} />} />
          <Route path="/login" element={<Auth />} />
        </Routes>
        <Footer /> 
      </div>
    </Router>
  );
};

export default App;