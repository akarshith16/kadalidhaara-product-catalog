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
            Unified B2B & bulk natural products house from Pulivendula, Andhra Pradesh — spanning handcrafted banana fibre decor, biodegradable tableware, natural yarns, dehydrated produce, Indian spices, and dry fruits.
          </p>
          <p style={{ marginTop: '0.75rem' }}><strong>Email:</strong> kadalidhaara@gmail.com</p>
          <p><strong>WhatsApp / Call:</strong> +91 91102 51901</p>
          <p><strong>Web:</strong> KadaliDhaara.com</p>
        </div>

        <div className="footer-section">
          <h4>Product Verticals</h4>
          <ul>
            <li><Link to="/catalog">All Products (88 SKUs)</Link></li>
            <li><Link to="/catalog?category=Baskets%20%26%20Trays">Banana Fibre & Bark Crafts</Link></li>
            <li><Link to="/catalog?category=Biodegradable%20Tableware">Biodegradable Tableware</Link></li>
            <li><Link to="/catalog?category=Banana%20Fibre%20%26%20Yarn">Banana Fibre & Cotton Yarns</Link></li>
            <li><Link to="/catalog?category=Dehydrated%20Veg%20%26%20Fruit">Dehydrated Veg & Fruit</Link></li>
            <li><Link to="/catalog?category=Spice%20Powders">Indian Spice Powders</Link></li>
            <li><Link to="/catalog?category=Dry%20Fruits%20%26%20Nuts">Premium Dry Fruits & Nuts</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Industries & Info</h4>
          <ul>
            <li><Link to="/industry/hotels">Hotels, Resorts & Homestays</Link></li>
            <li><Link to="/industry/food">Food Brands & Cloud Kitchens</Link></li>
            <li><Link to="/industry/corporate">Corporate Gifting</Link></li>
            <li><Link to="/industry/weddings">Weddings & Events</Link></li>
            <li><Link to="/bulk-orders">Bulk Orders & MOQs</Link></li>
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/contact">Contact B2B Desk</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Kadali Dhaara Naturals. All rights reserved. • 100% Natural, Sustainable & Export Ready.</p>
      </div>
    </footer>
  );
};

export default Footer;
