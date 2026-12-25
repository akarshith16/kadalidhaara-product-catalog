import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Truck, Leaf, Package, PhoneCall } from 'lucide-react';
import allProductsData from '../products_mapped.json';
import ProductCard from '../components/ProductCard';
import Hero3DShowcase from '../components/Hero3DShowcase';
import { RevealSection } from '../components/ScrollEffects';
import SEOHead from '../components/SEOHead';

const categories = [
  {
    title: 'Handcrafted Banana Fibre',
    count: '47 Products',
    desc: 'Woven baskets, fruit trays, planters, bags, and eco home utilities.',
    image: '/images/hotels_1_enhanced.png',
    link: '/shop?category=Baskets%20%26%20Trays',
  },
  {
    title: 'Biodegradable Tableware',
    count: '13 Products',
    desc: 'Rice-husk & natural fiber parcel boxes, square plates, bowls, cups & spoons.',
    image: '/images/products/ecom-square-plates.jpg',
    link: '/shop?category=Biodegradable%20Tableware',
  },
  {
    title: 'Banana Fibre & Yarns',
    count: '6 Grades',
    desc: 'Raw banana fibre, cotton-blended yarns, and naturally dyed weaving skeins.',
    image: '/images/products/ecom-banana-yarn.jpg',
    link: '/shop?category=Banana%20Fibre%20%26%20Yarn',
  },
  {
    title: 'Dehydrated Veg & Fruit',
    count: '6 Varieties',
    desc: 'Pure onion & garlic flakes/powder, ginger, moringa, fruit & leafy powders.',
    image: '/images/products/ecom-dehydrated-onion-garlic.jpg',
    link: '/shop?category=Dehydrated%20Veg%20%26%20Fruit',
  },
];

const featuredIds = [1, 2, 115, 120, 128, 133, 135, 4];

const Home = () => {
  useEffect(() => {
    document.title = 'Kadali Dhaara Naturals | Sustainable Crafts, Tableware & Natural Foods';
  }, []);

  const featuredProducts = useMemo(() => {
    return featuredIds
      .map((id) => allProductsData.find((p) => p.id === id))
      .filter(Boolean);
  }, []);

  return (
    <div className="home-page">
      <SEOHead
        title="Kadali Dhaara Naturals | Banana Fibre Crafts, Biodegradable Tableware, Yarns & Dehydrated Foods"
        description="Shop Kadali Dhaara Naturals for handcrafted banana fibre baskets, trays, mats & bags, biodegradable rice-husk plates, parcel boxes & biriyani boxes, raw banana fibre yarns, and 100% natural dehydrated vegetables & fruit powders."
        path="/"
      />
      {/* Clean E-Commerce Hero */}
      <section className="home-header-strip">
        <div className="home-strip-grid">
          <div className="home-strip-content">
            <div className="strip-badge-row">
              <span className="strip-badge">
                <Sparkles size={13} /> Crafted in Pulivendula, Andhra Pradesh
              </span>
              <span className="strip-badge-sub">100% Natural • Biodegradable • Pan-India Delivery</span>
            </div>
            <h1>Earth-Crafted Essentials for Every Home &amp; Table</h1>
            <p className="strip-desc">
              Shop handcrafted banana-fibre homeware, biodegradable rice-husk tableware, natural weaving yarns, and pure dehydrated produce — all 100% plastic-free and chemical-free.
            </p>
            <div className="hero-cta-row">
              <Link to="/shop" className="btn-hero-primary">
                Shop All Products <ArrowRight size={16} />
              </Link>
              <Link to="/bulk-orders" className="btn-hero-wa">
                Bulk &amp; Wholesale Orders
              </Link>
            </div>
          </div>

          <div className="home-strip-logo-card">
            <Hero3DShowcase />
          </div>
        </div>
      </section>

      {/* Shop by Category (5 Clean Verticals) */}
      <RevealSection>
        <section className="verticals-showcase-section">
          <div className="verticals-header">
            <div>
              <span className="section-eyebrow">Shop by Category</span>
              <h2>Explore Our Four Natural Collections</h2>
            </div>
            <Link to="/shop" className="vertical-link-cta" style={{ fontSize: '0.95rem' }}>
              View All 72 Products <ArrowRight size={16} />
            </Link>
          </div>

          <div className="verticals-grid verticals-grid-4">
            {categories.map((cat, idx) => (
              <RevealSection key={cat.title} delay={idx * 70}>
                <Link to={cat.link} className="vertical-card" style={{ height: '100%' }}>
                  <div className="vertical-img-wrap">
                    <img src={cat.image} alt={cat.title} loading="lazy" />
                  </div>
                  <div className="vertical-body">
                    <div className="vertical-top-row">
                      <h3>{cat.title}</h3>
                      <span className="vertical-count">{cat.count}</span>
                    </div>
                    <p>{cat.desc}</p>
                    <span className="vertical-link-cta">
                      Shop Collection <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </section>
      </RevealSection>

      {/* Featured Best-Sellers */}
      <RevealSection>
        <section className="home-catalog-section">
          <div className="catalog-content-container">
            <div className="home-catalog-bar">
              <div className="home-catalog-heading">
                <h2>Customer Favorites</h2>
                <p>Handpicked best-sellers across crafts, tableware, yarns, and natural pantry essentials.</p>
              </div>
              <Link to="/shop" className="btn-download-linesheet">
                Browse Full Store (72 Items) <ArrowRight size={15} />
              </Link>
            </div>

            <div className="products-grid">
              {featuredProducts.map((product, idx) => (
                <RevealSection key={product.id} delay={(idx % 4) * 65}>
                  <ProductCard product={product} />
                </RevealSection>
              ))}
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Dedicated Bulk Orders Section */}
      <RevealSection>
        <section className="bulk-callout-section">
          <div className="bulk-callout-card">
            <div className="bulk-callout-text">
              <span className="bulk-eyebrow"><Package size={14} /> For Businesses, Events &amp; Catering</span>
              <h2>Ordering in Bulk or Need Custom Branding?</h2>
              <p>
                We supply hotels, restaurants, cloud kitchens, weddings, and corporate gifting teams with tiered wholesale pricing, custom-sized packaging, and pan-India dispatch.
              </p>
            </div>
            <div className="bulk-callout-actions">
              <Link to="/bulk-orders" className="btn-hero-primary">
                Explore Bulk Orders <ArrowRight size={16} />
              </Link>
              <a
                href="https://wa.me/919110251901?text=Hi%20Kadali%20Dhaara%20Team%2C%20I%20would%20like%20to%20inquire%20about%20a%20bulk%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-bulk-wa-outline"
              >
                <PhoneCall size={15} /> WhatsApp: +91 91102 51901
              </a>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Trust Pillars */}
      <RevealSection>
        <section className="value-props-strip">
        <div className="prop-item">
          <Leaf size={20} className="prop-icon" />
          <div>
            <strong>100% Natural &amp; Plastic-Free</strong>
            <span>Biodegradable materials &amp; chemical-free foods</span>
          </div>
        </div>
        <div className="prop-item">
          <ShieldCheck size={20} className="prop-icon" />
          <div>
            <strong>Artisan-Made in Pulivendula</strong>
            <span>Supporting rural women weavers &amp; local farmers</span>
          </div>
        </div>
        <div className="prop-item">
          <Truck size={20} className="prop-icon" />
          <div>
            <strong>Fast Pan-India Dispatch</strong>
            <span>Carefully packed &amp; shipped within 2–5 days</span>
          </div>
        </div>
      </section>
      </RevealSection>
    </div>
  );
};

export default Home;
