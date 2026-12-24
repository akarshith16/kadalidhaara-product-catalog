import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import allProductsData from '../products_mapped.json';
import ProductCard from '../components/ProductCard';
import CatalogFilters from '../components/CatalogFilters';
import HeroSection from '../components/HeroSection';
import { filterAndSortProducts } from '../utils/filterProducts';

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All Categories';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedMaterial, setSelectedMaterial] = useState('All Materials');
  const [selectedPriceRange, setSelectedPriceRange] = useState({ label: 'All Prices', min: 0, max: Infinity });
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam) {
      setSelectedCategory(catParam);
    }
  }, [searchParams]);

  useEffect(() => {
    document.title = `Shop All Products (${allProductsData.length}) | Kadali Dhaara Naturals`;
  }, []);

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

  return (
    <div className="catalog-master-page">
      <HeroSection
        title="Shop Kadali Dhaara"
        subtitle="Browse all 80 natural products — handcrafted banana-fibre decor, biodegradable tableware, yarns, dehydrated produce & dry fruits."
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
