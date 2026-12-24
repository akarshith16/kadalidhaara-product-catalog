import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import allProductsData from '../products_mapped.json';
import ProductCard from '../components/ProductCard';
import CatalogFilters from '../components/CatalogFilters';
import HeroSection from '../components/HeroSection';
import { useInquiry } from '../context/InquiryContext';
import { FileText } from 'lucide-react';
import { filterAndSortProducts } from '../utils/filterProducts';

const Catalog = () => {
  const { setLineSheetData } = useInquiry();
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
    document.title = `Full Product Catalog (${allProductsData.length} Items) | Kadali Dhaara Naturals`;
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

  const openLineSheet = () => {
    setLineSheetData({
      title: selectedCategory !== 'All Categories' ? selectedCategory : 'Full Wholesale Collection',
      subtitle: `Curated assortment of ${filteredProducts.length} natural & sustainable products`,
      products: filteredProducts,
    });
  };

  return (
    <div className="catalog-master-page">
      <HeroSection
        title="Complete Natural Product Collection"
        subtitle={`${allProductsData.length} Sustainable, Export-Ready Crafts, Biodegradable Packaging, Yarns, Spices & Dry Fruits`}
        imageClass="hero-home"
      />

      <div className="catalog-content-container">
        <div className="catalog-action-banner">
          <div className="banner-text">
            <h3>Master B2B &amp; Wholesale Catalog</h3>
            <p>Click any product to view unit prices, MOQs, or add directly to your RFQ Quote Basket.</p>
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
    </div>
  );
};

export default Catalog;
