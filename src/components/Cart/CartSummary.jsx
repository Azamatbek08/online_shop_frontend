"use client"

import "./CartSummary.css"

const CartSummary = ({ total, itemCount, onCheckout }) => {
  const shipping = total > 50 ? 0 : 5.99
  const tax = total * 0.08 // 8% tax
  const finalTotal = total + shipping + tax

  return (
    <div className="cart-summary">
      <h3 className="summary-title">Buyurtma xulosasi</h3>

      <div className="summary-details">
        <div className="summary-row">
          <span>Mahsulotlar ({itemCount} ta)</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <div className="summary-row">
          <span>Yetkazib berish</span>
          <span>{shipping === 0 ? "Bepul" : `$${shipping.toFixed(2)}`}</span>
        </div>

        <div className="summary-row">
          <span>Soliq</span>
          <span>${tax.toFixed(2)}</span>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-row total-row">
          <span>Jami</span>
          <span>${finalTotal.toFixed(2)}</span>
        </div>
      </div>

      <div className="summary-benefits">
        <div className="benefit-item">
          <span className="benefit-icon">🚚</span>
          <span>$50 dan ortiq xaridlarda bepul yetkazib berish</span>
        </div>
        <div className="benefit-item">
          <span className="benefit-icon">↩️</span>
          <span>30 kun ichida qaytarish mumkin</span>
        </div>
        <div className="benefit-item">
          <span className="benefit-icon">🔒</span>
          <span>100% xavfsiz to'lov</span>
        </div>
      </div>

      <button onClick={onCheckout} className="checkout-btn" disabled={itemCount === 0}>
        Buyurtma berish
      </button>

      <div className="payment-methods">
        <span className="payment-text">Qabul qilinadigan to'lov usullari:</span>
        <div className="payment-icons">
          <span>💳</span>
          <span>🏦</span>
          <span>📱</span>
        </div>
      </div>
    </div>
  )
}

export default CartSummary
