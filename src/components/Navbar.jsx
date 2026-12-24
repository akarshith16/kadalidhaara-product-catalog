import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Grid, PhoneCall, ChevronDown } from 'lucide-react';
import { useInquiry } from '../context/InquiryContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isIndustryOpenMobile, setIsIndustryOpenMobile] = useState(false);
  const { totalItemsCount, setIsDrawerOpen } = useInquiry();
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
    setIsIndustryOpenMobile(false);
  }, [location.pathname, location.search]);

  const closeMenu = () => {
    setIsOpen(false);
    setIsIndustryOpenMobile(false);
  };

  return (
    <header className="navbar-wrapper">
      <div className="top-announcement-bar">
        <span className="announcement-text">
          🌿 Kadali Dhaara Naturals • Crafts, Biodegradable Packaging, Yarns, Dehydrated Foods, Spices & Dry Fruits • Bulk & Export Ready
        </span>
        <a href="https://wa.me/919110251901" target="_blank" rel="noopener noreferrer" className="top-wa-link">
          <PhoneCall size={12} /> B2B & Bulk Desk: +91 91102 51901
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

          <Link to="/catalog" onClick={closeMenu} className={`catalog-link-highlight ${location.pathname === '/catalog' ? 'active' : ''}`}>
            <Grid size={15} /> All Products (88)
          </Link>

          <div className="dropdown">
            <button
              className="dropbtn"
              onClick={() => setIsIndustryOpenMobile(!isIndustryOpenMobile)}
              aria-expanded={isIndustryOpenMobile}
            >
              Verticals & Industries <ChevronDown size={14} className={`chevron-icon ${isIndustryOpenMobile ? 'rotated' : ''}`} />
            </button>
            <div className={`dropdown-content ${isIndustryOpenMobile ? 'mobile-expanded' : ''}`}>
              <Link to="/catalog?category=Biodegradable%20Tableware" onClick={closeMenu}>Biodegradable Tableware & Packaging</Link>
              <Link to="/catalog?category=Banana%20Fibre%20%26%20Yarn" onClick={closeMenu}>Banana Fibre & Yarns</Link>
              <Link to="/catalog?category=Dehydrated%20Veg%20%26%20Fruit" onClick={closeMenu}>Dehydrated Veg & Fruit Powders</Link>
              <Link to="/catalog?category=Spice%20Powders" onClick={closeMenu}>Premium Indian Spice Powders</Link>
              <Link to="/catalog?category=Dry%20Fruits%20%26%20Nuts" onClick={closeMenu}>Premium Dry Fruits & Nuts</Link>
              <div className="dropdown-divider" />
              <Link to="/industry/hotels" onClick={closeMenu}>Hotels, Resorts & Homestays</Link>
              <Link to="/industry/food" onClick={closeMenu}>Food Brands & Cloud Kitchens</Link>
              <Link to="/industry/corporate" onClick={closeMenu}>Corporate Gifting</Link>
              <Link to="/industry/weddings" onClick={closeMenu}>Weddings & Events</Link>
              <Link to="/industry/lifestyle" onClick={closeMenu}>Lifestyle & Home Decor</Link>
              <Link to="/industry/wellness" onClick={closeMenu}>Ayurveda / Wellness / Yoga</Link>
              <Link to="/industry/interiors" onClick={closeMenu}>Interior Designers & Studios</Link>
            </div>
          </div>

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
              <PhoneCall size={16} /> WhatsApp Inquiry Desk
            </a>
          </div>
        </div>

        <div className="nav-right-actions">
          <button
            className="btn-nav-rfq"
            onClick={() => setIsDrawerOpen(true)}
            title="View Quote Request Basket"
            aria-label="View Quote Request Basket"
          >
            <ShoppingBag size={18} />
            <span className="nav-rfq-text">Quote Basket</span>
            {totalItemsCount > 0 && <span className="nav-badge-pill">{totalItemsCount}</span>}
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
