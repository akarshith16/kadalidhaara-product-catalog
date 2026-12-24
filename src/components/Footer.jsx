import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section footer-brand-col">
          <div className="footer-logo-wrap">
            <img src="/images/logo.jpg" alt="Kadali Dhaara Naturals" className="footer-logo-img" />
          </div>
          <h3>Kadali Dhaara Naturals</h3>
          <p>
            100% natural, biodegradable &amp; handcrafted products from Pulivendula, Andhra Pradesh — banana fibre decor, biodegradable tableware, natural yarns, dehydrated produce, and dry fruits.
          </p>
          <p style={{ marginTop: '0.75rem' }}><strong>Email:</strong> kadalidhaara@gmail.com</p>
          <p><strong>WhatsApp / Call:</strong> +91 91102 51901</p>
        </div>

        <div className="footer-section">
          <h4>Shop Categories</h4>
          <ul>
            <li><Link to="/shop">All Products (80)</Link></li>
            <li><Link to="/shop?category=Baskets%20%26%20Trays">Banana Fibre Crafts</Link></li>
            <li><Link to="/shop?category=Biodegradable%20Tableware">Biodegradable Tableware</Link></li>
            <li><Link to="/shop?category=Banana%20Fibre%20%26%20Yarn">Banana Fibre &amp; Yarns</Link></li>
            <li><Link to="/shop?category=Dehydrated%20Veg%20%26%20Fruit">Dehydrated Veg &amp; Fruit</Link></li>
            <li><Link to="/shop?category=Dry%20Fruits%20%26%20Nuts">Premium Dry Fruits &amp; Nuts</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/bulk-orders">Bulk Orders &amp; Wholesale</Link></li>
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Kadali Dhaara Naturals. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
