import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import allProductsData from '../products_mapped.json';
import ProductCard from '../components/ProductCard';
import CatalogFilters from '../components/CatalogFilters';
import HeroSection from '../components/HeroSection';
import SEOHead from '../components/SEOHead';
import { filterAndSortProducts } from '../utils/filterProducts';

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All Categories';
  const initialQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedMaterial, setSelectedMaterial] = useState('All Materials');
  const [selectedPriceRange, setSelectedPriceRange] = useState({ label: 'All Prices', min: 0, max: Infinity });
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const catParam = searchParams.get('category');
    const qParam = searchParams.get('q');
    if (catParam) setSelectedCategory(catParam);
    if (qParam !== null) setSearchQuery(qParam);
  }, [searchParams]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    setSelectedMaterial('All Materials');
    setSelectedPriceRange({ label: 'All Prices', min: 0, max: Infinity });
    setSortBy('featured');
    setSearchParams({});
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

  const productListSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name:
        selectedCategory !== 'All Categories'
          ? `${selectedCategory} — Kadali Dhaara Naturals`
          : 'Kadali Dhaara Naturals Complete Product Catalog',
      numberOfItems: filteredProducts.length,
      itemListElement: filteredProducts.slice(0, 40).map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Product',
          name: p.name,
          sku: `KD-${String(p.id).padStart(3, '0')}`,
          category: p.category,
          image: `https://www.kadalidhaara.com/${p.image}`,
          description: p.originalText || `${p.name} by Kadali Dhaara Naturals`,
          brand: { '@type': 'Brand', name: 'Kadali Dhaara Naturals' },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: String(p.price),
            availability: 'https://schema.org/InStock',
            url: `https://www.kadalidhaara.com/shop?category=${encodeURIComponent(p.category)}`,
          },
        },
      })),
    }),
    [filteredProducts, selectedCategory]
  );

  const pageTitle =
    selectedCategory !== 'All Categories'
      ? `${selectedCategory} (${filteredProducts.length} Products) | Kadali Dhaara Naturals`
      : `Shop All ${allProductsData.length} Natural Products | Kadali Dhaara Naturals`;

  const pagePath =
    selectedCategory !== 'All Categories'
      ? `/shop?category=${encodeURIComponent(selectedCategory)}`
      : '/shop';

  return (
    <div className="catalog-master-page">
      <SEOHead
        title={pageTitle}
        description="Browse Kadali Dhaara Naturals: banana fibre baskets, trays & mats, biodegradable rice-husk parcel boxes, biriyani boxes & square plates, raw banana yarns, and dehydrated onion, garlic, moringa & fruit powders."
        path={pagePath}
        jsonLd={productListSchema}
      />

      <HeroSection
        title="Shop Kadali Dhaara"
        subtitle="Browse all 72 natural products — handcrafted banana-fibre decor, biodegradable tableware, yarns & dehydrated produce."
        imageClass="hero-home"
      />

      <div className="catalog-content-container" style={{ paddingTop: '2rem' }}>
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
    </div>
  );
};

export default Catalog;
