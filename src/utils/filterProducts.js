/**
 * Shared filtering and sorting helper for Kadali Dhaara's unified 88-SKU catalog.
 */
export function filterAndSortProducts(
  products,
  {
    searchQuery = '',
    selectedCategory = 'All Categories',
    selectedMaterial = 'All Materials',
    selectedPriceRange = { label: 'All Prices', min: 0, max: Infinity },
    sortBy = 'featured',
  }
) {
  let result = [...products];

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.vertical && p.vertical.toLowerCase().includes(q)) ||
        (p.material && p.material.toLowerCase().includes(q)) ||
        (p.dimensions && p.dimensions.toLowerCase().includes(q)) ||
        (p.originalText && p.originalText.toLowerCase().includes(q))
    );
  }

  if (selectedCategory !== 'All Categories') {
    result = result.filter((p) => p.category === selectedCategory);
  }

  if (selectedMaterial !== 'All Materials') {
    if (selectedMaterial === 'Banana Bark') {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes('bark') ||
          (p.originalText && p.originalText.toLowerCase().includes('bark'))
      );
    } else if (selectedMaterial === 'Jute Blends') {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes('jute') ||
          p.category === 'Jute Products' ||
          (p.originalText && p.originalText.toLowerCase().includes('jute'))
      );
    } else if (selectedMaterial === 'Rice Husk & Natural Fiber') {
      result = result.filter((p) => p.category === 'Biodegradable Tableware');
    } else if (selectedMaterial === 'Natural Foods & Spices') {
      result = result.filter((p) =>
        ['Dehydrated Veg & Fruit', 'Spice Powders', 'Dry Fruits & Nuts'].includes(p.category)
      );
    } else if (selectedMaterial === 'Banana Fiber') {
      result = result.filter(
        (p) =>
          p.category === 'Banana Fibre & Yarn' ||
          (p.vertical === 'Handcrafted Banana Fibre' &&
            !p.name.toLowerCase().includes('bark') &&
            !p.name.toLowerCase().includes('jute'))
      );
    }
  }

  if (selectedPriceRange && selectedPriceRange.label !== 'All Prices') {
    result = result.filter((p) => {
      if (String(p.price).toLowerCase().includes('bulk')) return false;
      const priceNum = parseFloat(String(p.price).replace(/[^0-9.]/g, '')) || 0;
      return priceNum >= selectedPriceRange.min && priceNum <= selectedPriceRange.max;
    });
  }

  if (sortBy === 'price_asc') {
    result.sort((a, b) => {
      const pa = parseFloat(String(a.price).replace(/[^0-9.]/g, '')) || 999999;
      const pb = parseFloat(String(b.price).replace(/[^0-9.]/g, '')) || 999999;
      return pa - pb;
    });
  } else if (sortBy === 'price_desc') {
    result.sort((a, b) => {
      const pa = parseFloat(String(a.price).replace(/[^0-9.]/g, '')) || -1;
      const pb = parseFloat(String(b.price).replace(/[^0-9.]/g, '')) || -1;
      return pb - pa;
    });
  } else if (sortBy === 'name_asc') {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  return result;
}
