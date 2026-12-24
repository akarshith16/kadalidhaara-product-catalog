import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Globe, Leaf, FileText, PhoneCall } from 'lucide-react';
import allProductsData from '../products_mapped.json';
import ProductCard from '../components/ProductCard';
import CatalogFilters from '../components/CatalogFilters';
import { useInquiry } from '../context/InquiryContext';
import { filterAndSortProducts } from '../utils/filterProducts';

const verticals = [
  {
    title: 'Handcrafted Banana Fibre & Bark',
    count: '47 SKUs',
    desc: 'Artisan-woven baskets, fruit trays, planters, handbags, pooja mats, and wedding hampers.',
    image: '/images/hotels_1_enhanced.png',
    category: 'Baskets & Trays',
    tag: 'Craft Heritage',
  },
  {
    title: 'Biodegradable Tableware & Packaging',
    count: '13 SKUs',
    desc: 'Rice-husk & natural-fiber parcel boxes, biriyani boxes, meal trays, plates, bowls, cups & spoons.',
    image: '/images/verticals/biodegradable-packaging.jpg',
    category: 'Biodegradable Tableware',
    tag: 'Zero Plastic',
  },
  {
    title: 'Banana Fibre & Cotton Yarns',
    count: '6 Grades',
    desc: 'High-tensile raw banana fibre, natural cotton blends, dyed skeins, cones, and fine-count yarns.',
    image: '/images/verticals/banana-fibre-yarn.jpg',
    category: 'Banana Fibre & Yarn',
    tag: 'Textile Raw Material',
  },
  {
    title: 'Dehydrated Veg, Fruit & Powders',
    count: '6 Bulk Lines',
    desc: 'Export-grade onion & garlic flakes/powder, ginger, moringa, fruit powders, and leafy greens.',
    image: '/images/verticals/dehydrated-veg-fruit.jpg',
    category: 'Dehydrated Veg & Fruit',
    tag: '100% Chemical-Free',
  },
  {
    title: 'Premium Indian Spice Powders',
    count: '8 Varieties',
    desc: 'Turmeric (3% curcumin), chilli, sambar masala, curry leaves, Tellicherry pepper, cumin & moringa.',
    image: '/images/verticals/spice-powders.jpg',
    category: 'Spice Powders',
    tag: 'Export Quality',
  },
  {
    title: 'Premium Dry Fruits & Nuts',
    count: '8 Varieties',
    desc: 'Handpicked almonds, cashews, pistachios, golden raisins, walnuts, dates, figs & apricots.',
    image: '/images/verticals/dry-fruits-nuts.jpg',
    category: 'Dry Fruits & Nuts',
    tag: 'Bulk & Gifting',
  },
];

const Home = () => {
  const { setLineSheetData } = useInquiry();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedMaterial, setSelectedMaterial] = useState('All Materials');
  const [selectedPriceRange, setSelectedPriceRange] = useState({ label: 'All Prices', min: 0, max: Infinity });
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    document.title = 'Kadali Dhaara Naturals | Sustainable Crafts, Packaging, Yarns & Natural Foods';
  }, []);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    setSelectedMaterial('All Materials');
    setSelectedPriceRange({ label: 'All Prices', min: 0, max: Infinity });
    setSortBy('featured');
  };

  const handleSelectVertical = (category) => {
    setSelectedCategory(category);
    const el = document.getElementById('products-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(allProductsData, {
        searchQuery,
        selectedCategory,
        selectedMaterial,
        selectedPriceRange,
        sortBy,
      }),
    [searchQuery, selectedCategory, selectedMaterial, selectedPriceRange, sortBy]
  );

  const openLineSheet = () => {
    setLineSheetData({
      title: selectedCategory !== 'All Categories' ? selectedCategory : 'Kadali Dhaara Master Collection',
      subtitle: `Curated assortment of ${filteredProducts.length} natural & sustainable products`,
      products: filteredProducts,
    });
  };

  const industries = [
    { title: 'Hotels, Resorts & Homestays', path: '/industry/hotels', image: '/images/hotels_1_enhanced.png' },
    { title: 'Food Brands & Cloud Kitchens', path: '/industry/food', image: '/images/verticals/biodegradable-packaging.jpg' },
    { title: 'Corporate Gifting', path: '/industry/corporate', image: '/images/verticals/dry-fruits-nuts.jpg' },
    { title: 'Weddings & Events', path: '/industry/weddings', image: '/images/weddings_99_enhanced.png' },
    { title: 'Lifestyle & Home Decor', path: '/industry/lifestyle', image: '/images/lifestyle_101_enhanced.png' },
    { title: 'Ayurveda / Wellness / Yoga', path: '/industry/wellness', image: '/images/yogamat_wellness.png' },
    { title: 'Interior Designers & Studios', path: '/industry/interiors', image: '/images/lifestyle_110_enhanced.png' },
  ];

  return (
    <div className="home-page">
      {/* Brand Persona Hero Strip */}
      <section className="home-header-strip">
        <div className="home-strip-grid">
          <div className="home-strip-content">
            <div className="strip-badge-row">
              <span className="strip-badge">
                <Sparkles size={13} /> 88 Natural & Sustainable Products • Pulivendula, AP
              </span>
              <span className="strip-badge-sub">100% Natural • Biodegradable • B2B & Export Ready</span>
            </div>
            <h1>From Farm, Fibre &amp; Artisan Hands to Global Business</h1>
            <p className="strip-desc">
              <strong>Kadali Dhaara Naturals</strong> is your unified B2B sourcing partner for handcrafted banana-fibre decor, biodegradable rice-husk tableware, natural yarns, dehydrated produce, authentic Indian spices, and premium dry fruits.
            </p>
            <div className="hero-cta-row">
              <a href="#products-catalog" className="btn-hero-primary">
                Browse All 88 Products <ArrowRight size={16} />
              </a>
              <a
                href="https://wa.me/919110251901?text=Hi%20Kadali%20Dhaara%20Team%2C%20I%20would%20like%20to%20request%20a%20bulk%20wholesale%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero-wa"
              >
                <PhoneCall size={15} /> WhatsApp B2B Desk (+91 91102 51901)
              </a>
            </div>
          </div>

          <div className="home-strip-logo-card">
            <img src="/images/logo.jpg" alt="Kadali Dhaara Naturals Logo" className="hero-brand-logo" />
          </div>
        </div>
      </section>

      {/* 6 Unified Product Verticals Showcase */}
      <section className="verticals-showcase-section">
        <div className="verticals-header">
          <div>
            <span className="section-eyebrow">Six Unified Product Verticals</span>
            <h2>Everything We Craft, Pack &amp; Supply</h2>
          </div>
          <p className="verticals-sub">Click any vertical to filter the live catalog below and add items directly to your RFQ Quote Basket.</p>
        </div>

        <div className="verticals-grid">
          {verticals.map((v) => (
            <button
              key={v.title}
              type="button"
              className={`vertical-card ${selectedCategory === v.category ? 'active-vertical' : ''}`}
              onClick={() => handleSelectVertical(v.category)}
            >
              <div className="vertical-img-wrap">
                <img src={v.image} alt={v.title} loading="lazy" />
                <span className="vertical-tag">{v.tag}</span>
              </div>
              <div className="vertical-body">
                <div className="vertical-top-row">
                  <h3>{v.title}</h3>
                  <span className="vertical-count">{v.count}</span>
                </div>
                <p>{v.desc}</p>
                <span className="vertical-link-cta">
                  Explore Line <ArrowRight size={14} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Main Interactive Product Catalog */}
      <section className="home-catalog-section" id="products-catalog">
        <div className="catalog-content-container">
          <div className="home-catalog-bar">
            <div className="home-catalog-heading">
              <h2>Unified Master Catalog ({filteredProducts.length} Items)</h2>
              <p>Click any product for bulk tiers, specifications, or instant RFQ addition.</p>
            </div>
            <button className="btn-download-linesheet" onClick={openLineSheet}>
              <FileText size={16} /> View &amp; Print Line Sheet ({filteredProducts.length} items)
            </button>
          </div>

          <CatalogFilters
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedMaterial={selectedMaterial}
            setSelectedMaterial={setSelectedMaterial}
            selectedPriceRange={selectedPriceRange}
            setSelectedPriceRange={setSelectedPriceRange}
            sortBy={sortBy}
            setSortBy={setSortBy}
            totalResults={filteredProducts.length}
            onReset={handleReset}
            openLineSheet={openLineSheet}
          />

          <div className="catalog-grid-wrapper">
            {filteredProducts.length === 0 ? (
              <div className="no-results-box">
                <h3>No products match your active filters</h3>
                <p>Try clearing your search query or adjusting the category and material filters.</p>
                <button className="btn-reset-large" onClick={handleReset}>
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Value Props / Trust Banner */}
      <section className="value-props-strip">
        <div className="prop-item">
          <Leaf size={20} className="prop-icon" />
          <div>
            <strong>100% Natural &amp; Biodegradable</strong>
            <span>Zero plastics, zero chemical additives</span>
          </div>
        </div>
        <div className="prop-item">
          <ShieldCheck size={20} className="prop-icon" />
          <div>
            <strong>Direct Source &amp; Artisan Pricing</strong>
            <span>Pulivendula craft clusters &amp; farm sourcing</span>
          </div>
        </div>
        <div className="prop-item">
          <Globe size={20} className="prop-icon" />
          <div>
            <strong>Custom Branding &amp; Bulk Export</strong>
            <span>Private labels, moisture-sealed freight</span>
          </div>
        </div>
      </section>

      {/* Curated Collections by Industry */}
      <section className="industries-section">
        <div className="section-header">
          <h2>Curated Solutions by Industry</h2>
          <p>Explore tailored assortments across hospitality, foodservice, textiles, gifting, and retail.</p>
        </div>

        <div className="industries-grid">
          {industries.map((ind) => (
            <Link to={ind.path} key={ind.path} className="industry-card">
              <div className="industry-card-img-wrapper">
                <img src={ind.image} alt={ind.title} loading="lazy" />
                <div className="industry-card-overlay" />
              </div>
              <div className="industry-card-content">
                <h3>{ind.title}</h3>
                <span className="explore-link">
                  View Collection <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Artisan Impact Banner */}
      <section className="artisan-banner">
        <div className="artisan-banner-content">
          <h2>Rooted in Pulivendula, Andhra Pradesh</h2>
          <p>Empowering rural women artisans and local farmers to deliver export-grade natural crafts, tableware, and farm produce.</p>
          <Link to="/about" className="btn-secondary-outline">
            Read Our Story
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
