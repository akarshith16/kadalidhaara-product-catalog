import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useInquiry } from '../context/InquiryContext';
import { X, Check, ShoppingBag, MessageCircle, ShieldCheck, Truck, Layers, Ruler } from 'lucide-react';

const ProductQuickView = () => {
  const { quickViewProduct, setQuickViewProduct, addToBasket } = useInquiry();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [addedAnimation, setAddedAnimation] = useState(false);
  const stageRef = useRef(null);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const unitLabel = product.unit || 'pc';

  const handleAdd = () => {
    addToBasket(product, qty, note);
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      setQuickViewProduct(null);
      setQty(1);
      setNote('');
    }, 700);
  };

  const handleDirectWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi Kadali Dhaara Team,\n\nI'd like to order *${product.name}* (Ref: #KD-${String(product.id).padStart(3, '0')}).\n` +
      `Price: ₹${product.price}/${unitLabel}\n` +
      `Quantity: ${qty}\n` +
      (note ? `Note: ${note}\n` : '')
    );
    window.open(`https://wa.me/919110251901?text=${text}`, '_blank');
  };

  const materialLabel =
    product.material ||
    (product.name.toLowerCase().includes('bark') ? 'Natural Banana Bark' : '100% Natural Banana Fiber');

  return (
    <div className="modal-overlay" onClick={() => setQuickViewProduct(null)}>
      <div className="quick-view-modal" onClick={(e) => e.stopPropagation()}>
        <button className="btn-close-modal" onClick={() => setQuickViewProduct(null)}>
          <X size={24} />
        </button>

        <div className="quick-view-content">
          <div className="quick-view-gallery">
            <div
              className="main-image-wrapper quickview-3d-stage"
              ref={stageRef}
              onMouseMove={(e) => {
                if (!stageRef.current) return;
                const rect = stageRef.current.getBoundingClientRect();
                const rx = -((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * 10;
                const ry = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 10;
                stageRef.current.style.setProperty('--qrx', `${rx.toFixed(2)}deg`);
                stageRef.current.style.setProperty('--qry', `${ry.toFixed(2)}deg`);
              }}
              onMouseLeave={() => {
                if (!stageRef.current) return;
                stageRef.current.style.setProperty('--qrx', '0deg');
                stageRef.current.style.setProperty('--qry', '0deg');
              }}
            >
              <img src={`/${product.image}`} alt={product.name} className="quick-view-img quickview-3d-img" />
              <div className="badge-overlay">
                <span className="eco-pill">100% Natural &amp; Biodegradable</span>
              </div>
            </div>
          </div>

          <div className="quick-view-info">
            <div className="category-tag">{product.category}</div>
            <h2>{product.name}</h2>
            <p className="product-id-tag">SKU: #KD-{String(product.id).padStart(3, '0')}</p>

            <div className="price-box">
              <div className="price-main">
                <span className="val">₹{product.price}</span>
                <span className="unit">/ {unitLabel}</span>
              </div>
            </div>

            <div className="specifications-list">
              <div className="spec-row">
                <span className="spec-label"><Ruler size={16} /> Size / Pack:</span>
                <span className="spec-val">{product.dimensions || 'Standard'}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label"><Layers size={16} /> Material:</span>
                <span className="spec-val">{materialLabel}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label"><Truck size={16} /> Shipping:</span>
                <span className="spec-val">Dispatched in 2–5 business days across India</span>
              </div>
              <div className="spec-row">
                <span className="spec-label"><ShieldCheck size={16} /> Quality:</span>
                <span className="spec-val">100% chemical-free, sustainably sourced</span>
              </div>
            </div>

            <div className="rfq-actions-box">
              <div className="qty-row">
                <label>Quantity:</label>
                <div className="qty-picker">
                  <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
                  <input
                    type="number"
                    min="1"
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                  />
                  <button onClick={() => setQty(qty + 1)}>+</button>
                </div>
              </div>

              <input
                type="text"
                placeholder="Order note or gift message (optional)..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="modal-note-input"
              />

              <div className="modal-cta-buttons">
                <button
                  className={`btn-add-rfq ${addedAnimation ? 'added' : ''}`}
                  onClick={handleAdd}
                >
                  {addedAnimation ? (
                    <>
                      <Check size={18} /> Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} /> Add to Cart
                    </>
                  )}
                </button>

                <button className="btn-direct-wa" onClick={handleDirectWhatsApp}>
                  <MessageCircle size={18} /> Buy on WhatsApp
                </button>
              </div>

              <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '0.65rem', textAlign: 'center' }}>
                Buying 25+ units?{' '}
                <Link
                  to="/bulk-orders"
                  onClick={() => setQuickViewProduct(null)}
                  style={{ color: 'var(--primary-color)', fontWeight: 600, textDecoration: 'underline' }}
                >
                  Check Bulk Orders
                </Link>{' '}
                for wholesale rates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductQuickView;
