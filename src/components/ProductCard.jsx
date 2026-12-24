import React, { useState, useRef } from 'react';
import { useInquiry } from '../context/InquiryContext';
import { Plus, Check, Eye } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToBasket, setQuickViewProduct } = useInquiry();
  const [isAdded, setIsAdded] = useState(false);
  const cardRef = useRef(null);

  const unitLabel = product.unit || 'pc';

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToBasket(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1200);
  };

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = -((y - rect.height / 2) / (rect.height / 2)) * 6;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 6;
    cardRef.current.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    cardRef.current.style.setProperty('--gx', `${((x / rect.width) * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty('--gy', `${((y / rect.height) * 100).toFixed(1)}%`);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--rx', '0deg');
    cardRef.current.style.setProperty('--ry', '0deg');
  };

  return (
    <div className="product-card-perspective">
      <div
        ref={cardRef}
        className="product-card product-card-3d"
        onClick={() => setQuickViewProduct(product)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        title="View product details"
      >
        <div className="card-3d-sheen" />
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
    </div>
  );
};

export default ProductCard;
