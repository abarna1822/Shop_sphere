// src/components/Footer.js
import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';  // Import social icons
import './Footer.css';
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* About Section */}
          <div className="footer-about">
            <h3>About Us</h3>
            <p>
              We specialize in custom products tailored to your style and preferences. Shop with confidence knowing that our team is here to support you.
            </p>
          </div>

          {/* Quick Links Section */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="/about">About Us</a>
            <a href="/contact">Contact Us</a>
            <a href="/privacy-policy">Privacy Policy</a>
           </div>

          {/* Contact Information Section */}
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>Email: <a href="mailto:info@shopsphere.com">info@shopsphere.com</a></p>
            <p>Phone: <a href="tel:+1234567890">+123 456 7890</a></p>
            <p>Address: 123 Shopsphere,Karur, India</p>
          </div>

          {/* Social Media Section */}
          <div className="footer-social">
            <h3>Follow Us</h3>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <FaInstagram />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 ShopSphere. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
