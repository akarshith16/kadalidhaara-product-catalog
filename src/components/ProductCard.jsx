import React, { useState } from 'react';
import { useInquiry } from '../context/InquiryContext';
import { Plus, Check, Eye } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToBasket, setQuickViewProduct } = useInquiry();
  const [isAdded, setIsAdded] = useState(false);

  const unitLabel = product.unit || 'pc';

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToBasket(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1200);
  };

  return (
    <div className="product-card" onClick={() => setQuickViewProduct(product)} title="View product details">
      <div className="product-image-container">
        <img src={`/${product.image}`} alt={product.name} loading="lazy" />

        <div className="quick-view-hover-btn">
          <Eye size={15} /> Quick View
        </div>
      </div>

      <div className="product-info">
        <div className="product-category-row">
          <span className="card-category">{product.category}</span>
          <span className="card-ref">#KD-{String(product.id).padStart(3, '0')}</span>
        </div>

        <h3 className="card-title">{product.name}</h3>

        <div className="card-spec-row">
          <span className="dimensions">{product.dimensions || 'Standard Natural Grade'}</span>
        </div>

        <div className="card-price-row">
          <div className="price-tag">
            <span className="currency">₹</span>
            <span className="amount">{product.price}</span>
            <span className="unit">/{unitLabel}</span>
          </div>
        </div>

        <div className="card-actions-single" onClick={(e) => e.stopPropagation()}>
          <button
            className={`btn-card-rfq ${isAdded ? 'added' : ''}`}
            onClick={handleAddToCart}
          >
            {isAdded ? (
              <>
                <Check size={15} /> Added to Cart
              </>
            ) : (
              <>
                <Plus size={15} /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
