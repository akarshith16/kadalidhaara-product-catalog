import React, { useState } from 'react';
import { useInquiry } from '../context/InquiryContext';
import { ShoppingBag, X, Trash2, MessageCircle, Mail } from 'lucide-react';

const InquiryDrawer = () => {
  const {
    basket,
    isDrawerOpen,
    setIsDrawerOpen,
    removeFromBasket,
    updateQuantity,
    updateNote,
    clearBasket,
  } = useInquiry();

  const [buyerInfo, setBuyerInfo] = useState({
    name: '',
    phone: '',
    location: '',
    generalNotes: '',
  });

  const handleInputChange = (e) => {
    setBuyerInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const orderTotal = basket.reduce((sum, item) => {
    const p = parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0;
    return sum + p * item.quantity;
  }, 0);

  const totalUnits = basket.reduce((sum, item) => sum + item.quantity, 0);

  const generateWhatsAppMessage = () => {
    let msg = `*New Order - Kadali Dhaara Naturals*\n\n`;
    if (buyerInfo.name) msg += `*Name:* ${buyerInfo.name}\n`;
    if (buyerInfo.phone) msg += `*Phone:* ${buyerInfo.phone}\n`;
    if (buyerInfo.location) msg += `*Delivery Address:* ${buyerInfo.location}\n\n`;

    msg += `*Order Items (${basket.length}):*\n`;
    basket.forEach((item, index) => {
      const unitLabel = item.unit || 'pc';
      msg += `\n${index + 1}. *${item.name}* (#KD-${String(item.id).padStart(3, '0')})\n`;
      msg += `   - Qty: ${item.quantity} × ₹${item.price}/${unitLabel}\n`;
      if (item.customizationNote) msg += `   - Note: ${item.customizationNote}\n`;
    });

    msg += `\n*Estimated Subtotal:* ₹${orderTotal.toLocaleString('en-IN')}\n`;
    if (buyerInfo.generalNotes) msg += `*Notes:* ${buyerInfo.generalNotes}\n`;
    msg += `\nPlease confirm availability and payment details.`;
    return encodeURIComponent(msg);
  };

  const whatsappUrl = `https://wa.me/919110251901?text=${generateWhatsAppMessage()}`;

  const handleEmailSend = () => {
    const subject = encodeURIComponent(`New Order: ${buyerInfo.name || 'Customer'} (${totalUnits} items)`);
    let body = `Hello Kadali Dhaara Naturals Team,\n\nI would like to place the following order:\n\n`;
    if (buyerInfo.name) body += `Name: ${buyerInfo.name}\n`;
    if (buyerInfo.phone) body += `Phone: ${buyerInfo.phone}\n`;
    if (buyerInfo.location) body += `Delivery Address: ${buyerInfo.location}\n\n`;
    basket.forEach((item, idx) => {
      body += `${idx + 1}. ${item.name} (#KD-${String(item.id).padStart(3, '0')}) — Qty: ${item.quantity} × ₹${item.price}\n`;
    });
    body += `\nEstimated Subtotal: ₹${orderTotal.toLocaleString('en-IN')}\n`;
    window.location.href = `mailto:kadalidhaara@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
  };

  if (!isDrawerOpen) return null;

  return (
    <>
      <div className="drawer-overlay" onClick={() => setIsDrawerOpen(false)} />

      <div className="rfq-drawer open" role="dialog" aria-label="Shopping Cart">
        <div className="drawer-header">
          <div className="drawer-title">
            <ShoppingBag size={22} className="drawer-icon" />
            <div>
              <h3>Your Cart</h3>
              <p>{totalUnits} {totalUnits === 1 ? 'item' : 'items'} selected</p>
            </div>
          </div>
          <button className="btn-close-drawer" onClick={() => setIsDrawerOpen(false)} aria-label="Close Cart">
            <X size={24} />
          </button>
        </div>

        <div className="drawer-body">
          {basket.length === 0 ? (
            <div className="empty-basket">
              <ShoppingBag size={48} className="empty-icon" />
              <h4>Your cart is empty</h4>
              <p>Browse our natural crafts, tableware, yarns, dehydrated produce, and dry fruits to add items.</p>
              <button className="btn-browse-drawer" onClick={() => setIsDrawerOpen(false)}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="basket-items-list">
                {basket.map((item) => {
                  const unitLabel = item.unit || 'pc';
                  const priceNum = parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0;
                  return (
                    <div key={item.id} className="basket-item-card">
                      <img src={`/${item.image}`} alt={item.name} className="basket-item-img" />
                      <div className="basket-item-details">
                        <div className="item-header">
                          <h5>{item.name}</h5>
                          <button
                            className="btn-remove-item"
                            onClick={() => removeFromBasket(item.id)}
                            title="Remove from cart"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="item-meta">
                          <span>₹{item.price}/{unitLabel}</span>
                          <span>• Subtotal: ₹{(priceNum * item.quantity).toLocaleString('en-IN')}</span>
                        </p>

                        <div className="item-qty-row">
                          <label>Qty:</label>
                          <div className="qty-controls">
                            <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}>-</button>
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.id, Math.max(1, parseInt(e.target.value) || 1))}
                            />
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                          </div>
                        </div>

                        <input
                          type="text"
                          placeholder="Add note (optional)..."
                          value={item.customizationNote || ''}
                          onChange={(e) => updateNote(item.id, e.target.value)}
                          className="item-note-input"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="buyer-info-section">
                <h4>Delivery Details</h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input type="text" name="name" placeholder="Your name" value={buyerInfo.name} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label>Phone / WhatsApp *</label>
                    <input type="tel" name="phone" placeholder="+91 98765 43210" value={buyerInfo.phone} onChange={handleInputChange} />
                  </div>
                  <div className="form-group full-width">
                    <label>Delivery Address &amp; Pincode</label>
                    <input type="text" name="location" placeholder="House/Street, City, State, Pincode" value={buyerInfo.location} onChange={handleInputChange} />
                  </div>
                  <div className="form-group full-width">
                    <label>Order Notes (optional)</label>
                    <textarea name="generalNotes" rows="2" placeholder="Delivery instructions..." value={buyerInfo.generalNotes} onChange={handleInputChange} />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {basket.length > 0 && (
          <div className="drawer-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', fontWeight: 700, fontSize: '1.05rem', color: 'var(--dark-color)' }}>
              <span>Estimated Total</span>
              <span>₹{orderTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="footer-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-rfq"
                style={{ textDecoration: 'none' }}
              >
                <MessageCircle size={18} />
                <span>Order via WhatsApp</span>
              </a>
              <button className="btn-email-rfq" onClick={handleEmailSend}>
                <Mail size={18} />
                <span>Order via Email</span>
              </button>
            </div>
            <div className="footer-meta">
              <button className="btn-clear-all" onClick={clearBasket}>Clear Cart</button>
              <span>Direct from Kadali Dhaara Naturals</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default InquiryDrawer;
