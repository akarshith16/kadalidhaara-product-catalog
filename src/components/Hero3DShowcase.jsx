import React, { useState, useRef, useEffect } from 'react';
import { Eye, Plus, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useInquiry } from '../context/InquiryContext';
import allProductsData from '../products_mapped.json';

const showcaseIds = [1, 114, 128, 133, 147];

const Hero3DShowcase = () => {
  const { setQuickViewProduct, addToBasket } = useInquiry();
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [isPaused, setIsPaused] = useState(false);
  const stageRef = useRef(null);

  const items = showcaseIds
    .map((id) => allProductsData.find((p) => p.id === id))
    .filter(Boolean);

  useEffect(() => {
    if (isPaused || items.length === 0) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused, items.length]);

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = -((y - rect.height / 2) / (rect.height / 2)) * 10;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 12;
    const gx = (x / rect.width) * 100;
    const gy = (y / rect.height) * 100;
    setTilt({ rx, ry, gx, gy });
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const current = items[activeIndex];
  if (!current) return null;

  return (
    <div
      className="hero-3d-stage-wrapper"
      ref={stageRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="hero-3d-stage"
        style={{
          '--rx': `${tilt.rx.toFixed(2)}deg`,
          '--ry': `${tilt.ry.toFixed(2)}deg`,
          '--gx': `${tilt.gx.toFixed(1)}%`,
          '--gy': `${tilt.gy.toFixed(1)}%`,
        }}
      >
        <div className="hero-3d-glow" />

        {/* 3D Orbiting Product Cards */}
        <div className="hero-3d-carousel">
          {items.map((item, idx) => {
            const offset = (idx - activeIndex + items.length) % items.length;
            let posClass = 'pos-hidden';
            if (offset === 0) posClass = 'pos-center';
            else if (offset === 1) posClass = 'pos-right';
            else if (offset === items.length - 1) posClass = 'pos-left';

            return (
              <div
                key={item.id}
                className={`hero-3d-card ${posClass}`}
                onClick={() => {
                  if (offset === 0) setQuickViewProduct(item);
                  else setActiveIndex(idx);
                }}
              >
                <div className="hero-3d-img-box">
                  <img src={`/${item.image}`} alt={item.name} />
                  <span className="hero-3d-float-badge">
                    <Sparkles size={11} /> {item.category}
                  </span>
                </div>
                {offset === 0 && (
                  <div className="hero-3d-caption">
                    <div className="hero-3d-title-group">
                      <h4>{item.name}</h4>
                      <span className="hero-3d-price">
                        ₹{item.price} <small>/{item.unit || 'pc'}</small>
                      </span>
                    </div>
                    <div className="hero-3d-actions" onClick={(e) => e.stopPropagation()}>
                      <button
                        className="hero-3d-btn-icon"
                        onClick={() => setQuickViewProduct(item)}
                        title="Quick View"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        className="hero-3d-btn-add"
                        onClick={() => addToBasket(item, 1)}
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Stage Controls */}
        <div className="hero-3d-controls">
          <button
            type="button"
            className="hero-3d-arrow"
            onClick={() => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)}
            aria-label="Previous featured product"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="hero-3d-dots">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`hero-3d-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${item.name}`}
              />
            ))}
          </div>
          <button
            type="button"
            className="hero-3d-arrow"
            onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
            aria-label="Next featured product"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero3DShowcase;
