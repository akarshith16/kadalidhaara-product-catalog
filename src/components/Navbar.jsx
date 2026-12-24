import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, PhoneCall } from 'lucide-react';
import { useInquiry } from '../context/InquiryContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { basket, setIsDrawerOpen } = useInquiry();
  const location = useLocation();

  const cartItemCount = basket.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.search]);

  const closeMenu = () => setIsOpen(false);

  const isShopActive = location.pathname === '/shop' || location.pathname === '/catalog';

  return (
    <header className="navbar-wrapper">
      <div className="top-announcement-bar">
        <span className="announcement-text">
          🌿 100% Natural, Biodegradable &amp; Handcrafted • Pan-India Shipping
        </span>
        <a href="https://wa.me/919110251901" target="_blank" rel="noopener noreferrer" className="top-wa-link">
          <PhoneCall size={12} /> Order / Support: +91 91102 51901
        </a>
      </div>

      <nav className="navbar">
        <div className="nav-brand">
          <Link to="/" onClick={closeMenu} className="brand-logo-link">
            <img src="/images/logo-mark.jpg" alt="Kadali Dhaara Logo" className="nav-logo-img" />
            <div className="brand-text-stack">
              <span className="brand-primary">KadaliDhaara</span>
              <span className="brand-sub">Naturals</span>
            </div>
          </Link>
        </div>

        {isOpen && <div className="nav-mobile-backdrop" onClick={closeMenu} />}

        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <div className="mobile-nav-header">
            <div className="brand-logo-link">
              <img src="/images/logo-mark.jpg" alt="Kadali Dhaara Logo" className="nav-logo-img" />
              <div className="brand-text-stack">
                <span className="brand-primary">KadaliDhaara</span>
                <span className="brand-sub">Naturals</span>
              </div>
            </div>
            <button className="btn-close-mobile-nav" onClick={closeMenu} aria-label="Close menu">
              <X size={24} />
            </button>
          </div>

          <Link to="/" onClick={closeMenu} className={location.pathname === '/' ? 'active' : ''}>
            Home
          </Link>

          <Link to="/shop" onClick={closeMenu} className={isShopActive ? 'active' : ''}>
            Shop
          </Link>

          <Link to="/bulk-orders" onClick={closeMenu} className={location.pathname === '/bulk-orders' ? 'active' : ''}>
            Bulk Orders
          </Link>

          <Link to="/about" onClick={closeMenu} className={location.pathname === '/about' ? 'active' : ''}>
            Our Story
          </Link>

          <Link to="/contact" onClick={closeMenu} className={location.pathname === '/contact' ? 'active' : ''}>
            Contact
          </Link>

          <div className="mobile-nav-footer">
            <a href="https://wa.me/919110251901" target="_blank" rel="noopener noreferrer" className="btn-mobile-wa">
              <PhoneCall size={16} /> WhatsApp Us: +91 91102 51901
            </a>
          </div>
        </div>

        <div className="nav-right-actions">
          <button
            className="btn-nav-rfq"
            onClick={() => setIsDrawerOpen(true)}
            title="Open Shopping Cart"
            aria-label="Open Shopping Cart"
          >
            <ShoppingBag size={18} />
            <span className="nav-rfq-text">Cart</span>
            {cartItemCount > 0 && <span className="nav-badge-pill">{cartItemCount}</span>}
          </button>

          <button
            className="menu-icon-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
